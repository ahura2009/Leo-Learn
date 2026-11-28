import { normalize, similarity } from "./leo.ts";
import { dueWords, gradeWord, REVIEW_LIMIT } from "./srs.ts";
import type {
  MistakeMark,
  Progress,
  ScenarioProgress,
  Step,
} from "./types";

/* جلسهٔ مرور روزانه — منطق خالص.
   صف از دو منبع ساخته می‌شود: واژه‌های سررسیده (srs) و مرحله‌هایی که
   کاربر در درس‌ها خراب کرده. تمرینِ هر دو «تولید» است: کاربر انگلیسی
   را خودش می‌نویسد، نه اینکه گزینه انتخاب کند. */

export const MAX_SENTENCES = 4;

/** فاصلهٔ مرور مرحله‌های خراب‌شده؛ با هر بار خراب‌شدن یک پله جلو می‌رود. */
export const MISTAKE_DAYS = [1, 3, 7, 16, 35];

const DAY_MS = 24 * 60 * 60 * 1000;

export type ReviewTask =
  | { kind: "word"; id: string; en: string; fa: string }
  | {
      kind: "sentence";
      id: string;
      slug: string;
      key: string;
      promptFa: string;
      /** جملهٔ لئو که باید جوابش را بدهی */
      peer?: string;
      /** معنی همان جمله، برای راهنما */
      hintFa?: string;
      answer: string;
      noteFa?: string;
    };

export type MistakeRef = { slug: string; key: string; mark: MistakeMark };

/** مرحله‌های خراب‌شده‌ای که وقت مرورشان رسیده، نزدیک‌ترین اول. */
export function dueMistakes(
  progress: Progress,
  now = new Date(),
): MistakeRef[] {
  const refs: MistakeRef[] = [];

  for (const [slug, scenario] of Object.entries(progress.scenarios)) {
    for (const [key, mark] of Object.entries(scenario.mistakes ?? {})) {
      const due = new Date(mark.dueAt).getTime();
      if (Number.isNaN(due) || due > now.getTime()) continue;
      refs.push({ slug, key, mark });
    }
  }

  return refs.sort((a, b) => {
    const diff =
      new Date(a.mark.dueAt).getTime() - new Date(b.mark.dueAt).getTime();
    return diff !== 0 ? diff : a.key.localeCompare(b.key);
  });
}

/** تعداد کارهای سررسیده — برای کارت «امروز» و سرصفحهٔ مرور. */
export function dueReviewCount(progress: Progress, now = new Date()) {
  const words = dueWords(progress.words, now).length;
  const sentences = dueMistakes(progress, now).length;
  return { words, sentences, total: words + sentences };
}

/** از یک مرحلهٔ خراب‌شده، تمرین تولید می‌سازد؛ مرحلهٔ شنیدن تمرینی ندارد. */
export function taskForMistake(
  slug: string,
  key: string,
  mark: MistakeMark,
  step: Step | null | undefined,
): ReviewTask | null {
  if (!step) return null;

  if (step.type === "choose") {
    return {
      kind: "sentence",
      id: `sentence:${slug}:${key}`,
      slug,
      key,
      promptFa: `${step.promptFa} — جملهٔ کامل را به انگلیسی بنویس.`,
      answer: step.options[step.answer],
      ...(step.noteFa ? { noteFa: step.noteFa } : {}),
    };
  }

  if (step.type === "build") {
    return {
      kind: "sentence",
      id: `sentence:${slug}:${key}`,
      slug,
      key,
      promptFa: step.promptFa,
      answer: step.answer,
      ...(step.noteFa ? { noteFa: step.noteFa } : {}),
    };
  }

  if (step.type === "roleplay") {
    const turn = step.turns[mark.turnIndex ?? 0];
    if (!turn) return null;
    return {
      kind: "sentence",
      id: `sentence:${slug}:${key}`,
      slug,
      key,
      promptFa: "به لئو چه می‌گویی؟",
      peer: turn.leo,
      hintFa: turn.leoFa,
      answer: turn.target,
    };
  }

  return null;
}

