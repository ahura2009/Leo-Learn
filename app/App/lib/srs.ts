/* موتور مرور فاصله‌دار — تنها منبع زمان‌بندی واژه‌ها.
   فلش‌کارت، جلسهٔ مرور و دفتر واژه همه از همین‌جا می‌خوانند تا
   «سررسید» یک معنی داشته باشد. */

export type WordRecord = { fa: string; seen: number; lastSeenAt: string };

/* فاصلهٔ مرور بر حسب روز؛ با هر بار «بلدم» یک پله بالا می‌رود. */
export const REVIEW_DAYS = [0, 1, 3, 7, 16, 35];

const DAY_MS = 24 * 60 * 60 * 1000;

/** تاریخ سررسید یک واژه بر پایهٔ پلهٔ فعلی و آخرین مرور. */
export function reviewDueDate(entry: WordRecord): Date {
  const index = Math.min(
    Math.max(Math.floor(entry.seen), 0),
    REVIEW_DAYS.length - 1,
  );
  const base = new Date(entry.lastSeenAt).getTime();
  return new Date((Number.isNaN(base) ? 0 : base) + REVIEW_DAYS[index] * DAY_MS);
}

export function isDue(entry: WordRecord, now = new Date()): boolean {
  return reviewDueDate(entry).getTime() <= now.getTime();
}

/** ثبت نتیجهٔ مرور: «بلدم» یک پله بالا، «دوباره» برمی‌گردد به اول صف. */
export function gradeWord(
  entry: WordRecord,
  remembered: boolean,
  now = new Date(),
): WordRecord {
  return {
    fa: entry.fa,
    seen: remembered ? entry.seen + 1 : 0,
    lastSeenAt: now.toISOString(),
  };
}

/** واژه‌های سررسیده، قدیمی‌ترین اول. */
export function dueWords(
  words: Record<string, WordRecord>,
  now = new Date(),
): string[] {
  return Object.entries(words)
    .filter(([, entry]) => isDue(entry, now))
    .sort((a, b) => {
      const diff =
        reviewDueDate(a[1]).getTime() - reviewDueDate(b[1]).getTime();
      return diff !== 0 ? diff : a[0].localeCompare(b[0]);
    })
    .map(([en]) => en);
}

export const REVIEW_LIMIT = 12;

export function reviewQueue(
  words: Record<string, WordRecord>,
  now = new Date(),
  limit = REVIEW_LIMIT,
): string[] {
  return dueWords(words, now).slice(0, limit);
}

export const DAY_MS_PUBLIC = DAY_MS;
