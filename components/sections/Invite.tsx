import Link from "next/link";
import styles from "./Invite.module.css";

/* تنها بخش صفحهٔ خانه: بدون تیتر و بدون متن، فقط دو درِ ورودی
   به فلش‌کارت‌ها و گرامر. */
export function Invite() {
  return (
    <section className={styles.invite} aria-label="شروع یادگیری">
      <div className={styles.grid}>
        <Link
          href="/App/tools/cards"
          className={styles.card}
          aria-label="رفتن به فلش‌کارت‌ها"
        >
          <span className={styles.glow} aria-hidden="true" />

          <span className={styles.icon} aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="7" width="13" height="14" rx="3" />
              <path d="M7.5 7V5.5A2.5 2.5 0 0 1 10 3h6.5A2.5 2.5 0 0 1 19 5.5V15" />
              <path d="M7 12h5" />
              <path d="M7 16h3" />
            </svg>
          </span>

          <span className={styles.label}>فلش‌کارت‌ها</span>

          <span className={styles.arrow} aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </span>
        </Link>

        <Link
          href="/App/grammar"
          className={styles.card}
          data-tone="grammar"
          aria-label="رفتن به گرامر"
        >
          <span className={styles.glow} aria-hidden="true" />

          <span className={styles.icon} aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              <path d="M9 7h7" />
              <path d="M9 11h5" />
            </svg>
          </span>

          <span className={styles.label}>گرامر</span>

          <span className={styles.arrow} aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
