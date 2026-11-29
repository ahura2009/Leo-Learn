"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequireProfile } from "./hooks/useRequireProfile";
import { useApp } from "./components/AppProvider";
import { LevelBadge } from "./components/LevelBadge";
import {
  dailySuggestion,
  lastLesson,
  resumeTarget,
  todayState,
} from "./lib/dashboard";
import { scenarioMeta } from "./lib/scenarios";
import { dueReviewCount } from "./lib/review";
import { todayKey } from "./lib/storage";
import { assetPath } from "@/lib/asset-path";
import ui from "./components/Ui.module.css";
import styles from "./today.module.css";

/* اولویت صفحه: ۱) زنجیرهٔ تمرین ۲) آخرین درس ۳) تمرین پیشنهادی
   ۴) دسترسی سریع. آمار اضافه نمایش داده نمی‌شود. */

/* نام روزهای هفته؛ getDay() از یکشنبه صفر شروع می‌شود. */
const WEEKDAY_FA = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

const MILESTONES = [7, 14, 30, 60, 100, 180, 365];

function nextMilestone(streak: number): number {
  return (
    MILESTONES.find((step) => step > streak) ??
    Math.ceil((streak + 1) / 365) * 365
  );
}

/* هفت روز اخیر، قدیمی‌تر در راست (شروع خواندن در RTL) و امروز در چپ. */
function lastWeek(progressDays: string[]) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  return days.map((date, i) => {
    const key = todayKey(date);
    return {
      key,
      label: WEEKDAY_FA[date.getDay()],
      done: progressDays.includes(key),
      today: i === 6,
    };
  });
}

/* فلش انتهای کارت‌های دسترسی سریع؛ در موبایل پنهان است. */
function Arrow() {
  return (
    <span className={styles.quickArrow} aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </span>
  );
}

