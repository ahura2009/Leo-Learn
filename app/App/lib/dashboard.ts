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

/* هفت روز اخیر برای نوار زیر زنجیره — از امروز به عقب.
   برچسب روز را کامل می‌دهیم؛ صفحه فقط حرف اولش را نشان می‌دهد. */
const DAY_NAMES = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

export type WeekDay = {
  key: string;
  label: string;
  done: boolean;
  today: boolean;
};

export function weekStrip(progress: Progress, date = new Date()): WeekDay[] {
  return Array.from({ length: 7 }, (_, index) => {
    const offset = 6 - index;
    const day = new Date(date);
    day.setDate(day.getDate() - offset);
    const key = todayKey(day);

    return {
      key,
      label: DAY_NAMES[day.getDay()],
      done: progress.days.includes(key),
      today: offset === 0,
    };
  });
}
