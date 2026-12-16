"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { CtaLink } from "@/components/ui/CtaLink";
import { HeaderNav } from "./HeaderNav";
import { ThemeToggle } from "./ThemeToggle";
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
            <span className={styles.wordmarkEn}>Leo Lern</span>
          </span>
        </Link>

        {/* منو — وسط روی دسکتاپ، کشویی روی موبایل */}
        <HeaderNav onNavigate={() => setMenuOpen(false)} />

        {/* دکمه‌ها — سمت چپ: ورود توخالی، ثبت‌نام پُر */}
        <div className={styles.actions}>
          <ThemeToggle />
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

          <Link href="/App/sign-in" className={styles.signIn}>
            ورود
          </Link>

          <CtaLink href="/App/sign-up" className={styles.cta} where="header">
            ثبت‌نام
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
