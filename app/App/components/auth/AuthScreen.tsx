"use client";

import type { ReactNode } from "react";
import shell from "../../shell.module.css";
import styles from "./auth.module.css";

/* قاب مشترک همهٔ صفحه‌های ورود/ثبت‌نام — همان قاب گوشیِ اپ موبایل
   (روی نمایشگر پهن وسط‌چین با گوشه‌های گرد، روی گوشی تمام‌صفحه) و
   داخلش یک ستون ساده با فرم، روی پس‌زمینهٔ آرام همان تم. */

export function AuthScreen({ children }: { children: ReactNode }) {
  return (
    <div className={shell.app}>
      <div className={shell.shell}>
        <main className={styles.scroll}>
          <div className={styles.card}>{children}</div>
        </main>
      </div>
    </div>
  );
}

/* سرصفحهٔ دیده‌شدنی فرم‌ها؛ هم‌زبان تیترهای اپ. */
export function AuthHeading({ title }: { title: string }) {
  return (
    <header className={styles.authHead}>
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
