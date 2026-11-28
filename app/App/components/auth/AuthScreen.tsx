"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { assetPath } from "@/lib/asset-path";
import styles from "./auth.module.css";

/* قاب مشترک همهٔ صفحه‌های ورود/ثبت‌نام.
   ستون برند در سمت چپ (دسکتاپ) و فرم در سمت راست؛ در موبایل فقط فرم. */

export function AuthScreen({
  children,
  aside = true,
}: {
  children: ReactNode;
  aside?: boolean;
}) {
  return (
    <div className={styles.screen}>
      <div className={`${styles.frame} ${aside ? "" : styles.frameSingle}`}>
        <div className={styles.formPanel}>
          <div className={`${styles.card} ${aside ? "" : styles.cardSolo}`}>
            <div className={styles.compactBrand}>
              <Logo className={styles.logoImage} priority />
            </div>
            {children}
          </div>
        </div>
        {aside ? <BrandPanel /> : null}
      </div>
    </div>
  );
}

/* سرصفحهٔ دیده‌شدنی فرم‌ها؛ هم‌زبان تیترهای لندینگ. */
export function AuthHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className={styles.authHead}>
      <p className={styles.kicker}>
        <span className={styles.kickerDot} aria-hidden="true" />
        {kicker}
      </p>
      <h1 className={styles.title}>{title}</h1>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}

function BrandPanel() {
  return (
    <aside className={styles.brandPanel} aria-label="دربارهٔ Leo Learn">
      <div className={styles.brandTop}>
        <Logo className={styles.logoImage} />
      </div>

      <div className={styles.brandCopy}>
        <p className={styles.brandKicker}>تمرین موقعیت‌های واقعی</p>
        <h2 className={styles.brandTitle}>
          انگلیسی را همان‌جایی تمرین کن که لازمش داری
        </h2>
        <p className={styles.brandLead}>
          از سفارش در کافه تا مصاحبهٔ کاری؛ لئو موقعیت را جلوی تو می‌آورد و
          قدم‌به‌قدم همراهت می‌ماند.
        </p>
      </div>

      <div className={styles.brandFig}>
        <div className={styles.leoBubble}>
          <span className={styles.leoName}>لئو</span>
          <p className={styles.leoText}>سلام! آماده‌ای از کافه شروع کنیم؟</p>
        </div>
        <Image
          src={assetPath("/images/leo-hero.webp")}
          alt=""
          width={1254}
          height={1254}
          sizes="(max-width: 960px) 0px, 380px"
          className={styles.leoHero}
          priority
        />
      </div>

      <ul className={styles.brandChips}>
        <li className={styles.brandChip}>سناریوی واقعی</li>
        <li className={styles.brandChip}>تمرین کوتاه روزانه</li>
        <li className={styles.brandChip}>پیشرفت در حساب خودت</li>
      </ul>
    </aside>
  );
}
