"use client";

import Link from "next/link";
import { useState } from "react";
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
import styles from "./review.module.css";

/* جلسهٔ مرور روزانه — صف از واژه‌های سررسیده و مرحله‌هایی که در درس
   خراب شده ساخته می‌شود. تمرین هر مورد «تولید» است: کاربر انگلیسی را
   خودش می‌نویسد. جواب درست، کار را از صف جلو می‌برد؛ جواب نادرست،
   کار را عقب‌تر زمان‌بندی می‌کند. هیچ‌جا کلمهٔ «غلط» نمی‌آید. */

type Phase = "intro" | "session" | "done";

const LOADING = <div className={ui.empty}>در حال آماده‌سازی…</div>;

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
    return (
      <div className={styles.page}>
        <header className={styles.head}>
          <span className={ui.eyebrow}>مرور امروز</span>
          <h1 className={ui.title}>آنچه امروز باید برگردد</h1>
          <p className={ui.lead}>
            چند کار کوتاه، بدون انتخاب گزینه: معنی را می‌بینی و انگلیسی‌اش را
            خودت می‌نویسی. واژه‌های دفترت و جمله‌هایی که در درس‌ها سخت بودند
            همین‌جا برمی‌گردند.
          </p>
        </header>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {counts.words.toLocaleString("fa-IR")}
            </span>
            <span className={styles.statLabel}>واژهٔ سررسیده</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {counts.sentences.toLocaleString("fa-IR")}
            </span>
            <span className={styles.statLabel}>جملهٔ سخت</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {counts.total.toLocaleString("fa-IR")}
            </span>
            <span className={styles.statLabel}>کار امروز</span>
          </div>
        </div>

        {counts.total > 0 ? (
          <section className={styles.startCard}>
            <div>
              <p className={styles.startKicker}>جلسهٔ امروز</p>
              <h2 className={styles.startTitle}>
                {counts.total.toLocaleString("fa-IR")} کار، حدود{" "}
                {Math.max(2, Math.round(counts.total / 2)).toLocaleString(
                  "fa-IR",
                )}{" "}
                دقیقه
              </h2>
              <p className={styles.startNote}>
                اول واژه‌ها، بعد جمله‌ها با هم. اگر کاری را درست بنویسی از صف
                خارج می‌شود؛ اگر نه، نزدیک‌تر برمی‌گردد.
              </p>
            </div>
            <button
              type="button"
              className={`${ui.button} ${styles.startButton}`}
              onClick={() => begin()}
            >
              شروع مرور
            </button>
          </section>
        ) : (
          <section className={styles.emptyCard}>
            <p className={styles.emptyTitle}>برای امروز چیزی سررسید نیست.</p>
            <p className={ui.muted}>
              یا همهٔ مرورهای امروز را انجام داده‌ای، یا هنوز واژه و جمله‌ای
              وارد اپ نشده. با یک بستهٔ آماده شروع کن یا درس کافه را تا آخر
              برو تا کارهای فردا ساخته شوند.
            </p>
            <div className={styles.emptyActions}>
              <button
                type="button"
                className={ui.button}
                onClick={addStarterPack}
              >
                {STARTER_PACK.length.toLocaleString("fa-IR")} واژهٔ پرکاربرد را
                اضافه کن
              </button>
              <Link
                href="/App/scenario/cafe-order/lesson"
                className={ui.ghost}
              >
                رفتن به درس کافه
              </Link>
            </div>
          </section>
        )}

        <section className={styles.how}>
          <h2 className={styles.howTitle}>این جلسه چطور کار می‌کند</h2>
          <ul className={styles.howList}>
            <li>
              <strong>می‌نویسی، نه انتخاب.</strong> یادآوری واقعی وقتی است که
              خودت جمله را بسازی.
            </li>
            <li>
              <strong>غلط‌های درس هم برمی‌گردند.</strong> هر مرحله‌ای که در
              سناریوها خراب شود، با فاصلهٔ یک روز و بعد دورتر می‌آید.
            </li>
            <li>
              <strong>فاصله‌گذاری خودکار است.</strong> واژه‌های درست، دیرتر؛
              واژه‌های سخت، زودتر.
            </li>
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

    return (
      <div className={styles.page}>
        <div className={styles.sessionTop}>
          <button
            type="button"
            className={styles.exit}
            onClick={() => setPhase("intro")}
          >
            بستن
          </button>
          <span className={styles.counter}>
            {Math.min(index + 1, queue.length).toLocaleString("fa-IR")} از{" "}
            {queue.length.toLocaleString("fa-IR")}
          </span>
        </div>

        <div className={ui.bar} aria-hidden="true">
          <span
            className={ui.barFill}
            style={{ width: `${Math.round((index / queue.length) * 100)}%` }}
          />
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
              >
                <p className={styles.feedbackTitle}>
                  {verdict === "right"
                    ? "درست بود."
                    : verdict === "close"
                      ? "نزدیک بود."
                      : "این یکی جا افتاد."}
                </p>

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

                {verdict !== "right" ? (
                  <p className={styles.feedbackNote}>
                    می‌توانی دوباره بنویسی یا همین را ببینی و بروی؛ اگر رد کنی،
                    این کار نزدیک‌تر برمی‌گردد.
                  </p>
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

        <p className={styles.footnote}>
          تا اینجا {score.right.toLocaleString("fa-IR")} درست و{" "}
          {score.again.toLocaleString("fa-IR")} دوباره.
        </p>
      </div>
    );
  }

  /* ---------- نتیجه ---------- */
  return (
    <div className={styles.page}>
      <section className={`${styles.card} ${styles.doneCard}`}>
        <span className={styles.kind}>جلسهٔ امروز تمام شد</span>
        <p className={styles.doneScore}>
          {score.right.toLocaleString("fa-IR")}
          <span>
            {" "}
            از {(score.right + score.again).toLocaleString("fa-IR")}
          </span>
        </p>
        <p className={styles.doneText}>
          {score.again === 0
            ? "همه را درست نوشتی. کارهای امروز از صف خارج شدند و دفعهٔ بعد دیرتر برمی‌گردند."
            : `${score.again.toLocaleString(
                "fa-IR",
              )} کار را دوباره دیدی؛ همان‌ها زودتر برمی‌گردند و بقیه دیرتر.`}
        </p>

        <div className={styles.actions}>
          <button type="button" className={ui.button} onClick={() => begin()}>
            مرور دوباره
          </button>
          <Link href="/App" className={ui.ghost}>
            برگشت به امروز
          </Link>
        </div>

        <p className={styles.footnote}>
          این جلسه در زنجیرهٔ امروز ثبت شد. کارهای نیمه‌کاره هم سر جایشان
          می‌مانند.
        </p>
      </section>
    </div>
  );
}
