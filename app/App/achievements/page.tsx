"use client";

import Link from "next/link";
import { useRequireProfile } from "../hooks/useRequireProfile";
import { useApp } from "../components/AppProvider";
import { LevelBadge } from "../components/LevelBadge";
import { currentStreak } from "../lib/storage";
import { dueReviewCount } from "../lib/review";
import ui from "../components/Ui.module.css";
import styles from "./achievements.module.css";

/* صفحهٔ دستاوردها — خلاصهٔ عددی کل اپ در بالا و نشان‌هایی که فقط از
   همان داده‌های progress ساخته می‌شوند. هیچ نشان و عددی حدس زده نمی‌شود. */

function fa(value: number): string {
  return value.toLocaleString("fa-IR");
}

function nextDayKey(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, (m ?? 1) - 1, (d ?? 1) + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

/** بلندترین رشتهٔ روزهای پیوسته — مبنای نشان‌های زنجیره. */
function longestRun(days: string[]): number {
  const sorted = Array.from(new Set(days)).sort();
  let best = 0;
  let run = 0;
  let previous: string | null = null;

  for (const key of sorted) {
    run = previous && nextDayKey(previous) === key ? run + 1 : 1;
    best = Math.max(best, run);
    previous = key;
  }

  return best;
}

type BadgeGlyphName =
  | "lesson"
  | "pin"
  | "stack"
  | "flame"
  | "calendar-check"
  | "medal"
  | "book"
  | "bookmark"
  | "award"
  | "sun";

function BadgeGlyph({ name }: { name: BadgeGlyphName }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "lesson") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.6" />
        <path d="M10.2 8.6v6.8l5.6-3.4z" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s-6.5-5.4-6.5-10.3a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" />
        <circle cx="12" cy="10.4" r="2.4" />
      </svg>
    );
  }
  if (name === "stack") {
    return (
      <svg {...common}>
        <path d="M12 3.5 20.5 8 12 12.5 3.5 8z" />
        <path d="m4 12 8 4.4 8-4.4" />
        <path d="m4 16 8 4.4 8-4.4" />
      </svg>
    );
  }
  if (name === "flame") {
    return (
      <svg {...common}>
        <path d="M12 3.4c.3 2.9 1.8 4 3.1 5.4a6.6 6.6 0 0 1 1.9 4.7c0 3.4-2.3 6-5 6s-5-2.6-5-6c0-1.9.8-3.4 1.9-4.7.2 1.2.8 2 1.6 2.5.5-2.2 1.5-4.8 1.5-7.9z" />
      </svg>
    );
  }
  if (name === "calendar-check") {
    return (
      <svg {...common}>
        <rect x="3.6" y="5" width="16.8" height="15" rx="2.6" />
        <path d="M3.6 9.4h16.8" />
        <path d="M8 3.2v3.4" />
        <path d="M16 3.2v3.4" />
        <path d="m8.4 14 2.3 2.3 4.3-4.6" />
      </svg>
    );
  }
  if (name === "medal") {
    return (
      <svg {...common}>
        <circle cx="12" cy="14.4" r="5.4" />
        <path d="m12 11.6.9 1.9 2.1.3-1.5 1.5.3 2.1-1.8-1-1.8 1 .3-2.1-1.5-1.5 2.1-.3z" />
        <path d="m8.5 9.6-2.7-5.2" />
        <path d="m15.5 9.6 2.7-5.2" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M12 6.8C10.4 5.3 8 4.6 6 4.6v13c2 0 4.4.7 6 2.2" />
        <path d="M12 6.8c1.6-1.5 4-2.2 6-2.2v13c-2 0-4.4.7-6 2.2" />
        <path d="M12 6.8v13" />
      </svg>
    );
  }
  if (name === "bookmark") {
    return (
      <svg {...common}>
        <path d="M6.2 4h11.6v16.6L12 16.4l-5.8 4.2z" />
      </svg>
    );
  }
  if (name === "award") {
    return (
      <svg {...common}>
        <circle cx="12" cy="9.4" r="5.2" />
        <path d="m8.8 13.6-1.4 7 4.6-2.6 4.6 2.6-1.4-7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 18.5h16" />
      <path d="M7 18.5a5 5 0 0 1 10 0" />
      <path d="M12 4.2v3" />
      <path d="m5.6 7.6 1.8 1.8" />
      <path d="m18.4 7.6-1.8 1.8" />
    </svg>
  );
}

function LockGlyph() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.3" />
      <path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" />
    </svg>
  );
}

function CheckGlyph() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12.5 4.5 4.5L19 6.5" />
    </svg>
  );
}

type Badge = {
  id: string;
  title: string;
  condition: string;
  icon: BadgeGlyphName;
  value: number;
  target: number;
};

