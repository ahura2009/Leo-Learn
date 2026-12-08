/* آنالیتیکس — یک نقطهٔ واحد برای رویدادها.
   هیچ سرویس بیرونی هنوز وصل نیست؛ رویدادها در dataLayer جمع می‌شوند تا
   وقتی ابزار اندازه‌گیری انتخاب شد، فقط با یک اسکریپت وصل شود و بقیهٔ کد
   دست نخورد. تا آن روز هیچ داده‌ای جایی فرستاده نمی‌شود. */

type Payload = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, payload: Payload = {}): void {
  if (typeof window === "undefined") return;

  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...payload, ts: Date.now() });
  } catch {
    /* اندازه‌گیری هرگز نباید صفحه را بشکند */
  }
}
