"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { SITE } from "@/lib/site";
import { CtaLink } from "@/components/ui/CtaLink";
import { HeaderNav } from "./HeaderNav";
import styles from "./Header.module.css";

/* هدر لندینگ. روی دسکتاپ منو بین برند و دکمه‌ها می‌نشیند؛ روی موبایل
   پهنای کافی برای پنج لینک نیست، پس همان منو از دکمهٔ منو به شکل
   کشویی زیر هدر باز می‌شود. */

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [onPath, setOnPath] = useState(false);

  /* دکمهٔ «مسیر» تا وقتی کاربر داخل همان بخش است فعال می‌ماند.
     IntersectionObserver فقط هنگام ورود/خروج صدا می‌زند، پس روی
     هزینهٔ اسکرول اثری ندارد. */
  useEffect(() => {
    const section = document.getElementById("path");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnPath(entry.isIntersecting),
      { rootMargin: "-35% 0px -45% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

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

          {/* دکمهٔ جدا برای نقشهٔ راه — از منوی بخش‌ها جداست */}
          <a
            href="#path"
            className={`${styles.pathButton} ${
              onPath ? styles.pathButtonActive : ""
            }`}
            aria-current={onPath ? "location" : undefined}
          >
            مسیر
          </a>

          <Link href="/App/sign-in" className={styles.signIn}>
            ورود
          </Link>

          <CtaLink href={SITE.demoHref} className={styles.cta} where="header">
            {SITE.ctaShort}
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
