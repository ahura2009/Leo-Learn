"use client";

import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import styles from "./auth.module.css";

/* قاب مشترک همهٔ صفحه‌های ورود/ثبت‌نام.
   یک ستون، وسط‌چین و ساده: فقط فرم، روی یک پس‌زمینهٔ آرام. */

export function AuthScreen({ children }: { children: ReactNode }) {
  return (
    <div className={styles.screen}>
      <div className={styles.aura} aria-hidden="true" />
      <div className={styles.dotField} aria-hidden="true" />
      <div className={styles.frame}>
        <div className={styles.brandMark}>
          <Logo className={styles.logoImage} priority />
        </div>
        <div className={styles.card}>{children}</div>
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
