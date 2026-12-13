import { SITE } from "@/lib/site";
import styles from "./FeatureStrip.module.css";

/* نوار قابلیت‌ها — یک ردیف پیوسته که از راست به چپ می‌رود.
   هر قابلیت اینجا در `docs/truth.md` ردیف «دارد» دارد؛ چیزی که
   ساخته نشده، اسمش هم اینجا نیست. */

type Feature = {
  title: string;
  icon: React.ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const features: Feature[] = [
  {
    title: "سناریوی واقعی",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    ),
  },
  {
    title: "گفت‌وگو با لئو",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M2 6.2A2.7 2.7 0 0 1 4.7 3.5h7.6A2.7 2.7 0 0 1 15 6.2v4.6a2.7 2.7 0 0 1-2.7 2.7H8l-3.7 3v-3h-1A1.3 1.3 0 0 1 2 12.2Z" />
        <path d="M17.5 8.5h2.8a1.7 1.7 0 0 1 1.7 1.7v3.6a1.7 1.7 0 0 1-1.7 1.7h-.5v2.6l-3.1-2.6h-1.2a1.7 1.7 0 0 1-1.7-1.7" />
      </svg>
    ),
  },
  {
    title: "بازخورد فارسی",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.4 12.2 2.4 2.4 4.8-5.2" />
      </svg>
    ),
  },
  {
    title: "صدای انگلیسی",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 9.6h3L11 6.2v11.6L7 14.4H4.9A1.4 1.4 0 0 1 3.5 13v-2a1.4 1.4 0 0 1 1.4-1.4Z" />
        <path d="M14.6 9.2a4 4 0 0 1 0 5.6" />
        <path d="M17.6 6.6a8 8 0 0 1 0 10.8" />
      </svg>
    ),
  },
  {
    title: "درس‌های گرامر",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 20h4L20 8a2.1 2.1 0 0 0-3-3L5 17v3Z" />
        <path d="m14.4 6.4 3 3" />
      </svg>
    ),
  },
  {
    title: "مرور فاصله‌دار",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M20 12a8 8 0 1 1-2.6-5.9" />
        <path d="M20 4.2v4.6h-4.6" />
      </svg>
    ),
  },
  {
    title: "فلش‌کارت",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="3.2" y="7.2" width="12.6" height="13" rx="2.6" />
        <path d="M7.4 4.2h9.2a2.6 2.6 0 0 1 2.6 2.6v10.4" />
      </svg>
    ),
  },
  {
    title: "دیکشنری",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4.2 5.6A2.6 2.6 0 0 1 6.8 3h11.8v15.2H6.8a2.6 2.6 0 0 0-2.6 2.6Z" />
        <path d="M18.6 18.2V21H6.8" />
      </svg>
    ),
  },
  {
    title: "بررسی متن",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M13.8 3.2H7a2 2 0 0 0-2 2v13.6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.4Z" />
        <path d="M13.8 3.2v5.2H19" />
        <path d="M8.6 13.2h6.8M8.6 16.6h4.4" />
      </svg>
    ),
  },
  {
    title: "روزهای پیوسته",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M3.6 20.4h16.8" />
        <rect x="5.4" y="12.4" width="3.4" height="5.6" rx="1.2" />
        <rect x="10.3" y="8.4" width="3.4" height="9.6" rx="1.2" />
        <rect x="15.2" y="4.6" width="3.4" height="13.4" rx="1.2" />
      </svg>
    ),
  },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {features.map((feature) => (
        <li key={feature.title} className={styles.item}>
          <span className={styles.icon} aria-hidden="true">
            {feature.icon}
          </span>
          <span className={styles.label}>{feature.title}</span>
        </li>
      ))}
    </ul>
  );
}

export function FeatureStrip() {
  return (
    <section className={styles.strip} aria-label={`قابلیت‌های ${SITE.nameFa}`}>
      <div className={styles.window}>
        <div className={styles.track}>
          <Row />
          {/* نسخه‌های بعدی فقط برای بسته‌شدنِ حلقه‌اند؛ برای صفحه‌خوان تکرار نمی‌شوند. */}
          <Row hidden />
          <Row hidden />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
