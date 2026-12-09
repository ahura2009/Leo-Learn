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

  /* کانال‌های پشتیبانی. هر کدام خالی باشد، در فوتر و صفحهٔ پشتیبانی
     نمایش داده نمی‌شود؛ هیچ نشانی ساختگی ساخته نمی‌شود. */
  support: {
    /** شمارهٔ تماس به شکل بین‌المللی، فقط برای لینک tel: */
    phone: "+989902155997",
    /** همان شماره برای نمایش (اعدادش در UI فارسی می‌شود) */
    phoneDisplay: "09902155997",
    telegram: "leolern",
    bale: "leolern",
    email: "ahurahasani888@gmail.com",
  },
} as const;

/** آیا حداقل یک کانال تماس تنظیم شده است؟ */
export function hasSupportChannel(): boolean {
  const { phone, telegram, bale, email } = SITE.support;
  return Boolean(phone || telegram || bale || email);
}

export function telegramHref(handle: string): string {
  return `https://t.me/${handle.replace(/^@/, "")}`;
}

export function baleHref(handle: string): string {
  return `https://ble.ir/${handle.replace(/^@/, "")}`;
}
