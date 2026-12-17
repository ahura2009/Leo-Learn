/* شمارهٔ موبایل — یک منبع حقیقت برای فرم‌های ورود و ثبت‌نام.
   پیش‌شمارهٔ +98 ثابت است (انتخابگر کشور در فرم‌ها نیست)؛ ارقام فارسی و
   عربی پذیرفته و به لاتین تبدیل می‌شوند و شمارهٔ کاملِ چسبانده‌شده با
   +98، 0098 یا ۰۹ به همان شمارهٔ ملی ۱۰ رقمی می‌رسد. */

export const DIAL_CODE = "+98";

/** شمارهٔ ملی موبایل ایران: ۹ رقم اول 9121234567 (۱۰ رقم، با ۹ شروع می‌شود). */
const MOBILE_RE = /^9\d{9}$/;

export function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}

/** فقط ارقام لاتین را نگه می‌دارد تا ورودی‌های فارسی/عربی هم پذیرفته شوند. */
export function digitsOnly(value: string): string {
  return toLatinDigits(value).replace(/\D/g, "");
}

export type PhoneResult =
  | { ok: true; e164: string; national: string }
  | { ok: false; error: "empty" | "invalid" };

/** ورودی خام (با +98، 0098، 98، ۰۹ یا بدون صفر) را به ۱۰ رقم ملی تبدیل می‌کند. */
export function nationalFromInput(raw: string): string {
  let digits = digitsOnly(raw);

  if (digits.startsWith("0098")) digits = digits.slice(4);
  else if (digits.startsWith("98") && digits.length >= 12) digits = digits.slice(2);

  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

/** شمارهٔ ملی (یا کامل با +) را به E.164 تبدیل می‌کند. */
export function normalizePhone(input: string): PhoneResult {
  const raw = toLatinDigits(input).trim();
  if (!raw) return { ok: false, error: "empty" };

  const national = nationalFromInput(raw);
  if (!MOBILE_RE.test(national)) return { ok: false, error: "invalid" };

  return { ok: true, e164: `${DIAL_CODE}${national}`, national };
}

/** نمایش حین تایپ: 912 123 4567 */
export function formatNational(national: string): string {
  const digits = digitsOnly(national).replace(/^0+/, "").slice(0, 10);
  if (!digits) return "";
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

/** نمایش عمومی: +98 912 ••• 67 */
export function maskPhone(e164: string): string {
  const national = digitsOnly(e164).replace(/^98/, "");
  if (national.length < 5) return e164;
  return `${DIAL_CODE} ${national.slice(0, 3)} ••• ${national.slice(-2)}`;
}

export function phoneExample(): string {
  return "912 123 4567";
}
