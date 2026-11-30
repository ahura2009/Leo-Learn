"use client";

import Link from "next/link";
import { useRequireProfile } from "../hooks/useRequireProfile";
import { useApp } from "../components/AppProvider";
import { LevelBadge } from "../components/LevelBadge";
import { SpeakButton } from "../components/SpeakButton";
import { currentStreak, todayKey } from "../lib/storage";
import { dueReviewCount } from "../lib/review";
import { getScenario, getScenarioMeta, scenarioMeta } from "../lib/scenarios";
import ui from "../components/Ui.module.css";
import styles from "./progress.module.css";

/* صفحهٔ پیشرفت — همهٔ عددها از progress و profile می‌آیند.
   یک نوار سرصفحه با عددهای بزرگ، فعالیت هشت‌هفته‌ای، ریزآمار جلسه‌ها،
   ردیف هر سناریوی شروع‌شده و فهرست واژه‌ها. */

const WEEKDAY_FA = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

const HEAT_WEEKS = 8;

function fa(value: number): string {
  return value.toLocaleString("fa-IR");
}

function nextDayKey(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return todayKey(new Date(y, (m ?? 1) - 1, (d ?? 1) + 1));
}

/** بلندترین رشتهٔ روزهای پیوسته در کل تاریخچه. */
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

/** هفت روز اخیر برای نوار کوچک سرصفحه — امروز در چپ. */
function recentWeek(days: string[]) {
  const daySet = new Set(days);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = todayKey(date);
    return {
      key,
      label: WEEKDAY_FA[date.getDay()],
      done: daySet.has(key),
      today: index === 6,
    };
  });
}

/** هشت هفتهٔ اخیر، از شنبه تا جمعه؛ ستون آخرِ گرید همان هفتهٔ جاری است. */
function heatWeeks(days: string[]) {
  const daySet = new Set(days);
  const today = new Date();
  const todayK = todayKey(today);
  /* getDay() از یکشنبه صفر شروع می‌شود؛ شنبه شش است. */
  const backToSaturday = (today.getDay() + 1) % 7;

  const start = new Date(today);
  start.setDate(
    today.getDate() - backToSaturday - (HEAT_WEEKS - 1) * 7,
  );

  const cells: {
    key: string;
    done: boolean;
    today: boolean;
    future: boolean;
  }[] = [];

  let windowDays = 0;

  for (let offset = 0; offset < HEAT_WEEKS * 7; offset += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    const key = todayKey(date);
    const done = daySet.has(key);
    const future = key > todayK;

    if (done && !future) windowDays += 1;

    cells.push({ key, done, today: key === todayK, future });
  }

  return { cells, windowDays, totalDays: HEAT_WEEKS * 7 };
}

function shortDate(iso?: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("fa-IR");
}

type GlyphName = "check" | "book" | "flame" | "trophy" | "chevron";

