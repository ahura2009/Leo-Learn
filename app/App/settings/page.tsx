"use client";

import Link from "next/link";
import { useRequireProfile } from "../hooks/useRequireProfile";
import ui from "../components/Ui.module.css";
import styles from "./settings.module.css";

/* تنظیمات — فعلاً فقط یک مقصد: پشتیبانی.
   هر چیز تازه‌ای که اضافه شود، یک ردیف در همین کارت می‌شود. */

export default function SettingsPage() {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <span className={ui.eyebrow}>تنظیمات</span>
        <h1 className={styles.title}>تنظیمات</h1>
      </header>

      <section className={styles.card} aria-label="تنظیمات حساب">
        <Link href="/App/settings/support" className={styles.row}>
          <span className={styles.rowIcon}>
            <Icon name="help" />
          </span>
          <span className={styles.rowBody}>
            <span className={styles.rowLabel}>پشتیبانی</span>
            <span className={styles.rowValue}>سؤالی داری یا مشکلی پیش آمده؟</span>
          </span>
          <span className={styles.rowChevron}>
            <Icon name="chevron" />
          </span>
        </Link>
      </section>
    </div>
  );
}

function Icon({ name, size = 17 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "help") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.6" />
        <path d="M12 17.2h.01" />
      </svg>
    );
  }
  if (name === "chevron") {
    return (
      <svg {...common} strokeWidth={2.2}>
        <path d="M15 18l-6-6 6-6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
