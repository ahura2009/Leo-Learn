/* قرارداد احراز هویت محلی.
   در نسخهٔ موبایل، حساب‌ها و کد تأیید فقط روی همین مرورگر نگه داشته
   می‌شوند (localStorage/sessionStorage)؛ شکل خطاها و چالش‌ها همان شکل
   قبلی است تا صفحه‌ها بدون تغییر رفتار با آن کار کنند. */

export type AuthUser = {
  id: string;
  /** شمارهٔ یکسان‌شده به شکل E.164، مثل +989121234567 */
  phone: string;
  name: string;
  createdAt: string;
};

export type ChallengePurpose = "signup" | "reset";

export type Challenge = {
  challengeId: string;
  purpose: ChallengePurpose;
  phone: string;
  /** ISO — کد تا این لحظه معتبر است */
  expiresAt: string;
  /** چند ثانیه تا ارسال دوباره مجاز شود */
  resendAfterSeconds: number;
  codeLength: number;
};

export type AuthErrorCode =
  | "PHONE_TAKEN"
  | "PASSWORD_INVALID"
  | "CODE_INVALID"
  | "CODE_EXPIRED"
  | "TOO_MANY_ATTEMPTS"
  | "RATE_LIMITED"
  | "CHALLENGE_NOT_FOUND"
  | "INVALID_CREDENTIALS"
  | "NOT_SIGNED_IN"
  | "UNKNOWN";

export class AuthApiError extends Error {
  code: AuthErrorCode;
  status: number;
  retryAfterSeconds?: number;
  attemptsLeft?: number;

  constructor(
    code: AuthErrorCode,
    options: { retryAfterSeconds?: number; attemptsLeft?: number; message?: string } = {},
  ) {
    super(options.message ?? defaultMessage(code));
    this.name = "AuthApiError";
    this.code = code;
    this.status = 0;
    this.retryAfterSeconds = options.retryAfterSeconds;
    this.attemptsLeft = options.attemptsLeft;
  }
}

export function messageFor(error: unknown): string {
  if (error instanceof AuthApiError) return defaultMessage(error.code);
  return defaultMessage("UNKNOWN");
}

export function defaultMessage(code: AuthErrorCode): string {
  switch (code) {
    case "PHONE_TAKEN":
      return "این شماره قبلاً ثبت‌نام کرده است. وارد شو یا رمزت را بازیابی کن.";
    case "PASSWORD_INVALID":
      return "رمز عبور با قوانین امنیتی نمی‌خواند.";
    case "CODE_INVALID":
      return "کد واردشده درست نیست. دوباره بررسی کن.";
    case "CODE_EXPIRED":
      return "کد منقضی شده است. کد تازه بگیر.";
    case "TOO_MANY_ATTEMPTS":
      return "تعداد تلاش‌های اشتباه زیاد شده است. کد تازه بگیر.";
    case "RATE_LIMITED":
      return "درخواست‌ها زیاد شده‌اند. کمی صبر کن و دوباره تلاش کن.";
    case "CHALLENGE_NOT_FOUND":
      return "این درخواست معتبر نیست یا منقضی شده است. از اول شروع کن.";
    case "INVALID_CREDENTIALS":
      return "شمارهٔ موبایل یا رمز عبور درست نیست.";
    case "NOT_SIGNED_IN":
      return "نشستت پیدا نشد. دوباره وارد شو.";
    default:
      return "خطای غیرمنتظره‌ای رخ داد. دوباره تلاش کن.";
  }
}
