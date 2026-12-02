"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { NavIcon } from "../components/AppNav";
import { SpeakButton } from "../components/SpeakButton";
import { useApp } from "../components/AppProvider";
import ui from "../components/Ui.module.css";
import { useRequireProfile } from "../hooks/useRequireProfile";
import { lastLesson } from "../lib/dashboard";
import { grammarTopics, type GrammarTopic } from "../lib/grammar";
import { readyLessonSlugs } from "../lib/grammar-lessons";
import {
  gradeTyped,
  reviewSession,
  type ReviewTask,
  type TypedVerdict,
} from "../lib/review";
import { getScenario, getScenarioMeta, scenarioMeta } from "../lib/scenarios";
import { REVIEW_LIMIT } from "../lib/srs";
import { dueWords, glossary, STARTER_PACK } from "../lib/tools";
import { currentStreak, todayKey } from "../lib/storage";
import styles from "./review.module.css";

/* جلسهٔ مرور روزانه — صف از واژه‌های سررسیده و مرحله‌هایی که در درس
   خراب شده ساخته می‌شود. تمرین هر مورد «تولید» است: کاربر انگلیسی را
   خودش می‌نویسد. جواب درست، کار را از صف جلو می‌برد؛ جواب نادرست،
   کار را عقب‌تر زمان‌بندی می‌کند. هیچ‌جا کلمهٔ «غلط» نمی‌آید. */

type Phase = "intro" | "session" | "done";

const LOADING = <div className={ui.empty}>در حال آماده‌سازی…</div>;

/* همان پله‌های زنجیرهٔ کارت «امروز»؛ حلقهٔ سرصفحه تا پلهٔ بعد پر می‌شود. */
const MILESTONES = [7, 14, 30, 60, 100, 180, 365];

function nextMilestone(streak: number): number {
  return (
    MILESTONES.find((step) => step > streak) ??
    Math.ceil((streak + 1) / 365) * 365
  );
}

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

/* هفت روز اخیر، قدیمی‌تر در راست (شروع خواندن در RTL) و امروز در چپ. */
function lastWeek(progressDays: string[]) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  }).map((date, i) => {
    const key = todayKey(date);
    return {
      key,
      label: WEEKDAY_FA[date.getDay()],
      done: progressDays.includes(key),
      today: i === 6,
    };
  });
}


function fa(value: number): string {
  return value.toLocaleString("fa-IR");
}

type GlyphName = "check" | "again" | "flame" | "clock" | "arrow";