function Glyph({ name, size = 16 }: { name: GlyphName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "check") {
    return (
      <svg {...common}>
        <path d="m5 12.5 4.5 4.5L19 6.5" />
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
  if (name === "flame") {
    return (
      <svg {...common}>
        <path d="M12 3.4c.3 2.9 1.8 4 3.1 5.4a6.6 6.6 0 0 1 1.9 4.7c0 3.4-2.3 6-5 6s-5-2.6-5-6c0-1.9.8-3.4 1.9-4.7.2 1.2.8 2 1.6 2.5.5-2.2 1.5-4.8 1.5-7.9z" />
      </svg>
    );
  }
  if (name === "trophy") {
    return (
      <svg {...common}>
        <path d="M7.5 3.8h9v5.4a4.5 4.5 0 0 1-9 0z" />
        <path d="M7.5 5.4H4.6v1.2a3.2 3.2 0 0 0 3.2 3.2" />
        <path d="M16.5 5.4h2.9v1.2a3.2 3.2 0 0 1-3.2 3.2" />
        <path d="M12 13.7v3" />
        <path d="M8.6 20h6.8l-.7-3.3H9.3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export default function ProgressPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  /* ---------- عددهای سرصفحه ---------- */
  const scenarioRows = Object.entries(progress.scenarios)
    .map(([slug, value]) => {
      const meta = getScenarioMeta(slug);
      const scenario = getScenario(slug);
      /* مثل صفحهٔ درس: مرحله‌های نتیجه جدا از مرحله‌های محتوا حساب می‌شوند. */
      const total = scenario?.steps.length ?? 0;
      const finished = Boolean(value.completedAt);
      const ratio = finished
        ? 1
        : total > 0
          ? Math.min(value.stepIndex / total, 1)
          : 0;
      const stamp = value.updatedAt ?? value.completedAt ?? value.startedAt;

      return {
        slug,
        value,
        meta,
        finished,
        total,
        ratio,
        stamp,
        title: scenario?.title ?? meta?.title ?? slug,
      };
    })
    .sort((a, b) => {
      /* نیمه‌کاره‌ها بالا می‌مانند تا ادامه‌دادن آسان باشد. */
      if (a.finished !== b.finished) return a.finished ? 1 : -1;
      return (b.stamp ?? "").localeCompare(a.stamp ?? "");
    });

  const completedCount = scenarioRows.filter((row) => row.finished).length;
  const inProgressCount = scenarioRows.length - completedCount;

  const words = Object.entries(progress.words).sort((a, b) =>
    (b[1].lastSeenAt ?? "").localeCompare(a[1].lastSeenAt ?? ""),
  );

  const streak = currentStreak(progress);
  const longest = longestRun(progress.days);
  const practiceDays = new Set(progress.days).size;
  const due = dueReviewCount(progress);

  let openMistakes = 0;
  let mistakesInScenarios = 0;
  for (const scenario of Object.values(progress.scenarios)) {
    const count = Object.keys(scenario.mistakes ?? {}).length;
    openMistakes += count;
    if (count > 0) mistakesInScenarios += 1;
  }

  const week = recentWeek(progress.days);
  const heat = heatWeeks(progress.days);

  const sessions = [
    { label: "سناریوهای تمام‌شده", value: completedCount },
    { label: "سناریوهای در جریان", value: inProgressCount },
    { label: "روزهای تمرین", value: practiceDays },
    { label: "بلندترین زنجیره", value: longest, unit: "روز" },
    {
      label: "کارهای مرور سررسیده",
      value: due.total,
      meta: `${fa(due.words)} واژه · ${fa(due.sentences)} جمله`,
    },
    {
      label: "خطاهای باز",
      value: openMistakes,
      meta:
        mistakesInScenarios > 0
          ? `در ${fa(mistakesInScenarios)} سناریو`
          : undefined,
    },
  ];

  return (
    <div className={styles.page}>
      <header className={ui.head}>
        <span className={ui.eyebrow}>پیشرفت</span>
        <h1 className={ui.title}>آنچه تا حالا ساخته‌ای</h1>
      </header>

      {/* ---------- نوار سرصفحه ---------- */}
      <section className={styles.band} aria-labelledby="overview">
        <div className={styles.bandGlow} aria-hidden="true" />

        <div className={styles.bandTop}>
          <span id="overview" className={styles.bandKicker}>
            نمای کلی
          </span>
          <LevelBadge level={profile.level} label size="lg" />
        </div>

        <div className={styles.bandStats}>
          <div className={styles.bigStat}>
            <span className={styles.bigIcon} aria-hidden="true">
              <Glyph name="check" size={15} />
            </span>
            <span className={styles.bigNum}>{fa(completedCount)}</span>
            <span className={styles.bigLabel}>سناریوی تمام‌شده</span>
            <span className={styles.bigMeta}>
              از {fa(scenarioMeta.length)} سناریو
            </span>
          </div>

          <div className={styles.bigStat}>
            <span className={styles.bigIcon} aria-hidden="true">
              <Glyph name="book" size={15} />
            </span>
            <span className={styles.bigNum}>{fa(words.length)}</span>
            <span className={styles.bigLabel}>واژه در دفتر</span>
            <span className={styles.bigMeta}>
              {words.length === 0
                ? "هنوز خالی"
                : due.words > 0
                  ? `${fa(due.words)} واژه برای مرور`
                  : "بدون واژهٔ سررسیده"}
            </span>
          </div>

          <div className={styles.bigStat}>
            <span className={styles.bigIcon} aria-hidden="true">
              <Glyph name="flame" size={15} />
            </span>
            <span className={`${styles.bigNum} ${styles.bigNumGold}`}>
              {fa(streak)}
            </span>
            <span className={styles.bigLabel}>روز پیوسته</span>
            <span className={styles.bigMeta}>
              {longest > 0
                ? `بلندترین: ${fa(longest)} روز`
                : "بدون زنجیرهٔ ثبت‌شده"}
            </span>
          </div>
        </div>

        <div className={styles.spark}>
          <span className={styles.sparkLabel}>هفت روز اخیر</span>
          <ol className={styles.sparkDays}>
            {week.map((day) => (
              <li
                key={day.key}
                className={styles.sparkDay}
                aria-label={`${day.label}، ${
                  day.done ? "تمرین‌شده" : "بدون تمرین"
                }`}
              >
                <span
                  className={`${styles.sparkDot} ${
                    day.done ? styles.sparkOn : ""
                  } ${day.today ? styles.sparkToday : ""}`}
                  aria-hidden="true"
                >
                  {day.done ? <Glyph name="check" size={12} /> : null}
                </span>
                <span className={styles.sparkName} aria-hidden="true">
                  {day.label.slice(0, 1)}
                </span>
              </li>
            ))}
          </ol>
          <span className={styles.sparkCount}>
            {fa(week.filter((day) => day.done).length)} از {fa(week.length)} روز
          </span>
        </div>
      </section>

      <Link href="/App/achievements" className={styles.bridge}>
        <span className={styles.bridgeIcon} aria-hidden="true">
          <Glyph name="trophy" size={20} />
        </span>
        <span className={styles.bridgeText}>
          <span className={styles.bridgeTitle}>دستاوردها</span>
          <span className={styles.bridgeMeta}>نشان‌ها و خلاصهٔ کل اپ</span>
        </span>
        <span className={styles.bridgeArrow} aria-hidden="true">
          <Glyph name="chevron" size={17} />
        </span>
      </Link>

      {/* ---------- فعالیت و جلسه‌ها ---------- */}
      <div className={styles.twoCol}>
        <section className={styles.panel} aria-labelledby="activity">
          <div className={styles.panelHead}>
            <h2 id="activity" className={styles.panelTitle}>
              فعالیت هفتگی
            </h2>
            <span className={styles.panelMeta}>
              {fa(heat.windowDays)} روز از {fa(heat.totalDays)} روز
            </span>
          </div>

          <div
            className={styles.heatGrid}
            role="img"
            aria-label={`هشت هفتهٔ اخیر؛ ${fa(heat.windowDays)} روز تمرین‌شده`}
          >
            {heat.cells.map((cell) => (
              <span
                key={cell.key}
                className={`${styles.heatCell} ${
                  cell.today ? styles.heatToday : ""
                }`}
                data-state={
                  cell.future ? "future" : cell.done ? "done" : "empty"
                }
              />
            ))}
          </div>

          <p className={styles.heatCaption}>
            ستون‌ها هفته‌ها؛ از شنبه (راست) تا جمعه (چپ).
          </p>

          <ul className={styles.legend}>
            <li className={styles.legendItem}>
              <span className={styles.legendSwatch} data-tone="done" />
              روز تمرین‌شده
            </li>
            <li className={styles.legendItem}>
              <span className={styles.legendSwatch} data-tone="empty" />
              بدون تمرین
            </li>
            <li className={styles.legendItem}>
              <span className={styles.legendSwatch} data-tone="today" />
              امروز
            </li>
          </ul>
        </section>

        <section className={styles.panel} aria-labelledby="sessions">
          <div className={styles.panelHead}>
            <h2 id="sessions" className={styles.panelTitle}>
              جلسه‌ها
            </h2>
            <span className={styles.panelMeta}>مجموع</span>
          </div>

          <div className={styles.metrics}>
            {sessions.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <span className={styles.metricValue}>
                  {fa(metric.value)}
                  {metric.unit ? (
                    <span className={styles.metricUnit}>{metric.unit}</span>
                  ) : null}
                </span>
                <span className={styles.metricLabel}>{metric.label}</span>
                {metric.meta ? (
                  <span className={styles.metricMeta}>{metric.meta}</span>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ---------- سناریوها ---------- */}
      <section className={styles.stack} aria-labelledby="scenario-list">
        <div className={styles.panelHead}>
          <h2 id="scenario-list" className={styles.sectionTitle}>
            سناریوها
          </h2>
          <span className={styles.panelMeta}>
            {fa(scenarioRows.length)} از {fa(scenarioMeta.length)}
          </span>
        </div>

        {scenarioRows.length === 0 ? (
          <div className={ui.empty}>
            <p>هنوز سناریویی شروع نشده.</p>
            <Link href="/App/practice" className={ui.ghost}>
              رفتن به تمرین‌ها
            </Link>
          </div>
        ) : (
          <ul className={styles.rows}>
            {scenarioRows.map((row) => (
              <li key={row.slug} className={styles.row}>
                <div className={styles.rowTop}>
                  <span className={styles.rowTitle}>{row.title}</span>
                  {row.meta ? (
                    <LevelBadge level={row.meta.level} size="sm" />
                  ) : null}
                  <span
                    className={`${styles.rowStatus} ${
                      row.finished ? styles.rowDone : ""
                    }`}
                  >
                    {row.finished ? "تمام‌شده" : "در جریان"}
                  </span>
                </div>

                <div
                  className={styles.rowBar}
                  role="img"
                  aria-label={`${fa(Math.round(row.ratio * 100))} درصد`}
                >
                  <span
                    className={styles.rowBarFill}
                    style={{ width: `${Math.round(row.ratio * 100)}%` }}
                  />
                </div>

                <div className={styles.rowFoot}>
                  <span className={styles.rowMeta}>
                    {row.finished
                      ? [
                          "تمام‌شده",
                          shortDate(row.value.completedAt),
                        ]
                          .filter(Boolean)
                          .join(" · ")
                      : row.total > 0
                        ? `مرحلهٔ ${fa(
                            Math.min(row.value.stepIndex + 1, row.total),
                          )} از ${fa(row.total)}`
                        : "بدون محتوای درس"}
                  </span>
                  {row.meta?.available ? (
                    <Link
                      href={`/App/scenario/${row.slug}`}
                      className={styles.rowLink}
                    >
                      باز کردن
                      <Glyph name="chevron" size={14} />
                    </Link>
                  ) : (
                    <Link href="/App/practice" className={styles.rowLink}>
                      تمرین‌ها
                      <Glyph name="chevron" size={14} />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------- واژه‌ها ---------- */}
      <section className={styles.stack} aria-labelledby="word-list">
        <div className={styles.panelHead}>
          <h2 id="word-list" className={styles.sectionTitle}>
            واژه‌ها
          </h2>
          <span className={styles.panelMeta}>{fa(words.length)} واژه</span>
        </div>

        {words.length === 0 ? (
          <div className={ui.empty}>
            <p>هنوز واژه‌ای ثبت نشده.</p>
            <Link href="/App/practice" className={ui.ghost}>
              رفتن به تمرین‌ها
            </Link>
          </div>
        ) : (
          <ul className={styles.wordGrid}>
            {words.map(([en, value]) => (
              <li key={en} className={styles.word}>
                <span className={styles.wordMain}>
                  <span dir="ltr" className={styles.wordEn}>
                    {en}
                  </span>
                  <span className={styles.wordFa}>{value.fa || "—"}</span>
                </span>
                <SpeakButton text={en} compact />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
