"use client";

import Link from "next/link";
import { useRequireProfile } from "../../hooks/useRequireProfile";
import ui from "../../components/Ui.module.css";
import styles from "../settings.module.css";

/* پشتیبانی — زیرمجموعهٔ تنظیمات. فعلاً فقط یک جای خالی. */

export default function SupportPage() {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1 className={styles.title}>پشتیبانی</h1>
      </header>

      <section className={styles.placeholder}>
        <h2 className={styles.placeholderTitle}>راه تماس</h2>
        <p className={styles.placeholderText}>
          صفحهٔ پشتیبانی در سایت، وضعیت کانال تماس و کارهایی که خودت می‌توانی
          انجام دهی را توضیح می‌دهد.
        </p>
        <Link href="/support" className={ui.button}>
          رفتن به صفحهٔ پشتیبانی
        </Link>
      </section>

      <Link href="/App/settings" className={styles.back}>
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
        بازگشت به تنظیمات
      </Link>
    </div>
  );
}
