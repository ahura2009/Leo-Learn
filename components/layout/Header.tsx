"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { HeaderNav } from "./HeaderNav";
import styles from "./Header.module.css";

/* هدر لندینگ. روی دسکتاپ منو بین برند و دکمه‌ها می‌نشیند؛ روی موبایل
   پهنای کافی برای پنج لینک نیست، پس همان منو از دکمهٔ منو به شکل
   کشویی زیر هدر باز می‌شود. */

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  /* با بزرگ‌شدن پنجره، حالت کشویی بسته می‌شود تا منوی دسکتاپ
     دوباره در جای خودش دیده شود. */
  useEffect(() => {
    if (!menuOpen) return;

    const closeOnWide = () => {
      if (window.matchMedia("(min-width: 721px)").matches) setMenuOpen(false);
    };

    window.addEventListener("resize", closeOnWide);
    return () => window.removeEventListener("resize", closeOnWide);
  }, [menuOpen]);

  return (
    <header className={styles.header} data-menu={menuOpen ? "open" : undefined}>
      <div className={styles.headerInner}>
        {/* لوگو و نام برند — سمت راست (شروع در RTL).
            لوگوی تصویری دو خطی است، اما نام فارسی را نمی‌رساند؛
            پس «لئو لرن» کنارش نوشته می‌شود. */}
        <Link href="/" className={styles.logo} aria-label="لئو لرن">
          <Logo className={styles.logoImage} priority />
          <span className={styles.wordmark}>
            <strong className={styles.wordmarkFa}>لئو لرن</strong>
            <span className={styles.wordmarkEn}>Leo Learn</span>
          </span>
        </Link>

        {/* منو — وسط روی دسکتاپ، کشویی روی موبایل */}
        <HeaderNav onNavigate={() => setMenuOpen(false)} />

        {/* دکمه‌ها — سمت چپ */}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>

          <button
            type="button"
            className={styles.iconButton}
            aria-label="حالت روشن و تاریک"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>

          <Link href="/App/sign-in" className={styles.cta}>
            ثبت‌نام / ورود
          </Link>
        </div>
      </div>
    </header>
  );
}
