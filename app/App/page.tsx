"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import styles from "./mobile.module.css";

type Theme = "dark" | "light";

/* تم پیش‌فرض تیره است. انتخاب کاربر در localStorage می‌ماند و اسکریپت
   آغازین در layout همان را پیش از اولین رنگ‌آمیزی روی <html> می‌گذارد. */
const THEME_KEY = "leo-learn:theme";
const THEME_COLORS: Record<Theme, string> = { dark: "#263238", light: "#f7f7f7" };

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* ذخیره‌سازی در دسترس نبود؛ تم همین نشست اعمال می‌شود */
  }
}

/* شل اپ موبایل — نوار بالا (پروفایل، زنجیره، قدرت، سکه) و نوار پایین
   (خانه، سناریوها، لیگ، فید، فروشگاه و دکمهٔ سه‌خط با شیت باشگاه/لهجه‌ها/تلفظ).
   بدنهٔ صفحه عمداً خالی است تا صفحه‌های بعدی داخل همین شل بنشینند. */

type TabId = "home" | "scenarios" | "league" | "feed" | "store";
type MoreId = "club" | "accents" | "pron";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "home", label: "خانه", icon: "i-home" },
  { id: "scenarios", label: "سناریوها", icon: "i-scenarios" },
  { id: "league", label: "لیگ", icon: "i-league" },
  { id: "feed", label: "فید", icon: "i-feed" },
  { id: "store", label: "فروشگاه", icon: "i-store" },
];

const moreOptions: { id: MoreId; label: string; icon: string; tone: "orange" | "purple" | "sky" }[] = [
  { id: "club", label: "باشگاه", icon: "i-club", tone: "orange" },
  { id: "accents", label: "لهجه‌ها", icon: "i-accents", tone: "purple" },
  { id: "pron", label: "تلفظ", icon: "i-pron", tone: "sky" },
];

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  /* تم ذخیره‌شده را از روی <html> بخوان (اسکریپت آغازین از قبل گذاشته) */
  useEffect(() => {
    if (document.documentElement.dataset.theme === "light") setTheme("light");
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  };

  const themeLabel = theme === "dark" ? "رفتن به تم روشن" : "رفتن به تم تاریک";

  return (
    <div className={styles.app}>
      <IconSprite />

      <div className={styles.shell}>
        <header className={styles.topbar}>
          <button className={styles.avatar} type="button" aria-label="پروفایل">
            <span className={styles.avatarRing}>
              <Image
                src={assetPath("/images/avatars/avatar-03.webp")}
                width={50}
                height={50}
                alt=""
                priority
              />
            </span>
          </button>

          <div className={styles.stats}>
            <span className={`${styles.stat} ${styles.statStreak}`} title="روز پیوسته">
              <span className={styles.well}>
                <svg aria-hidden="true"><use href="#i-flame" /></svg>
              </span>
              <b>۱۲</b>
            </span>
            <span className={`${styles.stat} ${styles.statPower}`} title="انرژی">
              <span className={styles.well}>
                <svg aria-hidden="true"><use href="#i-bolt" /></svg>
              </span>
              <b>۵</b>
            </span>
            <span className={`${styles.stat} ${styles.statCoin}`} title="سکه">
              <span className={styles.well}>
                <svg aria-hidden="true"><use href="#i-coin" /></svg>
              </span>
              <b>۲۵۰</b>
            </span>
          </div>

          <button
            className={styles.themeBtn}
            type="button"
            data-mode={theme}
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            <svg aria-hidden="true"><use href={theme === "dark" ? "#i-sun" : "#i-moon"} /></svg>
          </button>
        </header>

        <main className={styles.canvas} aria-hidden="true" />

        <button
          className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ""}`}
          type="button"
          aria-label="بستن منو"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`${styles.sheet} ${menuOpen ? styles.sheetOpen : ""}`}
          role="menu"
          aria-label="بیشتر"
          aria-hidden={!menuOpen}
        >
          <span className={styles.grabber} aria-hidden="true" />
          <div className={styles.sheetGrid}>
            {moreOptions.map((option) => (
              <button
                key={option.id}
                className={styles.opt}
                type="button"
                role="menuitem"
                data-tone={option.tone}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.optIc}>
                  <svg aria-hidden="true"><use href={`#${option.icon}`} /></svg>
                </span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <nav className={styles.dock} aria-label="ناوبری اصلی">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className={styles.ic}>
                  <svg aria-hidden="true"><use href={`#${tab.icon}`} /></svg>
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}

          <button
            className={styles.menuBtn}
            type="button"
            aria-label="بیشتر"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.bars} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </nav>
      </div>
    </div>
  );
}