export default function AchievementsPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const completedCount = Object.values(progress.scenarios).filter(
    (scenario) => scenario.completedAt,
  ).length;
  const wordCount = Object.keys(progress.words).length;
  const practiceDays = new Set(progress.days).size;
  const streak = currentStreak(progress);
  const longest = longestRun(progress.days);
  const due = dueReviewCount(progress);

  const badges: Badge[] = [
    {
      id: "first-lesson",
      title: "اولین درس",
      condition: "تکمیل ۱ سناریو",
      icon: "lesson",
      value: completedCount,
      target: 1,
    },
    {
      id: "five-scenarios",
      title: "پنج سناریو",
      condition: "تکمیل ۵ سناریو",
      icon: "pin",
      value: completedCount,
      target: 5,
    },
    {
      id: "ten-scenarios",
      title: "ده سناریو",
      condition: "تکمیل ۱۰ سناریو",
      icon: "stack",
      value: completedCount,
      target: 10,
    },
    {
      id: "streak-3",
      title: "زنجیرهٔ ۳ روزه",
      condition: "۳ روز پیوستهٔ تمرین",
      icon: "flame",
      value: longest,
      target: 3,
    },
    {
      id: "streak-7",
      title: "زنجیرهٔ ۷ روزه",
      condition: "۷ روز پیوستهٔ تمرین",
      icon: "calendar-check",
      value: longest,
      target: 7,
    },
    {
      id: "streak-30",
      title: "زنجیرهٔ ۳۰ روزه",
      condition: "۳۰ روز پیوستهٔ تمرین",
      icon: "medal",
      value: longest,
      target: 30,
    },
    {
      id: "words-25",
      title: "۲۵ واژه",
      condition: "۲۵ واژه در دفتر",
      icon: "book",
      value: wordCount,
      target: 25,
    },
    {
      id: "words-50",
      title: "۵۰ واژه",
      condition: "۵۰ واژه در دفتر",
      icon: "bookmark",
      value: wordCount,
      target: 50,
    },
    {
      id: "words-100",
      title: "۱۰۰ واژه",
      condition: "۱۰۰ واژه در دفتر",
      icon: "award",
      value: wordCount,
      target: 100,
    },
    {
      id: "days-30",
      title: "۳۰ روز تمرین",
      condition: "۳۰ روز تمرین در مجموع",
      icon: "sun",
      value: practiceDays,
      target: 30,
    },
  ];

  const earnedCount = badges.filter(
    (badge) => badge.value >= badge.target,
  ).length;
  const earnedPct = Math.round((earnedCount / badges.length) * 100);

  const summary = [
    {
      id: "streak",
      label: "زنجیرهٔ فعلی",
      value: streak,
      unit: "روز",
    },
    {
      id: "scenarios",
      label: "سناریوی تمام‌شده",
      value: completedCount,
      unit: undefined,
    },
    {
      id: "words",
      label: "واژه در دفتر",
      value: wordCount,
      unit: undefined,
    },
    {
      id: "days",
      label: "روز تمرین",
      value: practiceDays,
      unit: undefined,
    },
    {
      id: "due",
      label: "مرور سررسیده",
      value: due.total,
      unit: undefined,
      meta: `${fa(due.words)} واژه · ${fa(due.sentences)} جمله`,
    },
  ];

  return (
    <div className={styles.page}>
      <header className={ui.head}>
        <span className={ui.eyebrow}>دستاوردها</span>
        <h1 className={ui.title}>خلاصهٔ کل اپ</h1>
      </header>

      {/* ---------- خلاصهٔ کل اپ ---------- */}
      <section className={styles.summaryBand} aria-labelledby="app-summary">
        <div className={styles.bandGlow} aria-hidden="true" />

        <div className={styles.summaryTop}>
          <span id="app-summary" className={styles.kicker}>
            نمای کلی
          </span>
          <LevelBadge level={profile.level} label size="lg" />

          <div className={styles.ringWrap}>
            <span
              className={styles.ring}
              style={{
                background: `conic-gradient(var(--gold) ${earnedPct}%, rgba(255, 255, 255, 0.08) 0)`,
              }}
              role="img"
              aria-label={`${fa(earnedCount)} از ${fa(
                badges.length,
              )} نشان کسب‌شده`}
            >
              <span className={styles.ringInner} aria-hidden="true">
                {fa(earnedCount)}
              </span>
            </span>
            <span className={styles.ringLabel}>
              نشان از {fa(badges.length)}
            </span>
          </div>
        </div>

        <div className={styles.summaryGrid}>
          {summary.map((item) => (
            <div key={item.id} className={styles.summaryItem}>
              <span className={styles.summaryLabel}>{item.label}</span>
              <span className={styles.summaryValue}>
                {fa(item.value)}
                {item.unit ? (
                  <span className={styles.summaryUnit}>{item.unit}</span>
                ) : null}
              </span>
              {item.meta ? (
                <span className={styles.summaryMeta}>{item.meta}</span>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- نشان‌ها ---------- */}
      <section className={styles.badgesSection} aria-labelledby="badge-list">
        <div className={styles.sectionHead}>
          <h2 id="badge-list" className={styles.sectionTitle}>
            نشان‌ها
          </h2>
          <span className={styles.sectionMeta}>
            {fa(earnedCount)} از {fa(badges.length)}
          </span>
        </div>

        <ul className={styles.badges}>
          {badges.map((badge) => {
            const earned = badge.value >= badge.target;
            const shown = Math.min(badge.value, badge.target);
            const pct = Math.min(
              Math.round((badge.value / badge.target) * 100),
              100,
            );

            return (
              <li
                key={badge.id}
                className={styles.badge}
                data-earned={earned}
              >
                <span className={styles.badgeIcon} aria-hidden="true">
                  <BadgeGlyph name={badge.icon} />
                </span>

                <div className={styles.badgeBody}>
                  <div className={styles.badgeHead}>
                    <h3 className={styles.badgeTitle}>{badge.title}</h3>
                    <span
                      className={styles.badgeState}
                      data-earned={earned}
                    >
                      {earned ? <CheckGlyph /> : <LockGlyph />}
                      {earned ? "کسب شد" : "قفل"}
                    </span>
                  </div>

                  <p className={styles.badgeCondition}>{badge.condition}</p>

                  <div className={styles.badgeProgress}>
                    <span
                      className={styles.badgeBar}
                      role="img"
                      aria-label={`${fa(pct)} درصد`}
                    >
                      <span
                        className={styles.badgeBarFill}
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className={styles.badgeCount}>
                      {fa(shown)}/{fa(badge.target)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Link href="/App/progress" className={styles.back}>
        بازگشت به پیشرفت
      </Link>
    </div>
  );
}
