/* ثابت‌های مشترک لندینگ، دمو و صفحه‌های عمومی.
   متن CTA فقط از اینجا خوانده می‌شود تا همهٔ دکمه‌های اصلی یک برچسب و
   یک مقصد داشته باشند (تسک P0-2). */

export const SITE = {
  name: "Leo Lern",
  nameFa: "لئو لرن",
  domain: "leolern.ir",

  /** تنها CTA اصلی — در هدر، هیرو، قیمت، CTA پایانی و فوتر یکسان است */
  cta: "درس اول را رایگان امتحان کن",
  /** همان دکمه با متن کوتاه‌تر، فقط جایی که فضا کم است */
  ctaShort: "امتحان کن",

  /** درس کافه بدون ثبت‌نام و بدون ذخیرهٔ پیشرفت */
  demoHref: "/demo",

  /* کانال پشتیبانی. تا وقتی این دو خالی‌اند، صفحهٔ پشتیبانی و فوتر
     هیچ نشانی ساختگی نشان نمی‌دهند و فقط وضعیت را توضیح می‌دهند.
     برای فعال‌شدن، یکی را پر کن؛ بقیهٔ صفحه‌ها خودکار به‌روز می‌شوند. */
  support: {
    telegram: "" as string,
    email: "" as string,
  },
} as const;

/** آیا حداقل یک کانال تماس تنظیم شده است؟ */
export function hasSupportChannel(): boolean {
  return Boolean(SITE.support.telegram || SITE.support.email);
}

export function telegramHref(handle: string): string {
  return `https://t.me/${handle.replace(/^@/, "")}`;
}