/** صف جلسه: واژه‌ها با جمله‌های خراب‌شده درهم می‌شوند. */
export function reviewSession(
  progress: Progress,
  now: Date,
  resolveStep: (slug: string, stepIndex: number) => Step | null | undefined,
  limit = REVIEW_LIMIT,
): ReviewTask[] {
  const words: ReviewTask[] = dueWords(progress.words, now)
    .slice(0, limit)
    .map((en) => ({
      kind: "word",
      id: `word:${en}`,
      en,
      fa: progress.words[en]?.fa ?? "",
    }));

  const sentences: ReviewTask[] = dueMistakes(progress, now)
    .map(({ slug, key, mark }) =>
      taskForMistake(slug, key, mark, resolveStep(slug, mark.stepIndex)),
    )
    .filter((task): task is Extract<ReviewTask, { kind: "sentence" }> =>
      Boolean(task),
    )
    .slice(0, MAX_SENTENCES);

  /* هر سه کار، یک جمله — هم دوز تولید کلمات، هم برگشت به جمله */
  const queue: ReviewTask[] = [];
  let wordIndex = 0;
  let sentenceIndex = 0;

  while (
    queue.length < limit &&
    (wordIndex < words.length || sentenceIndex < sentences.length)
  ) {
    const takeSentence =
      sentenceIndex < sentences.length &&
      (wordIndex >= words.length || wordIndex % 3 === 2);

    if (takeSentence) {
      queue.push(sentences[sentenceIndex]);
      sentenceIndex += 1;
    } else {
      queue.push(words[wordIndex]);
      wordIndex += 1;
    }
  }

  return queue;
}

/* ---------- سنجش جواب تایپی ---------- */

export type TypedVerdict = "right" | "close" | "wrong";

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);

  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + cost,
      );
    }
    previous = current;
  }

  return previous[b.length];
}

/** غلط تایپی کوچک بخشیده می‌شود؛ کلمهٔ جاافتاده نه. */
export function gradeTyped(input: string, target: string): TypedVerdict {
  const got = normalize(input);
  const want = normalize(target);
  if (!got || !want) return "wrong";
  if (got === want) return "right";

  const longest = Math.max(got.length, want.length);
  const tolerance = longest >= 10 ? 2 : longest >= 5 ? 1 : 0;
  if (editDistance(got, want) <= tolerance) return "right";

  /* نیمی از واژه‌های هدف حاضر باشند یعنی «نزدیک» بود */
  if (similarity(input, target) >= 0.5) return "close";
  return "wrong";
}

/* ---------- ثبت نتیجه ---------- */

function addDays(now: Date, days: number): string {
  return new Date(now.getTime() + days * DAY_MS).toISOString();
}

function nextDue(now: Date, misses: number): string {
  const index = Math.min(Math.max(misses - 1, 0), MISTAKE_DAYS.length - 1);
  return addDays(now, MISTAKE_DAYS[index]);
}

export function mistakeKey(stepIndex: number, turnIndex?: number): string {
  return turnIndex === undefined ? String(stepIndex) : `${stepIndex}:${turnIndex}`;
}

function baseScenario(now: Date): ScenarioProgress {
  return {
    stepIndex: 0,
    chooseAnswers: {},
    buildAnswer: {},
    turns: [],
    startedAt: now.toISOString(),
  };
}

/** ثبت یک خرابی در درس؛ مرحلهٔ شنیدن ثبت نمی‌شود. */
export function recordMistake(
  progress: Progress,
  slug: string,
  stepIndex: number,
  now = new Date(),
  turnIndex?: number,
): Progress {
  const scenario = progress.scenarios[slug] ?? baseScenario(now);
  const key = mistakeKey(stepIndex, turnIndex);
  const previous = scenario.mistakes?.[key];
  const misses = (previous?.misses ?? 0) + 1;

  const mark: MistakeMark = {
    stepIndex,
    ...(turnIndex === undefined ? {} : { turnIndex }),
    at: now.toISOString(),
    misses,
    dueAt: nextDue(now, misses),
  };

  return {
    ...progress,
    scenarios: {
      ...progress.scenarios,
      [slug]: {
        ...scenario,
        mistakes: { ...scenario.mistakes, [key]: mark },
        updatedAt: now.toISOString(),
      },
    },
  };
}

/** جواب مرور برای یک واژه؛ «بلدم» یک پله جلو، «دوباره» به اول صف. */
export function answerWord(
  progress: Progress,
  en: string,
  remembered: boolean,
  now = new Date(),
): Progress {
  const entry = progress.words[en];
  if (!entry) return progress;

  return {
    ...progress,
    words: {
      ...progress.words,
      [en]: gradeWord(entry, remembered, now),
    },
  };
}

/** جواب مرور برای یک جملهٔ خراب‌شده؛ درست = از صف خارج، غلط = دوباره. */
export function answerMistake(
  progress: Progress,
  slug: string,
  key: string,
  remembered: boolean,
  now = new Date(),
): Progress {
  const scenario = progress.scenarios[slug];
  const mark = scenario?.mistakes?.[key];
  if (!scenario || !mark) return progress;

  const mistakes = { ...scenario.mistakes };

  if (remembered) {
    delete mistakes[key];
  } else {
    const misses = mark.misses + 1;
    mistakes[key] = { ...mark, misses, dueAt: nextDue(now, misses) };
  }

  return {
    ...progress,
    scenarios: {
      ...progress.scenarios,
      [slug]: {
        ...scenario,
        mistakes,
        updatedAt: now.toISOString(),
      },
    },
  };
}