export default function TodayPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const lesson = lastLesson(progress);
  const resume = resumeTarget(progress, lesson);
  const suggestion = dailySuggestion(progress, lesson);
  const today = todayState(progress, lesson, profile.name);
  const wordCount = Object.keys(progress.words).length;
  const due = dueReviewCount(progress);
  const lessonHref = `/App/scenario/${lesson.meta.slug}`;

  const week = lastWeek(progress.days);
  const goal = nextMilestone(today.streak);
  const goalPct = Math.min(Math.round((today.streak / goal) * 100), 100);

  return (
    <div className={styles.dashboard}>
      {/* ---------- ۱. زنجیرهٔ تمرین ---------- */}
      <section className={styles.streak} aria-label="زنجیرهٔ تمرین">
        <div className={styles.streakGlow} aria-hidden="true" />

        <div className={styles.streakTop}>
          <span className={styles.flame} aria-hidden="true">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="none"
            >
              <path d="M12 2.6c.4 3.2 2.2 4.4 3.6 6.1A7.6 7.6 0 0 1 18 13.6c0 3.9-2.7 6.8-6 6.8s-6-2.9-6-6.8c0-2.2 1-4 2.3-5.5.2 1.4.9 2.4 1.9 2.9C10 8.9 11.4 5.8 12 2.6z" />
            </svg>
          </span>

          <div className={styles.streakCount}>
            <strong className={styles.streakNum}>
              {today.streak.toLocaleString("fa-IR")}
            </strong>
            <span className={styles.streakUnit}>روز پیوسته</span>
          </div>

          <span
            className={`${styles.streakState} ${
              today.practiced ? styles.streakStateOn : ""
            }`}
          >
            {today.practiced ? "امروز ثبت شد" : "امروز ثبت نشده"}
          </span>
        </div>

        <ol className={styles.week} aria-label="هفت روز اخیر">
          {week.map((day) => (
            <li
              key={day.key}
              className={`${styles.day} ${day.done ? styles.dayDone : ""} ${
                day.today ? styles.dayToday : ""
              }`}
            >
              <span className={styles.dayDot} aria-hidden="true">
                {day.done ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m4 12.5 5 5L20 6.5" />
                  </svg>
                ) : null}
              </span>
              <span className={styles.dayLabel}>{day.label.slice(0, 1)}</span>
            </li>
          ))}
        </ol>

        <div className={styles.streakFoot}>
          <div
            className={styles.streakBar}
            role="img"
            aria-label={`${goalPct} درصد تا ${goal} روز`}
          >
            <span
              className={styles.streakBarFill}
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <span className={styles.streakGoal}>
            {today.streak.toLocaleString("fa-IR")} از{" "}
            {goal.toLocaleString("fa-IR")} روز
          </span>
        </div>
      </section>

      {/* ---------- ۲. آخرین درس ---------- */}
      <section className={styles.lessonCard} aria-labelledby="last-lesson">
        <div className={styles.lessonMedia}>
          {lesson.meta.photo ? (
            <Image
              src={assetPath(lesson.meta.photo)}
              alt=""
              width={640}
              height={853}
              sizes="(max-width: 899px) 100vw, 380px"
              className={styles.lessonImage}
              priority
            />
          ) : null}
          <span className={styles.lessonLevel}>
            <LevelBadge level={lesson.meta.level} label />
          </span>
        </div>

        <div className={styles.lessonBody}>
          <p className={styles.kicker}>
            {lesson.finished
              ? "آخرین درس — تمام‌شده"
              : lesson.started
                ? "آخرین درس — نیمه‌کاره"
                : "اولین درس تو"}
          </p>

          <h1 id="last-lesson" className={styles.lessonTitle}>
            {lesson.meta.title}
          </h1>

          <p className={styles.lessonMeta}>
            {lesson.meta.minutes} دقیقه · مرحلهٔ {Math.min(lesson.stepIndex + 1, lesson.totalSteps - 1)} از{" "}
            {lesson.totalSteps - 1} · {lesson.nextStep}
          </p>

          <div className={styles.lessonProgress} aria-hidden="true">
            <span
              className={styles.lessonProgressFill}
              style={{ width: `${Math.round(lesson.progress * 100)}%` }}
            />
          </div>

          <div className={styles.lessonActions}>
            <Link
              href={`${lessonHref}/lesson`}
              className={`${ui.button} ${styles.lessonCta}`}
            >
              {lesson.finished
                ? "دوباره تمرین کن"
                : lesson.started
                  ? "ادامه بده"
                  : "شروع کن"}
            </Link>
            <Link href={lessonHref} className={styles.lessonLink}>
              پیش‌نمایش
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- ۳. تمرین پیشنهادی امروز ---------- */}
      <section className={styles.suggestion} aria-labelledby="suggestion">
        <div className={styles.suggestionHead}>
          <span className={styles.suggestionLabel}>تمرین پیشنهادی امروز</span>
          <span className={styles.suggestionMinutes}>
            {suggestion.minutes} دقیقه
          </span>
        </div>
        <h2 id="suggestion" className={styles.suggestionTitle}>
          {suggestion.title}
        </h2>
        <p className={styles.suggestionBody}>{suggestion.body}</p>
        <Link href={suggestion.href} className={styles.suggestionCta}>
          {suggestion.cta}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </section>

      {/* ---------- ۴. دسترسی سریع ---------- */}
      <section className={styles.quick} aria-labelledby="quick">
        <h2 id="quick" className={styles.quickTitle}>
          دسترسی سریع
        </h2>

        <div className={styles.quickGrid}>
          <Link href="/App/review" className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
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
                <path d="M20.4 11.6a8.4 8.4 0 1 1-2.5-6.2" />
                <path d="M20.6 4.2v5.2h-5.2" />
                <path d="M9 12.2l2.2 2.2 4-4.4" />
              </svg>
            </span>
            <span className={styles.quickName}>مرور روزانه</span>
            <span className={styles.quickHint}>
              {due.total > 0
                ? `${due.total.toLocaleString("fa-IR")} کار سررسیده`
                : "چیزی برای مرور نیست"}
            </span>
            <Arrow />
          </Link>

          <Link href="/App/practice" className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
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
                <circle cx="12" cy="12" r="8.4" />
                <circle cx="12" cy="12" r="4.4" />
                <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className={styles.quickName}>تمرین موقعیت‌ها</span>
            <span className={styles.quickHint}>
              {scenarioMeta.length} موقعیت برای تمرین
            </span>
            <Arrow />
          </Link>

          <Link href="/App/progress" className={styles.quickCard}>
            <span className={styles.quickIcon} aria-hidden="true">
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
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
              </svg>
            </span>
            <span className={styles.quickName}>مرور لغات</span>
            <span className={styles.quickHint}>
              {wordCount > 0 ? `${wordCount} واژه` : "بعد از اولین درس"}
            </span>
            <Arrow />
          </Link>

          {resume ? (
            <Link
              href={`/App/scenario/${resume.meta.slug}/lesson`}
              className={`${styles.quickCard} ${styles.quickWide}`}
            >
              <span className={styles.quickIcon} aria-hidden="true">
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
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className={styles.quickName}>{resume.meta.title}</span>
              <span className={styles.quickHint}>درس نیمه‌کاره — ادامه بده</span>
              <Arrow />
            </Link>
          ) : null}
        </div>
      </section>
    </div>
  );
}
