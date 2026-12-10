import { dueReviewCount } from "./review.ts";
import type { LessonState } from "./dashboard-core";
import type { Progress } from "./types";

/* منطق صفحهٔ «امروز» — خالص، بدون مرورگر و بدون React.
   مأموریت و پیشنهادها از وضعیت واقعی پیشرفت ساخته می‌شوند: کاری که داده‌اش
   انجام‌شده نمی‌گوید، «انجام‌شده» نشان داده نمی‌شود، و عددی که در داده نیست
   ساخته نمی‌شود. */

export function fa(value: number): string {
  return value.toLocaleString("fa-IR");
}

export function lessonHref(lesson: LessonState): string {
  return `/App/scenario/${lesson.meta.slug}/lesson`;
}

/* ---------- مأموریت امروز ---------- */

/** done = تمام شد، active = نیمه‌کاره، todo = دست‌نخورده */
export type TaskTone = "done" | "active" | "todo";

export type MissionTask = {
  id: "lesson" | "words" | "sentences";
  label: string;
  detail: string;
  href: string;
  tone: TaskTone;
};

export type Mission = {
  tasks: MissionTask[];
  done: number;
  total: number;
  complete: boolean;
};

function sameDay(iso: string | undefined, date: Date): boolean {
  if (!iso) return false;
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return false;

  return (
    at.getFullYear() === date.getFullYear() &&
    at.getMonth() === date.getMonth() &&
    at.getDate() === date.getDate()
  );
}

function lessonTask(
  progress: Progress,
  lesson: LessonState,
  now: Date,
): MissionTask {
  const href = lessonHref(lesson);
  const title = lesson.meta.title;

  if (lesson.finished) {
    const today = sameDay(progress.scenarios[lesson.meta.slug]?.completedAt, now);
    return {
      id: "lesson",
      label: title,
      detail: today ? "امروز تمام شد" : "تمام‌شده — یک‌بار دیگر برای تثبیت",
      href,
      tone: today ? "done" : "todo",
    };
  }

  if (lesson.started) {
    return {
      id: "lesson",
      label: `${title} را ادامه بده`,
      detail: `مرحلهٔ ${lesson.nextStep} · ${fa(Math.round(lesson.progress * 100))}٪ رفته`,
      href,
      tone: "active",
    };
  }

  return {
    id: "lesson",
    label: `${title} را شروع کن`,
    detail: `${fa(lesson.meta.minutes)} دقیقه · سطح ${lesson.meta.level}`,
    href,
    tone: "todo",
  };
}

function wordsTask(due: number, known: number): MissionTask {
  if (known === 0) {
    return {
      id: "words",
      label: "دفتر واژه‌ات را پر کن",
      detail: "هنوز واژه‌ای ثبت نکرده‌ای",
      href: "/App/review",
      tone: "todo",
    };
  }

  if (due > 0) {
    return {
      id: "words",
      label: "واژه‌های سررسیده",
      detail: `${fa(due)} واژه منتظر مرور`,
      href: "/App/review",
      tone: "todo",
    };
  }

  return {
    id: "words",
    label: "واژه‌های امروز",
    detail: "چیزی برای مرور نمانده",
    href: "/App/review",
    tone: "done",
  };
}

/** مأموریت امروز: دو کار همیشگی (درس و واژه) و اگر جملهٔ جاافتاده‌ای هست، سومی. */
export function buildMission(
  progress: Progress,
  lesson: LessonState,
  now = new Date(),
): Mission {
  const due = dueReviewCount(progress, now);
  const tasks: MissionTask[] = [
    lessonTask(progress, lesson, now),
    wordsTask(due.words, Object.keys(progress.words).length),
  ];

  if (due.sentences > 0) {
    tasks.push({
      id: "sentences",
      label: "جمله‌های جاافتاده",
      detail: `${fa(due.sentences)} جمله از درس‌های قبل`,
      href: "/App/review",
      tone: "todo",
    });
  }

  const done = tasks.filter((task) => task.tone === "done").length;

  return {
    tasks,
    done,
    total: tasks.length,
    complete: done === tasks.length,
  };
}

/* ---------- پیشنهادهای لئو ---------- */

export type Recommendation = {
  id: "cards" | "dictionary" | "pronounce";
  title: string;
  detail: string;
  action: string;
  href: string;
};

/** پیشنهادهای لئو کاری را که در مأموریت امروز آمده تکرار نمی‌کنند؛
    کار اضافه‌ای‌اند که همین حالا از محصول می‌شود: دفتر واژه و تلفظ. */
export function recommendations(
  progress: Progress,
  lesson: LessonState,
): Recommendation[] {
  const known = Object.keys(progress.words).length;
  const list: Recommendation[] = [];

  if (known > 0) {
    list.push({
      id: "cards",
      title: "فلش‌کارت واژه‌ها",
      detail: `${fa(known)} واژه در دفترت — یک دور سریع`,
      action: "ببین",
      href: "/App/tools/cards",
    });
  } else {
    list.push({
      id: "dictionary",
      title: "دیکشنری",
      detail: "معنی هر واژه‌ای را که می‌بینی همان‌جا پیدا کن",
      action: "باز کن",
      href: "/App/tools/dictionary",
    });
  }

  list.push({
    id: "pronounce",
    title: "تلفظ را تمرین کن",
    detail: `جمله‌های «${lesson.meta.title}» را بلند بگو`,
    action: "برو به تلفظ",
    href: "/App/tools/pronounce",
  });

  return list.slice(0, 2);
}

/* ---------- آمار ---------- */

export type TodayStats = {
  streak: number;
  /** واژه‌های دفتر — نه ادعای «یاد گرفته‌شده» */
  words: number;
  /** سناریوهای تمام‌شده */
  lessons: number;
  /** روزهای تمرین در هفت روز اخیر */
  week: number;
};

function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayStats(
  progress: Progress,
  streak: number,
  now = new Date(),
): TodayStats {
  const practiced = new Set(progress.days);
  let week = 0;

  for (let offset = 0; offset < 7; offset += 1) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    day.setDate(day.getDate() - offset);
    if (practiced.has(dayKey(day))) week += 1;
  }

  return {
    streak,
    words: Object.keys(progress.words).length,
    lessons: Object.values(progress.scenarios).filter(
      (scenario) => scenario.completedAt,
    ).length,
    week,
  };
}
