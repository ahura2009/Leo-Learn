/* اعداد فارسی برای متن‌های قابل‌دیدن — قاعدهٔ برند: ۱۲۳، نه 123. */

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function fa(n: number | string): string {
  return String(n).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}
