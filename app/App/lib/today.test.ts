import assert from "node:assert/strict";
import { test } from "node:test";
import { lessonState, type LessonMeta } from "./dashboard-core.ts";
import { emptyProgress } from "./progress.ts";
import { buildMission, recommendations, todayStats } from "./today.ts";
import type { Progress } from "./types";

const meta: LessonMeta = {
  slug: "cafe-order",
  title: "سفارش در کافه",
  level: "A1",
  minutes: 11,
  photo: "/images/scenarios/cafe.webp",
  available: true,
};

const NOW = new Date(2026, 11, 10, 10, 0, 0);

function state(progress: Progress) {
  return lessonState(meta, progress, 5);
}

test("کاربر تازه: دو کار مأموریت، هیچ‌کدام انجام‌نشده", () => {
  const progress = emptyProgress();
  const mission = buildMission(progress, state(progress), NOW);

  assert.equal(mission.total, 2);
  assert.equal(mission.done, 0);
  assert.equal(mission.complete, false);
  assert.equal(mission.tasks[0]?.tone, "todo");
  assert.match(mission.tasks[0]?.detail ?? "", /۱۱ دقیقه/);
  assert.equal(mission.tasks[1]?.label, "دفتر واژه‌ات را پر کن");
});

test("درس نیمه‌کاره، مرحلهٔ بعد و درصد را می‌گوید", () => {
  const progress = emptyProgress();
  progress.scenarios["cafe-order"] = {
    stepIndex: 2,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: NOW.toISOString(),
    updatedAt: NOW.toISOString(),
  };

  const mission = buildMission(progress, state(progress), NOW);
  const lesson = mission.tasks[0];

  assert.equal(lesson?.tone, "active");
  assert.match(lesson?.detail ?? "", /ساختن جمله/);
  assert.match(lesson?.detail ?? "", /۵۰٪/);
});

test("درسِ تمام‌شدهٔ امروز، کار درس را می‌بندد", () => {
  const progress = emptyProgress();
  progress.scenarios["cafe-order"] = {
    stepIndex: 4,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: NOW.toISOString(),
    completedAt: NOW.toISOString(),
  };

  const mission = buildMission(progress, state(progress), NOW);
  assert.equal(mission.tasks[0]?.tone, "done");
});

test("واژهٔ سررسیده، مأموریت را باز نگه می‌دارد؛ مرورکرده می‌بندد", () => {
  const progress = emptyProgress();
  progress.words["coffee"] = {
    fa: "قهوه",
    seen: 0,
    lastSeenAt: "2026-12-01T10:00:00.000Z",
  };

  const due = buildMission(progress, state(progress), NOW);
  assert.equal(due.tasks[1]?.tone, "todo");
  assert.equal(due.tasks.length, 2);

  progress.words["coffee"] = {
    fa: "قهوه",
    seen: 3,
    lastSeenAt: NOW.toISOString(),
  };

  const fresh = buildMission(progress, state(progress), NOW);
  assert.equal(fresh.tasks[1]?.tone, "done");
});

test("جملهٔ جاافتاده، کار سومی به مأموریت اضافه می‌کند", () => {
  const progress = emptyProgress();
  progress.scenarios["cafe-order"] = {
    stepIndex: 2,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: "2026-12-01T10:00:00.000Z",
    mistakes: {
      "1": {
        stepIndex: 1,
        at: "2026-11-20T10:00:00.000Z",
        misses: 1,
        dueAt: "2026-11-21T10:00:00.000Z",
      },
    },
  };

  const mission = buildMission(progress, state(progress), NOW);
  assert.equal(mission.total, 3);
  assert.equal(mission.tasks[2]?.id, "sentences");
});

test("پیشنهاد لئو کاری را که در مأموریت آمده تکرار نمی‌کند", () => {
  const progress = emptyProgress();
  progress.words["coffee"] = {
    fa: "قهوه",
    seen: 0,
    lastSeenAt: "2026-12-01T10:00:00.000Z",
  };
  progress.scenarios["cafe-order"] = {
    stepIndex: 1,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: NOW.toISOString(),
    updatedAt: NOW.toISOString(),
  };

  const lesson = state(progress);
  const recs = recommendations(progress, lesson);
  const missionHrefs = new Set(
    buildMission(progress, lesson, NOW).tasks.map((task) => task.href),
  );

  assert.equal(recs.length, 2);
  for (const rec of recs) assert.equal(missionHrefs.has(rec.href), false);
});

test("کاربر بدون واژه، دیکشنری و تلفظ را می‌بیند", () => {
  const progress = emptyProgress();
  const recs = recommendations(progress, state(progress));
  assert.deepEqual(
    recs.map((rec) => rec.id),
    ["dictionary", "pronounce"],
  );
});

test("فلش‌کارت تعداد واقعی واژه‌های دفتر را می‌گوید", () => {
  const progress = emptyProgress();
  progress.words["coffee"] = { fa: "قهوه", seen: 1, lastSeenAt: NOW.toISOString() };
  progress.words["tea"] = { fa: "چای", seen: 0, lastSeenAt: NOW.toISOString() };

  const recs = recommendations(progress, state(progress));
  assert.equal(recs[0]?.id, "cards");
  assert.match(recs[0]?.detail ?? "", /۲ واژه/);
});

test("آمار از خودِ داده خوانده می‌شود", () => {
  const progress = emptyProgress();
  progress.words["coffee"] = { fa: "قهوه", seen: 1, lastSeenAt: NOW.toISOString() };
  progress.words["tea"] = { fa: "چای", seen: 0, lastSeenAt: NOW.toISOString() };
  progress.scenarios["cafe-order"] = {
    stepIndex: 4,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: NOW.toISOString(),
    completedAt: NOW.toISOString(),
  };
  progress.days = ["2026-12-10", "2026-12-09", "2026-12-05"];

  const stats = todayStats(progress, 3, NOW);
  assert.deepEqual(stats, { streak: 3, words: 2, lessons: 1, week: 3 });
});
