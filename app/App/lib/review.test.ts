import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyProgress } from "./progress.ts";
import type { Progress, Step } from "./types.ts";
import {
  answerMistake,
  answerWord,
  dueMistakes,
  dueReviewCount,
  gradeTyped,
  recordMistake,
  reviewSession,
  taskForMistake,
} from "./review.ts";

const NOW = new Date("2026-11-29T10:00:00.000Z");
const DAY = 24 * 60 * 60 * 1000;

const chooseStep: Step = {
  type: "choose",
  promptFa: "چطور سفارش می‌دهی؟",
  options: ["I want a latte, please.", "I latte want.", "Latte please want."],
  answer: 0,
  noteFa: "با I’d like شروع کن.",
};

const buildStep: Step = {
  type: "build",
  promptFa: "قیمتش چند است؟",
  tiles: ["How", "much", "is", "it"],
  answer: "How much is it",
};

const roleplayStep: Step = {
  type: "roleplay",
  turns: [
    {
      leo: "Hi! What can I get you?",
      leoFa: "سلام! چه چیزی برایت بیاورم؟",
      target: "I'd like a latte, please.",
      accept: ["latte"],
      nudges: ["با I'd like شروع کن.", "اسم نوشیدنی را بگو."],
    },
  ],
};

function progressWithWord(seen: number, lastSeenAt: Date): Progress {
  const base = emptyProgress();
  return {
    ...base,
    words: {
      latte: { fa: "لاته", seen, lastSeenAt: lastSeenAt.toISOString() },
    },
  };
}

/* ---------- سنجش جواب تایپی ---------- */

test("جواب درست و غلط تایپی از هم جدا می‌شوند", () => {
  assert.equal(gradeTyped("how much is it", "How much is it?"), "right");
  assert.equal(gradeTyped("  HOW   MUCH IS IT ", "How much is it"), "right");
  assert.equal(gradeTyped("how much is i t", "How much is it"), "right");
  assert.equal(gradeTyped("how much", "How much is it"), "close");
  assert.equal(gradeTyped("banana", "How much is it"), "wrong");
  assert.equal(gradeTyped("", "How much is it"), "wrong");
});

/* ---------- ثبت خطا و زمان‌بندی ---------- */

test("اولین خطا فردا مرور می‌شود و خطای بعدی دیرتر", () => {
  const once = recordMistake(emptyProgress(), "cafe-order", 1, NOW);
  const mark = once.scenarios["cafe-order"].mistakes?.["1"];
  assert.equal(mark?.misses, 1);
  assert.equal(new Date(mark!.dueAt).getTime(), NOW.getTime() + DAY);

  const twice = recordMistake(once, "cafe-order", 1, NOW);
  const after = twice.scenarios["cafe-order"].mistakes?.["1"];
  assert.equal(after?.misses, 2);
  assert.equal(new Date(after!.dueAt).getTime(), NOW.getTime() + 3 * DAY);
});

test("خطای گفت‌وگو با شمارهٔ نوبت جدا ثبت می‌شود", () => {
  const progress = recordMistake(emptyProgress(), "cafe-order", 3, NOW, 1);
  const mistakes = progress.scenarios["cafe-order"].mistakes;
  assert.ok(mistakes?.["3:1"]);
  assert.equal(mistakes?.["3:1"].turnIndex, 1);
  assert.equal(mistakes?.["3"], undefined);
});

test("خطای سررسیده برمی‌گردد و خطای فردا نه", () => {
  const due = recordMistake(emptyProgress(), "cafe-order", 1, new Date(
    NOW.getTime() - 2 * DAY,
  ));
  const future = recordMistake(emptyProgress(), "cafe-order", 2, NOW);

  assert.deepEqual(
    dueMistakes(due, NOW).map((ref) => ref.key),
    ["1"],
  );
  assert.deepEqual(dueMistakes(future, NOW), []);
});

/* ---------- ساخت جلسه ---------- */

test("جلسه واژه و جمله را با هم دوز می‌کند و سقف را رعایت می‌کند", () => {
  let progress = progressWithWord(0, new Date(NOW.getTime() - DAY));
  progress = recordMistake(progress, "cafe-order", 1, new Date(
    NOW.getTime() - 2 * DAY,
  ));

  const resolve = (slug: string, index: number) => {
    if (slug !== "cafe-order") return null;
    if (index === 1) return chooseStep;
    if (index === 2) return buildStep;
    return roleplayStep;
  };

  const queue = reviewSession(progress, NOW, resolve, 6);
  assert.equal(queue.length, 2);
  assert.deepEqual(
    queue.map((task) => task.kind),
    ["word", "sentence"],
  );
  assert.equal(queue[1].kind === "sentence" ? queue[1].answer : "", "I want a latte, please.");
});

test("جملهٔ گفت‌وگو پاسخ هدف همان نوبت را می‌خواهد", () => {
  const task = taskForMistake(
    "cafe-order",
    "3:0",
    { stepIndex: 3, turnIndex: 0, at: NOW.toISOString(), misses: 1, dueAt: NOW.toISOString() },
    roleplayStep,
  );

  assert.ok(task && task.kind === "sentence");
  assert.equal(task.answer, "I'd like a latte, please.");
  assert.equal(task.peer, "Hi! What can I get you?");
});

test("مرحلهٔ شنیدن تمرین تولید ندارد", () => {
  const task = taskForMistake(
    "cafe-order",
    "0",
    { stepIndex: 0, at: NOW.toISOString(), misses: 1, dueAt: NOW.toISOString() },
    { type: "listen", lines: [] },
  );
  assert.equal(task, null);
});

/* ---------- پاسخ مرور ---------- */

test("پاسخ درست، خطا را از صف خارج می‌کند", () => {
  const progress = recordMistake(emptyProgress(), "cafe-order", 1, NOW);
  const next = answerMistake(progress, "cafe-order", "1", true, NOW);
  assert.deepEqual(next.scenarios["cafe-order"].mistakes, {});
});

test("پاسخ غلط، خطا را دوباره زمان‌بندی می‌کند", () => {
  const progress = recordMistake(emptyProgress(), "cafe-order", 1, NOW);
  const next = answerMistake(progress, "cafe-order", "1", false, NOW);
  const mark = next.scenarios["cafe-order"].mistakes?.["1"];
  assert.equal(mark?.misses, 2);
  assert.equal(new Date(mark!.dueAt).getTime(), NOW.getTime() + 3 * DAY);
});

test("پاسخ واژه در زمان‌بندی فاصله‌دار ثبت می‌شود", () => {
  const progress = progressWithWord(0, new Date(NOW.getTime() - DAY));
  const next = answerWord(progress, "latte", true, NOW);
  assert.equal(next.words.latte.seen, 1);

  const reset = answerWord(next, "latte", false, NOW);
  assert.equal(reset.words.latte.seen, 0);
});

test("شمارش کارهای امروز واژه و جمله را جمع می‌زند", () => {
  let progress = progressWithWord(0, new Date(NOW.getTime() - DAY));
  progress = recordMistake(progress, "cafe-order", 1, new Date(
    NOW.getTime() - 2 * DAY,
  ));

  assert.deepEqual(dueReviewCount(progress, NOW), {
    words: 1,
    sentences: 1,
    total: 2,
  });
});
