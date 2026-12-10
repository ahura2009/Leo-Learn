"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequireProfile } from "./hooks/useRequireProfile";
import { useApp } from "./components/AppProvider";
import { Avatar } from "./components/Avatar";
import { LevelBadge } from "./components/LevelBadge";
import { lastLesson, todayState } from "./lib/dashboard";
import { getScenario } from "./lib/scenarios";
import {
  buildMission,
  fa,
  recommendations,
  todayStats,
  type TaskTone,
} from "./lib/today";
import { assetPath } from "@/lib/asset-path";
import ui from "./components/Ui.module.css";
import styles from "./today.module.css";

/* صفحهٔ «امروز» — یک پرسش دارد: امروز چه کاری برای یادگیری‌ام مانده؟
   ۱) مأموریت امروز  ۲) پیشنهادهای لئو  ۳) ادامهٔ درس  ۴) آمار.
   هیچ عدد و وضعیتی در صفحه نیست که از data نیامده باشد. */

const dateFormat = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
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
  );
}

function TaskMark({ tone }: { tone: TaskTone }) {
  if (tone === "done") {
    return (
      <span className={`${styles.mark} ${styles.markDone}`} aria-hidden="true">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4 12.5 5 5L20 6.5" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`${styles.mark} ${tone === "active" ? styles.markActive : ""}`}
      aria-hidden="true"
    />
  );
}

function MissionRing({ done, total }: { done: number; total: number }) {
  const size = 50;
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  const ratio = total === 0 ? 0 : done / total;
  const center = size / 2;

  return (
    <div className={styles.ring}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        <circle
          className={styles.ringTrack}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className={styles.ringFill}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - ratio)}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>
      {/* کسر عددی در متن راست‌به‌چپ جابه‌جا می‌شود؛ جهت را صریح می‌دهیم. */}
      <span className={styles.ringText} dir="ltr">
        {fa(done)}
        <span className={styles.ringOf}>/{fa(total)}</span>
      </span>
    </div>
  );
}

export default function TodayPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const now = new Date();
  const lesson = lastLesson(progress);
  const today = todayState(progress, lesson, profile.name, now);
  const mission = buildMission(progress, lesson, now);
  const recs = recommendations(progress, lesson);
  const stats = todayStats(progress, today.streak, now);
  /* هدف درس به انگلیسی، از خود محتوای سناریو — نه متن دستی در کامپوننت. */
  const goal = getScenario(lesson.meta.slug)?.goal ?? null;

  const rows = [
    { label: "زنجیره", value: stats.streak, unit: "روز" },
    { label: "واژه در دفترت", value: stats.words, unit: "واژه" },
    { label: "درس تمام‌شده", value: stats.lessons, unit: "درس" },
    { label: "این هفته", value: stats.week, unit: "روز" },
  ];

  return (
    <div className={styles.page}>
      {/* ---------- سرصفحه ---------- */}
      <header className={styles.head}>
        <div className={styles.headText}>
          <h1 className={styles.title}>سلام، {profile.name}</h1>
          <p className={styles.lead}>{today.leoLine}</p>
        </div>
        <p className={styles.date}>{dateFormat.format(now)}</p>
      </header>

      <div className={styles.grid}>
        {/* ---------- ۱. مأموریت امروز ---------- */}
        <section className={styles.mission} aria-labelledby="mission-title">
          <div className={styles.missionHead}>
            <div>
              <h2 id="mission-title" className={styles.cardTitle}>
                مأموریت امروز
              </h2>
              <p className={styles.cardSub}>
                {mission.complete
                  ? "امروز تمام شد — فردا ادامه بده"
                  : `${fa(mission.total - mission.done)} کار مانده`}
              </p>
            </div>
            <MissionRing done={mission.done} total={mission.total} />
          </div>

          <ol className={styles.tasks}>
            {mission.tasks.map((task) => (
              <li key={task.id} className={styles.taskItem}>
                <Link
                  href={task.href}
                  className={styles.task}
                  data-tone={task.tone}
                >
                  <TaskMark tone={task.tone} />
                  <span className={styles.taskText}>
                    <span className={styles.taskLabel}>{task.label}</span>
                    <span className={styles.taskDetail}>{task.detail}</span>
                  </span>
                  <span className={styles.taskGo}>
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- ۲. پیشنهادهای لئو ---------- */}
        <section className={styles.leo} aria-labelledby="leo-title">
          <div className={styles.leoHead}>
            <Avatar id="leo" name="لئو" size={34} />
            <div>
              <h2 id="leo-title" className={styles.cardTitle}>
                لئو پیشنهاد می‌دهد
              </h2>
              <p className={styles.cardSub}>برای بعد از مأموریت امروز</p>
            </div>
          </div>

          <ul className={styles.recs}>
            {recs.map((rec) => (
              <li key={rec.id} className={styles.recItem}>
                <Link href={rec.href} className={styles.rec}>
                  <span className={styles.recTitle}>{rec.title}</span>
                  <span className={styles.recDetail}>{rec.detail}</span>
                  <span className={styles.recAction}>
                    {rec.action}
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- ۳. ادامهٔ درس ---------- */}
        <section className={styles.lessonCard} aria-labelledby="last-lesson">
          <div className={styles.lessonMedia}>
            {lesson.meta.photo ? (
              <Image
                src={assetPath(lesson.meta.photo)}
                alt=""
                width={1200}
                height={750}
                sizes="(max-width: 1199px) 46vw, 320px"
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
                  : "شروع از اینجا"}
            </p>

            <h2 id="last-lesson" className={styles.lessonTitle}>
              {lesson.meta.title}
            </h2>

            {goal ? (
              <p className={styles.lessonGoal} dir="ltr">
                {goal}
              </p>
            ) : null}

            <p className={styles.lessonMeta}>
              {lesson.finished
                ? `${fa(lesson.meta.minutes)} دقیقه · تمام‌شده`
                : lesson.started
                  ? `مرحلهٔ ${fa(lesson.stepIndex + 1)} از ${fa(lesson.totalSteps)} · ${lesson.nextStep}`
                  : `${fa(lesson.meta.minutes)} دقیقه · سطح ${lesson.meta.level}`}
            </p>

            <div className={styles.lessonProgress} aria-hidden="true">
              <span
                className={styles.lessonProgressFill}
                style={{ width: `${Math.round(lesson.progress * 100)}%` }}
              />
            </div>

            <div className={styles.lessonActions}>
              <Link
                href={`/App/scenario/${lesson.meta.slug}/lesson`}
                className={`${ui.button} ${styles.lessonCta}`}
              >
                {lesson.finished
                  ? "دوباره تمرین کن"
                  : lesson.started
                    ? "ادامه بده"
                    : "شروع کن"}
              </Link>
              <Link href="/App/practice" className={styles.lessonAlt}>
                سناریوهای دیگر
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- ۴. آمار ---------- */}
        <section className={styles.stats} aria-label="آمار من">
          <dl className={styles.statList}>
            {rows.map((row) => (
              <div key={row.label} className={styles.statRow}>
                <dt className={styles.statLabel}>{row.label}</dt>
                <dd className={styles.statValue}>
                  {fa(row.value)}
                  <span className={styles.statUnit}>{row.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