function Glyph({ name, size = 14 }: { name: GlyphName; size?: number }) {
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
  if (name === "again") {
    return (
      <svg {...common}>
        <path d="M20.4 11.6a8.4 8.4 0 1 1-2.5-6.2" />
        <path d="M20.6 4.2v5.2h-5.2" />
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
  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.4" />
        <path d="M12 7.4V12l3.1 1.9" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export default function ReviewPage() {
  const { ready, profile } = useRequireProfile();
  const {
    progress,
    reviewWord,
    reviewSentence,
    addWords,
    finishReview,
  } = useApp();

  const [phase, setPhase] = useState<Phase>("intro");
  const [queue, setQueue] = useState<ReviewTask[]>([]);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [verdict, setVerdict] = useState<TypedVerdict | null>(null);
  const [score, setScore] = useState({ right: 0, again: 0 });

  if (!ready || !profile) return LOADING;

  const task = queue[index];
  const streak = currentStreak(progress);
  const goalDays = nextMilestone(streak);
  const streakPct = Math.min(Math.round((streak / goalDays) * 100), 100);
  const practiced = progress.days.includes(todayKey());

  const settle = (target: ReviewTask, remembered: boolean) => {
    if (target.kind === "word") {
      reviewWord(target.en, remembered);
    } else {
      reviewSentence(target.slug, target.key, remembered);
    }
  };

  const begin = (tasks?: ReviewTask[]) => {
    const next =
      tasks ??
      reviewSession(
        progress,
        new Date(),
        (slug, stepIndex) => getScenario(slug)?.steps[stepIndex] ?? null,
      );

    setQueue(next);
    setIndex(0);
    setInput("");
    setVerdict(null);
    setScore({ right: 0, again: 0 });
    setPhase(next.length > 0 ? "session" : "intro");
  };

  const addStarterPack = () => {
    addWords(STARTER_PACK.map(({ en, fa }) => ({ en, fa })));
    begin(
      STARTER_PACK.slice(0, REVIEW_LIMIT).map((word) => ({
        kind: "word",
        id: `word:${word.en}`,
        en: word.en,
        fa: word.fa,
      })),
    );
  };

  /* وقتی چیزی سررسید نیست، دفتر واژه خودش یک جلسهٔ آزاد می‌سازد؛
     مرور آزاد زمان‌بندی SRS را جلو می‌برد، پس فقط با خواست کاربر. */
  const freeReview = () => {
    begin(
      Object.entries(progress.words)
        .slice(0, REVIEW_LIMIT)
        .map(([en, entry]) => ({
          kind: "word" as const,
          id: `word:${en}`,
          en,
          fa: entry.fa,
        })),
    );
  };

  const submit = () => {
    if (!task || verdict) return;

    const expected = task.kind === "word" ? task.en : task.answer;
    const next = gradeTyped(input, expected);
    setVerdict(next);

    if (next === "right") {
      settle(task, true);
      setScore((current) => ({ ...current, right: current.right + 1 }));
    }
  };

  const retry = () => {
    setInput("");
    setVerdict(null);
  };

  const advance = () => {
    if (!task) return;

    if (verdict !== "right") {
      settle(task, false);
      setScore((current) => ({ ...current, again: current.again + 1 }));
    }

    if (index + 1 >= queue.length) {
      finishReview();
      setPhase("done");
      return;
    }

    setIndex(index + 1);
    setInput("");
    setVerdict(null);
  };

  /* ---------- معرفی ---------- */
  if (phase === "intro") {
    /* همان صفی که begin() می‌سازد؛ فقط برای نمایش ترکیب جلسه. */
    const planned = reviewSession(
      progress,
      new Date(),
      (slug, stepIndex) => getScenario(slug)?.steps[stepIndex] ?? null,
    );
    const plannedWords = planned.filter((item) => item.kind === "word").length;
    const plannedSentences = planned.length - plannedWords;
    const sessionMinutes =
      planned.length > 0 ? Math.max(2, Math.round(planned.length / 2)) : 0;
    const notebook = Object.keys(progress.words).length;

    /* پیشنهاد گرامر هم‌سطح درس آخر؛ اگر نبود، اولین درس آماده. */
    const lesson = lastLesson(progress);
    const readyGrammar = readyLessonSlugs()
      .map((slug) => grammarTopics.find((topic) => topic.slug === slug))
      .filter((topic): topic is GrammarTopic => Boolean(topic));
    const grammarPick =
      readyGrammar.find((topic) => topic.level === lesson.meta.level) ??
      readyGrammar[0];

    const nextScenario =
      scenarioMeta.find(
        (meta) => meta.available && !progress.scenarios[meta.slug]?.completedAt,
      ) ?? scenarioMeta.find((meta) => meta.available);

    /* واژهٔ تلفظ از دفتر خودِ کاربر می‌آید تا تمرین واقعی باشد. */
    const dueWordList = dueWords(progress.words);
    const dueWordCount = dueWordList.length;
    const speakWord =
      dueWordList[0] ?? Object.keys(progress.words)[0] ?? "comfortable";

    const week = lastWeek(progress.days);

    /* هر ابزار یک کارت با CTA مشخص؛ مقصدها همان ابزارهای واقعی اپ‌اند. */
    const toolCards = [
      {
        href: "/App/tools/cards",
        icon: "cards",
        name: "فلش‌کارت",
        hint:
          dueWordCount > 0
            ? `${fa(dueWordCount)} واژهٔ امروز آمادهٔ مرور است.`
            : notebook > 0
              ? `${fa(notebook)} واژه در دفترت داری؛ یک دور مرورشان کن.`
              : "با ۲۰ واژهٔ پرکاربرد شروع کن.",
        cta: dueWordCount > 0 ? "مرور واژه‌ها" : "باز کردن فلش‌کارت‌ها",
      },
      {
        href: `/App/tools/pronounce?word=${encodeURIComponent(speakWord)}`,
        icon: "speaker",
        name: "تلفظ",
        hint: `«${speakWord}» را در سه سرعت بشنو و واژه‌به‌واژه تکرار کن.`,
        cta: "شنیدن و تکرار",
      },
      {
        href: "/App/tools/dictionary",
        icon: "dictionary",
        name: "دیکشنری",
        hint: `${fa(glossary.length)} واژهٔ آماده و دفتر خودت، در یک جست‌وجو.`,
        cta: "جست‌وجوی واژه",
      },
      {
        href: "/App/tools/text",
        icon: "text",
        name: "بررسی متن",
        hint: "متن انگلیسی‌ات را بچسبان؛ سطح و خوانایی‌اش را ببین.",
        cta: "بررسی متن من",
      },
    ];

    return (
      <div className={`${styles.page} ${styles.introPage}`}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            تمرین امروز · {WEEKDAY_FA[new Date().getDay()]}
          </span>
          <h1 className={styles.title}>امروز چه چیزی را تمرین کنیم؟</h1>
          <p className={styles.lead}>
            صف مرور، یک قدم گرامر و یک سناریوی تازه — همه از همین صفحه
            شروع می‌شوند.
          </p>
        </header>

        {/* ---------- کارت امروز: یک پیام روشن و یک دکمهٔ اصلی ---------- */}
        <section className={styles.today} aria-labelledby="review-today">
          <div className={styles.todayMain}>
            <p className={styles.todayKicker}>جلسهٔ امروز</p>

            <h2 id="review-today" className={styles.todayTitle}>
              {planned.length > 0 ? (
                <>
                  <span className={styles.todayNum}>
                    {fa(planned.length)}
                  </span>
                  کار منتظرته
                </>
              ) : (
                "برای امروز چیزی سررسید نیست"
              )}
            </h2>

            <p className={styles.todayLead}>
              {planned.length > 0
                ? "واژه‌ها و جمله‌هایی که وقت برگشتنشان رسیده — نه بیشتر، نه کمتر."
                : notebook > 0
                  ? `دفترت ${fa(notebook)} واژه دارد و هیچ‌کدام امروز سررسید نیست.`
                  : "دفتر واژه‌ات هنوز خالی است؛ با ۲۰ واژهٔ پرکاربرد شروع کن."}
            </p>

            {planned.length > 0 ? (
              <ul className={styles.mix}>
                <li className={styles.mixItem}>
                  <span
                    className={styles.mixDot}
                    data-kind="word"
                    aria-hidden="true"
                  />
                  {fa(plannedWords)} واژه
                </li>
                <li className={styles.mixItem}>
                  <span
                    className={styles.mixDot}
                    data-kind="sentence"
                    aria-hidden="true"
                  />
                  {fa(plannedSentences)} جمله
                </li>
                <li className={styles.mixItem}>
                  <Glyph name="clock" size={13} />
                  حدود {fa(sessionMinutes)} دقیقه
                </li>
              </ul>
            ) : null}

            <div className={styles.todayActions}>
              {planned.length > 0 ? (
                <button
                  type="button"
                  className={`${ui.button} ${styles.todayCta}`}
                  onClick={() => begin()}
                >
                  شروع مرور
                  <Glyph name="arrow" size={18} />
                </button>
              ) : notebook > 0 ? (
                <button
                  type="button"
                  className={`${ui.button} ${styles.todayCta}`}
                  onClick={freeReview}
                >
                  مرور آزاد واژه‌ها
                  <Glyph name="arrow" size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  className={`${ui.button} ${styles.todayCta}`}
                  onClick={addStarterPack}
                >
                  {fa(STARTER_PACK.length)} واژهٔ پرکاربرد را اضافه کن
                  <Glyph name="arrow" size={18} />
                </button>
              )}

              <Link
                href={
                  notebook > 0
                    ? "/App/progress"
                    : "/App/scenario/cafe-order/lesson"
                }
                className={styles.todayLink}
              >
                {notebook > 0 ? "دیدن دفتر واژه‌ها" : "رفتن به درس کافه"}
                <Glyph name="arrow" size={14} />
              </Link>
            </div>
          </div>

          <div className={styles.todaySide}>
            <div className={styles.sideTop}>
              <span className={styles.flame} aria-hidden="true">
                <Glyph name="flame" size={19} />
              </span>
              <div className={styles.sideStreak}>
                <strong className={styles.sideNum}>{fa(streak)}</strong>
                <span className={styles.sideUnit}>روز پیوسته</span>
              </div>
              <span
                className={`${styles.state} ${
                  practiced ? styles.stateOn : ""
                }`}
              >
                {practiced ? "امروز ثبت شد" : "امروز ثبت نشده"}
              </span>
            </div>

            <ol className={styles.week} aria-label="هفت روز اخیر">
              {week.map((day) => (
                <li
                  key={day.key}
                  className={`${styles.day} ${
                    day.done ? styles.dayDone : ""
                  } ${day.today ? styles.dayToday : ""}`}
                >
                  <span className={styles.dayDot} aria-hidden="true">
                    {day.done ? <Glyph name="check" size={12} /> : null}
                  </span>
                  <span className={styles.dayLabel}>
                    {day.label.slice(0, 1)}
                  </span>
                </li>
              ))}
            </ol>

            <div className={styles.goalRow}>
              <div
                className={styles.goalBar}
                role="img"
                aria-label={`${fa(streakPct)} درصد تا ${fa(goalDays)} روز`}
              >
                <span
                  className={styles.goalFill}
                  style={{ width: `${streakPct}%` }}
                />
              </div>
              <span className={styles.goalText}>
                {fa(streak)} از {fa(goalDays)} روز
              </span>
            </div>

            <Link href="/App/progress" className={styles.sideCta}>
              مسیر پیشرفت
              <Glyph name="arrow" size={14} />
            </Link>
          </div>
        </section>

        {/* ---------- قدم بعدی: دو مسیر هم‌سطح کاربر ---------- */}
        <section className={styles.section} aria-labelledby="review-next">
          <header className={styles.sectionHead}>
            <h2 id="review-next" className={styles.sectionTitle}>
              قدم بعدی
            </h2>
            <p className={styles.sectionLead}>
              بر اساس درس آخر و سطح خودت انتخاب شده‌اند.
            </p>
          </header>

          <div className={styles.nextGrid}>
            {grammarPick ? (
              <Link
                href={`/App/grammar/${grammarPick.slug}`}
                className={`${styles.feature} ${styles.featureGold}`}
              >
                <span className={styles.featureTop}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <NavIcon name="grammar" size={18} />
                  </span>
                  <span className={styles.featureKicker}>گرامر پیشنهادی</span>
                  <span className={styles.featureLevel}>
                    سطح {grammarPick.level}
                  </span>
                </span>

                <h3 className={styles.featureTitle}>{grammarPick.fa}</h3>
                <p className={styles.featureMeta}>
                  {grammarPick.name} · {fa(grammarPick.cards)} کارت مرور
                </p>
                <p className={styles.featureHint}>{grammarPick.summary}</p>

                <span className={styles.featureCta}>
                  مرور گرامر
                  <Glyph name="arrow" size={14} />
                </span>
              </Link>
            ) : null}

            {nextScenario ? (
              <Link
                href={`/App/scenario/${nextScenario.slug}`}
                className={`${styles.feature} ${styles.featureBlue}`}
              >
                <span className={styles.featureTop}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <NavIcon name="pin" size={18} />
                  </span>
                  <span className={styles.featureKicker}>سناریوی بعدی</span>
                  <span className={styles.featureLevel}>
                    سطح {nextScenario.level}
                  </span>
                </span>

                <h3 className={styles.featureTitle}>
                  «{nextScenario.title}»
                </h3>
                <p className={styles.featureMeta}>
                  {fa(nextScenario.minutes)} دقیقه · گفت‌وگوی تعاملی
                </p>
                <p className={styles.featureHint}>{nextScenario.summary}</p>

                <span className={styles.featureCta}>
                  شروع سناریو
                  <Glyph name="arrow" size={14} />
                </span>
              </Link>
            ) : null}
          </div>
        </section>

        {/* ---------- ابزارهای یادگیری: هر کارت یک CTA ---------- */}
        <section className={styles.section} aria-labelledby="review-tools">
          <header className={styles.sectionHead}>
            <h2 id="review-tools" className={styles.sectionTitle}>
              ابزارهای یادگیری
            </h2>
            <p className={styles.sectionLead}>
              هر ابزار یک تمرین کوتاه است؛ یکی را باز کن و همان‌جا شروع کن.
            </p>
          </header>

          <ul className={styles.toolGrid}>
            {toolCards.map((tool) => (
              <li key={tool.href} className={styles.toolItem}>
                <Link href={tool.href} className={styles.toolCard}>
                  <span className={styles.toolIcon} aria-hidden="true">
                    <NavIcon name={tool.icon} size={19} />
                  </span>
                  <h3 className={styles.toolName}>{tool.name}</h3>
                  <p className={styles.toolHint}>{tool.hint}</p>
                  <span className={styles.toolCta}>
                    {tool.cta}
                    <Glyph name="arrow" size={13} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  /* ---------- جلسه ---------- */
  if (phase === "session" && task) {
    const isWord = task.kind === "word";
    const meta = isWord ? null : getScenarioMeta(task.slug);
    const remaining = queue.length - index - 1;
    const progressPct = Math.round((index / queue.length) * 100);

    return (
      <div className={`${styles.page} ${styles.narrow}`}>
        <div className={styles.sessionTop}>
          <button
            type="button"
            className={styles.exit}
            onClick={() => setPhase("intro")}
          >
            بستن
          </button>
          <span className={styles.counter}>
            {fa(Math.min(index + 1, queue.length))} از {fa(queue.length)}
          </span>
        </div>

        <div
          className={styles.progress}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
          aria-label="پیشرفت جلسه"
        >
          <span
            className={styles.progressFill}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className={styles.liveScore} role="status" aria-live="polite">
          <span className={`${styles.pill} ${styles.pillRight}`}>
            <Glyph name="check" size={13} />
            درست
            <strong>{fa(score.right)}</strong>
          </span>
          <span className={`${styles.pill} ${styles.pillAgain}`}>
            <Glyph name="again" size={13} />
            دوباره
            <strong>{fa(score.again)}</strong>
          </span>
        </div>

        <section className={styles.card}>
          <span className={styles.kind}>
            {isWord ? "واژه" : (meta?.title ?? "جمله")}
          </span>

          {isWord ? (
            <>
              <p className={styles.promptWord} dir="rtl">
                {task.fa || "معنی ثبت نشده"}
              </p>
              <p className={styles.promptNote}>انگلیسی‌اش را بنویس</p>
            </>
          ) : (
            <>
              {task.peer ? (
                <p className={styles.peer} dir="ltr">
                  {task.peer}
                </p>
              ) : null}
              <p className={styles.promptSentence}>{task.promptFa}</p>
              {task.hintFa ? (
                <p className={styles.promptNote}>{task.hintFa}</p>
              ) : null}
            </>
          )}

          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              if (verdict) advance();
              else submit();
            }}
          >
            <input
              className={styles.input}
              dir="ltr"
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={verdict !== null}
              placeholder={
                isWord ? "the English word" : "write your sentence in English"
              }
              aria-label={isWord ? "معادل انگلیسی" : "جملهٔ انگلیسی"}
            />

            {verdict ? (
              <div
                className={`${styles.feedback} ${
                  verdict === "right"
                    ? styles.feedbackRight
                    : verdict === "close"
                      ? styles.feedbackClose
                      : styles.feedbackWrong
                }`}
                role="status"
              >
                <p className={styles.feedbackTitle}>
                  {verdict === "right"
                    ? "درست بود."
                    : verdict === "close"
                      ? "نزدیک بود."
                      : "این یکی جا افتاد."}
                </p>

                {verdict === "right" ? (
                  <p className={styles.feedbackState}>
                    ثبت شد؛ از صف امروز خارج شد.
                  </p>
                ) : null}

                {verdict !== "right" ? (
                  <div className={styles.answerRow}>
                    <span className={styles.answer} dir="ltr">
                      {task.kind === "sentence" ? task.answer : task.en}
                    </span>
                    <SpeakButton
                      text={task.kind === "sentence" ? task.answer : task.en}
                      compact
                    />
                  </div>
                ) : isWord ? (
                  <div className={styles.answerRow}>
                    <span className={styles.answer} dir="ltr">
                      {task.en}
                    </span>
                    <SpeakButton text={task.en} compact />
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className={styles.actions}>
              {verdict ? (
                <>
                  {verdict !== "right" ? (
                    <button
                      type="button"
                      className={ui.ghost}
                      onClick={retry}
                    >
                      دوباره بنویسم
                    </button>
                  ) : null}
                  <button type="submit" className={ui.button} autoFocus>
                    {remaining > 0 ? "ادامه" : "دیدن نتیجه"}
                  </button>
                </>
              ) : (
                <button
                  type="submit"
                  className={ui.button}
                  disabled={input.trim().length === 0}
                >
                  بررسی
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    );
  }

  /* ---------- نتیجه ---------- */
  const total = score.right + score.again;
  const resultPct = total > 0 ? Math.round((score.right / total) * 100) : 0;
  const queuedWords = queue.filter((item) => item.kind === "word").length;
  const queuedSentences = queue.length - queuedWords;

  return (
    <div className={`${styles.page} ${styles.narrow}`}>
      <section className={styles.result} aria-labelledby="review-result">
        <p id="review-result" className={styles.resultKicker}>
          جلسهٔ امروز تمام شد
        </p>

        <div className={styles.resultMain}>
          <div
            className={styles.resultRing}
            style={{ "--pct": `${resultPct}%` } as CSSProperties}
            role="img"
            aria-label={`${fa(resultPct)} درصد درست؛ ${fa(
              score.right,
            )} از ${fa(total)} کار`}
          >
            <span className={styles.resultInner}>
              <strong className={styles.resultPct}>
                {fa(resultPct)}
                <span className={styles.resultSign}>٪</span>
              </strong>
              <span className={styles.resultLabel}>درست</span>
            </span>
          </div>

          <div className={styles.resultScore}>
            <div className={styles.resultPills} role="status" aria-live="polite">
              <span className={`${styles.pill} ${styles.pillRight}`}>
                <Glyph name="check" size={13} />
                درست
                <strong>{fa(score.right)}</strong>
              </span>
              <span className={`${styles.pill} ${styles.pillAgain}`}>
                <Glyph name="again" size={13} />
                دوباره
                <strong>{fa(score.again)}</strong>
              </span>
            </div>
            <p className={styles.resultTotal}>
              {fa(score.right)} از {fa(total)} کار
            </p>
          </div>
        </div>

        <dl className={styles.outcomes}>
          <div className={styles.outcome}>
            <dt className={styles.outcomeTerm}>زنجیره</dt>
            <dd className={styles.outcomeValue}>
              <strong>{fa(streak)}</strong>
              <span className={styles.outcomeUnit}>روز پیوسته</span>
            </dd>
            <span className={styles.outcomeMeta}>
              {practiced ? "امروز ثبت شد" : "امروز ثبت نشده"}
            </span>
          </div>

          <div className={styles.outcome}>
            <dt className={styles.outcomeTerm}>از صف خارج شد</dt>
            <dd className={styles.outcomeValue}>
              <strong>{fa(score.right)}</strong>
              <span className={styles.outcomeUnit}>کار</span>
            </dd>
            <span className={styles.outcomeMeta}>
              {fa(queuedWords)} واژه · {fa(queuedSentences)} جمله در جلسه
            </span>
          </div>

          <div className={styles.outcome}>
            <dt className={styles.outcomeTerm}>دوباره دیدی</dt>
            <dd className={styles.outcomeValue}>
              <strong>{fa(score.again)}</strong>
              <span className={styles.outcomeUnit}>کار</span>
            </dd>
            <span className={styles.outcomeMeta}>
              {score.again > 0
                ? "زودتر از بقیه برمی‌گردد"
                : "هیچ کاری دوباره دیده نشد"}
            </span>
          </div>
        </dl>

        <div className={styles.actions}>
          <button type="button" className={ui.button} onClick={() => begin()}>
            مرور دوباره
          </button>
          <Link href="/App" className={ui.ghost}>
            برگشت به امروز
          </Link>
        </div>
      </section>
    </div>
  );
}
