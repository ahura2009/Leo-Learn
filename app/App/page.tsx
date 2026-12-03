"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequireProfile } from "./hooks/useRequireProfile";
import { useApp } from "./components/AppProvider";
import { LevelBadge } from "./components/LevelBadge";
import { NavIcon } from "./components/AppNav";
import { grammarTopics, type GrammarTopic } from "./lib/grammar";
import { readyLessonSlugs } from "./lib/grammar-lessons";
import { dueWords } from "./lib/tools";
import { lastLesson, todayState } from "./lib/dashboard";
import { scenarioMeta } from "./lib/scenarios";
import { dueReviewCount } from "./lib/review";
import { todayKey } from "./lib/storage";
import { assetPath } from "@/lib/asset-path";
import ui from "./components/Ui.module.css";
import styles from "./today.module.css";
import invite from "./grammarInvite.module.css";

/* اولویت صفحه: ۱) زنجیرهٔ تمرین ۲) آخرین درس ۳) نوار تمرین.
   هاب بخش‌ها حذف شد؛ ناوبری با منوی کنار است. */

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

/* واژه‌هایی که تلفظشان برای فارسی‌زبان‌ها سخت است؛ کارت تلفظ هر روز
   یکی از این‌ها را می‌پرسد تا تمرین یک کلمهٔ واقعی باشد، نه یک جملهٔ کلی. */
const TRICKY_WORDS: { word: string; fa: string }[] = [
  { word: "comfortable", fa: "راحت" },
  { word: "vegetable", fa: "سبزی" },
  { word: "receipt", fa: "رسید" },
  { word: "clothes", fa: "لباس" },
  { word: "island", fa: "جزیره" },
  { word: "schedule", fa: "برنامه" },
  { word: "journey", fa: "سفر" },
  { word: "temperature", fa: "دما" },
  { word: "through", fa: "از میان" },
  { word: "queue", fa: "صف" },
];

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