/* آیکون‌ها یک‌بار در صفحه تعریف می‌شوند و با <use> استفاده می‌شوند. */
function IconSprite() {
  return (
    <svg className={styles.sprite} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-home" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.8 10.6 12 3.9l8.2 6.7V19a1.6 1.6 0 0 1-1.6 1.6H5.4A1.6 1.6 0 0 1 3.8 19z" />
            <path d="M9.4 20.6v-5.1a2.6 2.6 0 0 1 5.2 0v5.1" />
          </g>
        </symbol>
        <symbol id="i-scenarios" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7.2A2.7 2.7 0 0 1 6.7 4.5h8.1a2.7 2.7 0 0 1 2.7 2.7v3.6a2.7 2.7 0 0 1-2.7 2.7H10l-3.8 3v-3H6.7A2.7 2.7 0 0 1 4 10.8z" />
            <path d="M19.2 9.6a1.9 1.9 0 0 1 1.3 1.8v3.4a1.9 1.9 0 0 1-1.5 1.9l-1.2.2-1.9 1.8v-2.1" />
            <path d="m11.8 7.5.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="currentColor" stroke="none" />
          </g>
        </symbol>
        <symbol id="i-league" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3.2 19 5.9v5.3c0 4.4-2.9 7.8-7 9.6-4.1-1.8-7-5.2-7-9.6V5.9z" />
            <path d="m12 8 1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="currentColor" stroke="none" />
          </g>
        </symbol>
        <symbol id="i-feed" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.6" y="4.8" width="16.8" height="14.4" rx="3.2" />
            <path d="M7.6 9.3h4.6M7.6 13h8.8M7.6 16.3h6.2" />
            <circle cx="15.9" cy="9.3" r="1.15" fill="currentColor" stroke="none" />
          </g>
        </symbol>
        <symbol id="i-store" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.6 8h12.8l1 11.1a1.6 1.6 0 0 1-1.6 1.7H6.2a1.6 1.6 0 0 1-1.6-1.7z" />
            <path d="M8.9 10.2V7.4a3.1 3.1 0 0 1 6.2 0v2.8" />
          </g>
        </symbol>
        <symbol id="i-club" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9.2" cy="8.6" r="3.1" />
            <path d="M3.6 19.6c.5-3.1 2.7-4.9 5.6-4.9s5.1 1.8 5.6 4.9" />
            <path d="M15.4 6a3 3 0 0 1 0 5.4" />
            <path d="M17.2 15.1c1.8.7 2.9 2.2 3.2 4.5" />
          </g>
        </symbol>
        <symbol id="i-accents" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.6" />
            <path d="M3.4 12h17.2" />
            <path d="M12 3.4c2.4 2.4 3.6 5.3 3.6 8.6s-1.2 6.2-3.6 8.6c-2.4-2.4-3.6-5.3-3.6-8.6S9.6 5.8 12 3.4z" />
          </g>
        </symbol>
        <symbol id="i-pron" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.4h3.1l4.5-3.7v12.6l-4.5-3.7H4z" />
            <path d="M15 9a4.3 4.3 0 0 1 0 6" />
            <path d="M17.8 6.4a8.3 8.3 0 0 1 0 11.2" />
          </g>
        </symbol>
        <symbol id="i-flame" viewBox="0 0 24 24">
          <path d="M12.5 2.4c.6 3 5 5 5 9.9a5.5 5.5 0 0 1-11 0c0-2 .8-3.5 2-4.8.1 1.4.7 2.3 1.6 2.8.2-3.2 1.1-5.6 2.4-7.9z" fill="currentColor" />
          <path d="M12 13.6c1 1.2 1.9 2.1 1.9 3.3a1.95 1.95 0 0 1-3.9 0c0-.9.5-1.7 2-3.3z" fill="var(--ll-sunny)" />
        </symbol>
        <symbol id="i-bolt" viewBox="0 0 24 24">
          <path d="M13.5 2.4 5.1 13.5h5.1l-1 8.1 8.5-11.2h-5.2z" fill="currentColor" />
        </symbol>
        <symbol id="i-sun" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
          </g>
        </symbol>
        <symbol id="i-moon" viewBox="0 0 24 24">
          <path d="M20.4 14.7A8.7 8.7 0 0 1 9.3 3.6a8.7 8.7 0 1 0 11.1 11.1z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-coin" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.4" fill="var(--ll-sunny)" />
          <circle cx="12" cy="12" r="6.3" fill="none" stroke="var(--ll-sunny-deep)" strokeWidth="1.6" />
          <path d="m12 8.7.75 2.05 2.05.75-2.05.75L12 14.3l-.75-2.05L9.2 11.5l2.05-.75z" fill="var(--ll-sunny-deep)" />
        </symbol>
      </defs>
    </svg>
  );
}
