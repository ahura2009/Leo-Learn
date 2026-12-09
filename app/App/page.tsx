"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequireProfile } from "./hooks/useRequireProfile";
import { useApp } from "./components/AppProvider";
import { LevelBadge } from "./components/LevelBadge";
import { lastLesson, todayState, weekStrip } from "./lib/dashboard";
import { assetPath } from "@/lib/asset-path";
import ui from "./components/Ui.module.css";
import styles from "./today.module.css";

/* اولویت صفحه: ۱) زنجیرهٔ تمرین ۲) آخرین درس.
   هاب بخش‌ها حذف شد؛ ناوبری با منوی کنار است. */

const MILESTONES = [7, 14, 30, 60, 100, 180, 365];

function nextMilestone(streak: number): number {
  return (
    MILESTONES.find((step) => step > streak) ??
    Math.ceil((streak + 1) / 365) * 365
  );
}

export default function TodayPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const lesson = lastLesson(progress);
  const today = todayState(progress, lesson, profile.name);
  const week = weekStrip(progress);
  const lessonHref = `/App/scenario/${lesson.meta.slug}`;

  const goal = nextMilestone(today.streak);
  const goalPct = Math.min(Math.round((today.streak / goal) * 100), 100);

  return (
    <div className={styles.dashboard}>
      {/* ---------- ۱. زنجیرهٔ تمرین ---------- */}
      <section className={styles.streak} aria-label="زنجیرهٔ تمرین">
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
      </section>

      {/* ---------- ۲. آخرین درس ---------- */}
      <section className={styles.lessonCard} aria-labelledby="last-lesson">
        <div className={styles.lessonMedia}>
          {lesson.meta.photo ? (
            <Image
              src={assetPath(lesson.meta.photo)}
              alt=""
              width={1200}
              height={750}
              sizes="(max-width: 1199px) 92vw, 400px"
              className={styles.lessonImage}
              priority
            />
          ) : null}
          <span className={styles.lessonLevel}>
            <LevelBadge level={lesson.meta.level} label />
          </span>
        </div>

        <div className={styles.lessonBody}>
          {lesson.finished || lesson.started ? (
            <p className={styles.kicker}>
              {lesson.finished ? "آخرین درس — تمام‌شده" : "آخرین درس — نیمه‌کاره"}
            </p>
          ) : null}

          <h1 id="last-lesson" className={styles.lessonTitle}>
            {lesson.meta.title}
          </h1>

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
          </div>
        </div>
      </section>
    </div>
  );
}