export default function TodayPage() {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const lesson = lastLesson(progress);
  const today = todayState(progress, lesson, profile.name);
  const wordCount = Object.keys(progress.words).length;
  const due = dueReviewCount(progress);
  const lessonHref = `/App/scenario/${lesson.meta.slug}`;

  /* ---------- پیشنهادهای امروز ----------
     برای هر امکان یادگیری یک کارت: مرور، سناریو، گرامر، فلش‌کارت و
     تلفظ. هر کارت از دادهٔ واقعی خودِ کاربر ساخته می‌شود تا امروز
     چیزی برای شروع داشته باشد. */

  const dueCards = dueWords(progress.words).length;

  const nextScenario =
    scenarioMeta.find(
      (meta) => meta.available && !progress.scenarios[meta.slug]?.completedAt,
    ) ?? scenarioMeta.find((meta) => meta.slug === "cafe-order");

  /* گرامر نزدیک به سطح آخرین درس؛ اگر هم‌سطحی نبود، اولین درس آماده. */
  const readyGrammar = readyLessonSlugs()
    .map((slug) => grammarTopics.find((topic) => topic.slug === slug))
    .filter((topic): topic is GrammarTopic => Boolean(topic));

  const grammarPick =
    readyGrammar.find((topic) => topic.level === lesson.meta.level) ??
    readyGrammar[0];

  /* واژهٔ سختِ امروز برای کارت تلفظ — از کلیدِ همین روز ساخته می‌شود،
     پس هر روز یکی است و با هر رندر عوض نمی‌شود. */
  const dayIndex = Number(todayKey().replace(/-/g, ""));
  const tricky = TRICKY_WORDS[dayIndex % TRICKY_WORDS.length];

  const offers: {
    href: string;
    kicker: string;
    icon: string;
    title: string;
    meta: string;
    cta: string;
  }[] = [];

  offers.push(
    due.total > 0
      ? {
          href: "/App/review",
          kicker: "تمرین",
          icon: "repeat",
          title: `${due.total.toLocaleString("fa-IR")} کار امروز منتظرته — در ${Math.max(
            2,
            Math.round(due.total / 2),
          ).toLocaleString("fa-IR")} دقیقه تمام`,
          meta: `${due.words.toLocaleString("fa-IR")} واژه · ${due.sentences.toLocaleString("fa-IR")} جمله`,
          cta: "شروع مرور",
        }
      : {
          href: "/App/review",
          kicker: "تمرین",
          icon: "repeat",
          title: "مرور امروز انجام شده؛ یک بار دیگر امتحان کن",
          meta: "واژه‌ها و جمله‌های سررسیده",
          cta: "باز کردن مرور",
        },
  );

  /* سناریو کارت جدا ندارد؛ باکس طلایی بالای همین فهرست خودش یک CTA است. */

  if (grammarPick) {
    offers.push({
      href: `/App/grammar/${grammarPick.slug}`,
      kicker: "گرامر",
      icon: "grammar",
      title: `گرامر درس آخر: ${grammarPick.fa}`,
      meta: `${grammarPick.name} · ${grammarPick.cards.toLocaleString("fa-IR")} کارت`,
      cta: "مرور گرامر",
    });
  }

  offers.push({
    href: "/App/tools/cards",
    kicker: "فلش‌کارت",
    icon: "cards",
    title:
      dueCards > 0
        ? `${dueCards.toLocaleString("fa-IR")} واژهٔ امروزت منتظر مرورند`
        : wordCount > 0
          ? `دفترت ${wordCount.toLocaleString("fa-IR")} واژه دارد — یک دور مرورشان کن`
          : "۲۰ واژهٔ درس کافه را به دفترت اضافه کن",
    meta:
      dueCards > 0
        ? "۲ دقیقه · کارت به کارت"
        : wordCount > 0
          ? "مرور آزاد · کارت به کارت"
          : "بستهٔ آماده · ۲۰ واژه",
    cta: dueCards > 0 ? "مرور واژه‌ها" : "شروع",
  });

  offers.push({
    href: `/App/tools/pronounce?word=${encodeURIComponent(tricky.word)}`,
    kicker: "تلفظ",
    icon: "speaker",
    title: `تلفظ درست «${tricky.word}» را می‌دونی؟`,
    meta: `${tricky.fa} · سه سرعت · واژه‌به‌واژه`,
    cta: "شنیدن و تکرار",
  });

  const week = lastWeek(progress.days);
  const goal = nextMilestone(today.streak);
  const goalPct = Math.min(Math.round((today.streak / goal) * 100), 100);

  return (
    <div className={styles.dashboard} data-dashboard-invite>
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

      {/* ---------- دعوت به تمرین گرامر ---------- */}
      <section
        className={invite.card}
        style={{ gridArea: "invite" }}
        aria-labelledby="grammar-invite"
      >
        <span className={invite.glow} aria-hidden="true" />

        <span className={invite.icon} aria-hidden="true">
          <NavIcon name="grammar" size={20} />
        </span>

        <div>
          <p className={invite.kicker}>گرامر</p>
          <h2 id="grammar-invite" className={invite.title}>
            قواعد را در موقعیت تمرین کن
          </h2>
          <p className={invite.text}>
            یک موضوع انتخاب کن و همان جمله‌ها را زنده در گفت‌وگو به کار ببر.
          </p>
        </div>

        <Link href="/App/grammar" className={invite.cta}>
          شروع تمرین گرامر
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
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
        </Link>
      </section>

      {/* ---------- ۳. باکس طلایی تمرین سناریو ---------- */}
      {/* تنها CTA برندِ صفحه: یک قاب طلایی، یک جمله، یک دکمه. */}
      <section className={styles.scenarioBox} aria-labelledby="scenario-cta">
        <div className={styles.scenarioText}>
          <span className={styles.scenarioKicker}>
            <NavIcon name="pin" size={14} />
            تمرین سناریو
          </span>
          <h2 id="scenario-cta" className={styles.scenarioTitle}>
            در موقعیت واقعی، انگلیسی حرف بزن
          </h2>
          <p className={styles.scenarioMeta}>
            {nextScenario
              ? `بعدی: «${nextScenario.title}» · سطح ${nextScenario.level} · ${nextScenario.minutes.toLocaleString("fa-IR")} دقیقه`
              : `${scenarioMeta.length.toLocaleString("fa-IR")} موقعیت برای تمرین`}
          </p>
        </div>

        <Link href="/App/practice" className={styles.scenarioButton}>
          شروع تمرین سناریو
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
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </section>

      {/* ---------- ۴. پیشنهادهای امروز ---------- */}
      <section className={styles.offers} aria-labelledby="offers">
        <div className={styles.offersHead}>
          <h2 id="offers" className={styles.offersTitle}>
            امروز چه یاد بگیری؟
          </h2>
          <span className={styles.offersCount}>
            {offers.length.toLocaleString("fa-IR")} پیشنهاد
          </span>
        </div>

        <ul className={styles.offerList}>
          {offers.map((offer) => (
            <li key={offer.href} className={styles.offerItem}>
              <Link href={offer.href} className={styles.offer}>
                <span className={styles.offerTop}>
                  <span className={styles.offerIcon} aria-hidden="true">
                    <NavIcon name={offer.icon} size={17} />
                  </span>
                  <span className={styles.offerKicker}>{offer.kicker}</span>
                  <span className={styles.offerArrow} aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </span>
                </span>

                <span className={styles.offerTitle}>{offer.title}</span>
                <span className={styles.offerMeta}>{offer.meta}</span>
                <span className={styles.offerCta}>{offer.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
