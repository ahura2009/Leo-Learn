import { WEEKDAYS } from "./types.ts";

/* آمار پروفایل — بدون وابستگی اجرایی تا تنها و مستقیم تست شود.
   تاریخ‌ها همان کلیدهای ذخیره‌شده در Progress.days هستند: YYYY-MM-DD. */

export type WeekCell = {
  key: string;
  /** نام روز هفته به فارسی */
  label: string;
  practiced: boolean;
  isToday: boolean;
};

export function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseKey(key: string): Date | null {
  const parts = key.split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    return null;
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/** هفت روز منتهی به امروز، از قدیم به جدید — همان نوار هفتهٔ پروفایل. */
export function lastSevenDays(
  practiced: string[],
  today = new Date(),
): WeekCell[] {
  const set = new Set(practiced);
  const cells: WeekCell[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    date.setDate(date.getDate() - offset);
    const key = dateKey(date);

    cells.push({
      key,
      /* هفتهٔ ایرانی از شنبه شروع می‌شود؛ getDay() یکشنبه را صفر می‌گیرد. */
      label: WEEKDAYS[(date.getDay() + 1) % 7],
      practiced: set.has(key),
      isToday: offset === 0,
    });
  }

  return cells;
}

/** بلندترین رشتهٔ روزهای پیوسته — «بهترین رکورد». */
export function longestStreak(practiced: string[]): number {
  const sorted = Array.from(new Set(practiced)).sort();
  let best = 0;
  let run = 0;
  let previous: Date | null = null;

  for (const key of sorted) {
    const date = parseKey(key);
    if (!date) continue;

    /* تقسیم بر ۸۶۴۰۰۰۰۰ در تغییر ساعت تابستانی کمی خطا می‌دهد؛ round
       خطای یک‌ساعته را جبران می‌کند. */
    const gap = previous
      ? Math.round((date.getTime() - previous.getTime()) / 86_400_000)
      : null;

    run = gap === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = date;
  }

  return best;
}
