export type Theme = "dark" | "light";

/* تم پیش‌فرض تیره است. انتخاب کاربر در localStorage می‌ماند و اسکریپت
   آغازین در layout همان را پیش از اولین رنگ‌آمیزی روی <html> می‌گذارد. */
export const THEME_KEY = "leo-learn:theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#171717", light: "#f7f7f7" };
const THEME_EVENT = "leo-learn:theme-change";

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* ذخیره‌سازی در دسترس نبود؛ تم همین نشست اعمال می‌شود */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/* تم فعلی همان data-theme روی <html> است که اسکریپت آغازین گذاشته؛
   React آن را از بیرون می‌خواند و با رویداد تغییر تم به‌روز می‌شود. */
export function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export const serverTheme = (): Theme => "dark";
