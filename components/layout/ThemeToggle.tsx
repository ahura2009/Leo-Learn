"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

/* دکمهٔ تغییر تم برای لندینگ و صفحه‌های عمومی — همان مکانیزم اپ:
   کلید localStorage و data-theme روی <html>، که اسکریپت آغازین در
   layout ریشه پیش از اولین رنگ‌آمیزی اعمالش می‌کند. */

type Theme = "dark" | "light";

const THEME_KEY = "leo-learn:theme";
const THEME_COLORS: Record<Theme, string> = { dark: "#070c18", light: "#f7f9fc" };

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    if (document.documentElement.dataset.theme === "light") setTheme("light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ذخیره‌سازی در دسترس نبود؛ تم همین نشست اعمال می‌شود */
    }
  };

  const label = theme === "dark" ? "رفتن به تم روشن" : "رفتن به تم تاریک";

  return (
    <button
      type="button"
      className={styles.toggle}
      data-mode={theme}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {theme === "dark" ? (
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
          </g>
        ) : (
          <path
            d="M20.4 14.7A8.7 8.7 0 0 1 9.3 3.6a8.7 8.7 0 1 0 11.1 11.1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
