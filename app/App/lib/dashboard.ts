import {
  pickLastLesson,
  pickTodayState,
  type LessonState,
} from "./dashboard-core";
import { getScenario, scenarioMeta } from "./scenarios";
import { currentStreak, todayKey } from "./storage";
import type { Progress } from "./types";

/* آداپتور داشبورد روی رجیستری سناریوها — تصمیم‌ها در dashboard-core است. */

export type { LessonState, TodayState } from "./dashboard-core";

function totalStepsFor(slug: string): number {
  const scenario = getScenario(slug);
  return (scenario ? scenario.steps.length : 4) + 1; // + نتیجه
}

export function lastLesson(progress: Progress): LessonState {
  return pickLastLesson(scenarioMeta, progress, totalStepsFor);
}

export function todayState(
  progress: Progress,
  lesson: LessonState,
  name: string,
  date = new Date(),
) {
  return pickTodayState(
    {
      practiced: progress.days.includes(todayKey(date)),
      /* زنجیره نسبت به امروز سنجیده می‌شود، نه عدد قدیمی ذخیره‌شده */
      streak: currentStreak(progress, date),
    },
    lesson,
    name,
  );
}

