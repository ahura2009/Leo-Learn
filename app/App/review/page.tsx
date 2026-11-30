"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SpeakButton } from "../components/SpeakButton";
import { useApp } from "../components/AppProvider";
import ui from "../components/Ui.module.css";
import { useRequireProfile } from "../hooks/useRequireProfile";
import {
  dueReviewCount,
  gradeTyped,
  reviewSession,
  type ReviewTask,
  type TypedVerdict,
} from "../lib/review";
import { getScenario, getScenarioMeta } from "../lib/scenarios";
import { REVIEW_LIMIT } from "../lib/srs";
import { STARTER_PACK } from "../lib/tools";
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

function fa(value: number): string {
  return value.toLocaleString("fa-IR");
}

type GlyphName = "check" | "again" | "cards" | "target" | "flame" | "arrow";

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
  if (name === "cards") {
    return (
      <svg {...common}>
        <rect x="3.5" y="6" width="13" height="14" rx="2.5" />
        <path d="M8 3.5h10.5A2.5 2.5 0 0 1 21 6v11" />
      </svg>
    );
  }
  if (name === "target") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.4" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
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
  return (
    <svg {...common}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function hintFor(task: ReviewTask): string {
  if (task.kind === "word") {
    const letters = task.en.replace(/\s/g, "").length;
    return `با «${task.en.trim()[0]}» شروع می‌شود و ${letters.toLocaleString(
      "fa-IR",
    )} حرف دارد.`;
  }

  if (task.noteFa) return task.noteFa;

  const first = task.answer.split(" ").slice(0, 2).join(" ");
  return `با «${first}» شروع می‌شود.`;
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
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState({ right: 0, again: 0 });

  if (!ready || !profile) return LOADING;

  const counts = dueReviewCount(progress);
  const task = queue[index];
  const streak = currentStreak(progress);
  const goalDays = nextMilestone(streak);
  const streakPct = Math.min(Math.round((streak / goalDays) * 100), 100);
  const practiced = progress.days.includes(todayKey());
  const dailyGoal = profile.dailyMinutes;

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
    setShowHint(false);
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
    setShowHint(false);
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
    const goalPct =
      dailyGoal > 0
        ? Math.min(Math.round((sessionMinutes / dailyGoal) * 100), 100)
        : 0;
    const notebook = Object.keys(progress.words).length;

    return (
      <div className={`${styles.page} ${styles.introPage}`}>
        <header className={styles.head}>
          <span className={ui.eyebrow}>مرور امروز</span>
          <h1 className={ui.title}>آنچه امروز باید برگردد</h1>
        </header>

        <div className={styles.introGrid}>
          <section className={styles.hero} aria-labelledby="review-overview">
            <div className={styles.heroGlow} aria-hidden="true" />

            <div className={styles.heroTop}>
              <span id="review-overview" className={styles.heroKicker}>
                وضعیت امروز
              </span>
              <span
                className={`${styles.heroState} ${
                  practiced ? styles.heroStateOn : ""
                }`}
              >
                {practiced ? "امروز ثبت شد" : "امروز ثبت نشده"}
              </span>
            </div>

            <div className={styles.heroMain}>
              <div className={styles.ringCol}>
                <div
                  className={styles.ring}
                  style={{ "--pct": `${streakPct}%` } as CSSProperties}
                  role="img"
                  aria-label={`${fa(streak)} روز پیوسته از ${fa(goalDays)} روز`}
                >
                  <span className={styles.ringInner}>
                    <strong className={styles.ringNum}>{fa(streak)}</strong>
                    <span className={styles.ringUnit}>روز پیوسته</span>
                  </span>
                </div>
                <span className={styles.ringCaption}>
                  {fa(streak)} از {fa(goalDays)} روز
                </span>
              </div>

              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <span className={styles.heroIcon} aria-hidden="true">
                    <Glyph name="cards" size={14} />
                  </span>
                  <span className={`${styles.heroNum} ${styles.heroNumGold}`}>
                    {fa(counts.total)}
                  </span>
                  <span className={styles.heroLabel}>کار سررسیده</span>
                  <span className={styles.heroMeta}>
                    {fa(counts.words)} واژه · {fa(counts.sentences)} جمله
                  </span>
                </div>

                <div className={styles.heroStat}>
                  <span className={styles.heroIcon} aria-hidden="true">
                    <Glyph name="target" size={14} />
                  </span>
                  <span className={styles.heroNum}>{fa(dailyGoal)}</span>
                  <span className={styles.heroLabel}>دقیقه در روز</span>
                  <span className={styles.heroMeta}>هدف تمرین روزانه</span>
                </div>
              </div>
            </div>

            <div className={styles.heroFoot}>
              <div
                className={styles.goalBar}
                role="img"
                aria-label={`${fa(sessionMinutes)} از ${fa(
                  dailyGoal,
                )} دقیقهٔ روزانه`}
              >
                <span
                  className={styles.goalFill}
                  style={{ width: `${goalPct}%` }}
                />
              </div>
              <span className={styles.goalText}>
                {fa(sessionMinutes)} از {fa(dailyGoal)} دقیقه
              </span>
            </div>
          </section>

          {counts.total > 0 ? (
            <section className={styles.startCard} aria-labelledby="review-start">
              <div className={styles.startBody}>
                <p className={styles.startKicker}>
                  <Glyph name="flame" size={13} />
                  جلسهٔ امروز
                </p>
                <h2 id="review-start" className={styles.startTitle}>
                  {fa(planned.length)} کار، حدود {fa(sessionMinutes)} دقیقه
                </h2>

                <div className={styles.startMix}>
                  <span className={styles.mixPill}>
                    <span
                      className={styles.mixDot}
                      data-kind="word"
                      aria-hidden="true"
                    />
                    {fa(plannedWords)} واژه
                  </span>
                  {plannedSentences > 0 ? (
                    <span className={styles.mixPill}>
                      <span
                        className={styles.mixDot}
                        data-kind="sentence"
                        aria-hidden="true"
                      />
                      {fa(plannedSentences)} جمله
                    </span>
                  ) : null}
                </div>

                <button
                  type="button"
                  className={`${ui.button} ${styles.startButton}`}
                  onClick={() => begin()}
                >
                  شروع مرور
                  <Glyph name="arrow" size={18} />
                </button>

                <Link href="/App/progress" className={styles.quietLink}>
                  دیدن واژه‌ها
                  <Glyph name="arrow" size={14} />
                </Link>
              </div>
            </section>
          ) : (
            <section className={styles.emptyCard} aria-labelledby="review-empty">
              <p className={styles.emptyKicker}>امروز</p>
              <h2 id="review-empty" className={styles.emptyTitle}>
                برای امروز چیزی سررسید نیست.
              </h2>
              <p className={styles.emptyNote}>
                {notebook > 0
                  ? `دفترت ${fa(notebook)} واژه دارد و هیچ‌کدام برای امروز سررسید نیست.`
                  : "دفتر واژه هنوز خالی است."}
              </p>

              <div className={styles.emptyActions}>
                <button
                  type="button"
                  className={ui.button}
                  onClick={addStarterPack}
                >
                  {fa(STARTER_PACK.length)} واژهٔ پرکاربرد را اضافه کن
                </button>
                <Link
                  href="/App/scenario/cafe-order/lesson"
                  className={styles.quietLink}
                >
                  رفتن به درس کافه
                  <Glyph name="arrow" size={14} />
                </Link>
              </div>
            </section>
          )}
        </div>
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

            {showHint && !verdict ? (
              <p className={styles.hint}>{hintFor(task)}</p>
            ) : null}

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
                <>
                  <button
                    type="button"
                    className={styles.hintButton}
                    onClick={() => setShowHint(true)}
                    disabled={showHint}
                  >
                    یک راهنما
                  </button>
                  <button
                    type="submit"
                    className={ui.button}
                    disabled={input.trim().length === 0}
                  >
                    بررسی
                  </button>
                </>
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
        <div className={styles.resultGlow} aria-hidden="true" />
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
