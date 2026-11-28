import {
  PROGRESS_VERSION,
  type MistakeMark,
  type Progress,
  type ScenarioProgress,
} from "./types.ts";

/* ساخت و مهاجرت دادهٔ پیشرفت — بدون مرورگر و بدون React.
   نسخهٔ ۲ دادهٔ ابزارها (فلش‌کارت/دیکشنری) را دارد؛ نسخهٔ ۳ همان است
   به‌علاوهٔ mistakes در هر سناریو. خواندن نسخهٔ ۲ نباید چیزی را پاک کند. */

type Raw = Record<string, unknown>;

export function emptyProgress(): Progress {
  return {
    version: PROGRESS_VERSION,
    scenarios: {},
    words: {},
    days: [],
    streak: 0,
  };
}

function isRaw(value: unknown): value is Raw {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanMistakes(
  value: unknown,
): Record<string, MistakeMark> | undefined {
  if (!isRaw(value)) return undefined;

  const result: Record<string, MistakeMark> = {};
  for (const [key, mark] of Object.entries(value)) {
    if (!isRaw(mark)) continue;
    if (typeof mark.at !== "string" || typeof mark.dueAt !== "string") continue;
    if (typeof mark.stepIndex !== "number" || mark.stepIndex < 0) continue;

    result[key] = {
      stepIndex: Math.floor(mark.stepIndex),
      ...(typeof mark.turnIndex === "number" && mark.turnIndex >= 0
        ? { turnIndex: Math.floor(mark.turnIndex) }
        : {}),
      at: mark.at,
      misses:
        typeof mark.misses === "number" && mark.misses >= 0 ? mark.misses : 0,
      dueAt: mark.dueAt,
    };
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

function cleanScenario(value: unknown): ScenarioProgress | null {
  if (!isRaw(value)) return null;

  const mistakes = cleanMistakes(value.mistakes);

  return {
    stepIndex:
      typeof value.stepIndex === "number" && value.stepIndex >= 0
        ? Math.floor(value.stepIndex)
        : 0,
    chooseAnswers: isRaw(value.chooseAnswers)
      ? (value.chooseAnswers as ScenarioProgress["chooseAnswers"])
      : {},
    buildAnswer: isRaw(value.buildAnswer)
      ? (value.buildAnswer as ScenarioProgress["buildAnswer"])
      : {},
    turns: Array.isArray(value.turns)
      ? (value.turns as ScenarioProgress["turns"])
      : [],
    ...(mistakes ? { mistakes } : {}),
    startedAt: typeof value.startedAt === "string" ? value.startedAt : "",
    ...(typeof value.updatedAt === "string" ? { updatedAt: value.updatedAt } : {}),
    ...(typeof value.completedAt === "string"
      ? { completedAt: value.completedAt }
      : {}),
  };
}

/** دادهٔ خام localStorage را به شکل امروزی برمی‌گرداند؛ null یعنی ناشناخته. */
export function normalizeProgress(raw: unknown): Progress | null {
  if (!isRaw(raw)) return null;
  if (raw.version !== 2 && raw.version !== PROGRESS_VERSION) return null;

  const scenarios: Record<string, ScenarioProgress> = {};
  if (isRaw(raw.scenarios)) {
    for (const [slug, scenario] of Object.entries(raw.scenarios)) {
      const clean = cleanScenario(scenario);
      if (clean) scenarios[slug] = clean;
    }
  }

  return {
    version: PROGRESS_VERSION,
    scenarios,
    words: isRaw(raw.words) ? (raw.words as Progress["words"]) : {},
    days: Array.isArray(raw.days)
      ? raw.days.filter((day): day is string => typeof day === "string")
      : [],
    streak: typeof raw.streak === "number" ? raw.streak : 0,
  };
}
