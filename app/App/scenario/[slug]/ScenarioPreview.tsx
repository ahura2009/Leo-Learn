"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequireProfile } from "../../hooks/useRequireProfile";
import { useApp } from "../../components/AppProvider";
import { PhraseCard } from "../../components/PhraseCard";
import { SpeakButton } from "../../components/SpeakButton";
import { getScenarioMeta } from "../../lib/scenarios";
import { type Scenario, type Step } from "../../lib/types";
import { assetPath } from "@/lib/asset-path";
import { LevelBadge } from "../../components/LevelBadge";
import ui from "../../components/Ui.module.css";
import styles from "./preview.module.css";

/* برچسب فارسی هر نوع مرحله — همان مراحل درس. */
const stepLabel: Record<Step["type"], string> = {
  listen: "گوش دادن",
  choose: "انتخاب گزینه",
  build: "ساختن جمله",
  roleplay: "گفت‌وگو",
};

/* یک خط توضیح از دل دادهٔ همان مرحله، بدون تعریف و تبلیغ. */
function stepDetail(step: Step): { meta: string; text: string } {
  if (step.type === "listen") {
    const count = step.lines.length;
    return {
      meta: `${count} خط`,
      text: `دیالوگ ${count} خطی؛ معنی هر خط با زدن روی آن باز می‌شود.`,
    };
  }

  if (step.type === "choose") {
    const count = step.options.length;
    return {
      meta: `${count} گزینه`,
      text: `یک جملهٔ درست از میان ${count} گزینه انتخاب می‌شود.`,
    };
  }

  if (step.type === "build") {
    const count = step.tiles.length;
    return {
      meta: `${count} کلمه`,
      text: `جمله از میان ${count} کلمهٔ آماده چیده می‌شود.`,
    };
  }

  const count = step.turns.length;
  return {
    meta: `${count} نوبت`,
    text: `${count} نوبت پاسخ به لئو، یکی پس از دیگری.`,
  };
}

export function ScenarioPreview({ scenario }: { scenario: Scenario }) {
  const { ready, profile } = useRequireProfile();
  const { progress } = useApp();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const meta = getScenarioMeta(scenario.slug);
  const saved = progress.scenarios[scenario.slug];
  const started = Boolean(saved) && !saved?.completedAt;
  const finished = Boolean(saved?.completedAt);
  const totalSteps = scenario.steps.length + 1;
  const currentStep = Math.min((saved?.stepIndex ?? 0) + 1, totalSteps);

  return (
    <div className={ui.page}>
      <Link href="/App/practice" className={styles.back}>
        ← بازگشت به تمرین‌ها
      </Link>

      <div className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.chips}>
            <LevelBadge level={scenario.level} label />
            <span className={ui.chip}>{scenario.minutes} دقیقه</span>
            <span className={ui.chip}>{scenario.setting}</span>
          </div>

          <h1 className={ui.title}>{scenario.title}</h1>
          <p className={ui.lead}>{scenario.story}</p>

          <div className={styles.goal}>
            <span className={styles.goalLabel}>بعد از این درس</span>
            <p className={styles.goalText}>{scenario.goalFa}</p>
            <p className={styles.goalEn} dir="ltr">
              {scenario.goal}
            </p>
          </div>
        </div>

        {meta?.photo ? (
          <div className={styles.heroImage}>
            <Image
              src={assetPath(meta.photo)}
              alt=""
              width={640}
              height={853}
              sizes="(max-width: 900px) 100vw, 420px"
              className={styles.heroImg}
              priority
            />
          </div>
        ) : null}
      </div>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>مرحله</dt>
          <dd className={styles.factValue}>{scenario.steps.length}</dd>
        </div>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>واژه</dt>
          <dd className={styles.factValue}>{scenario.words.length}</dd>
        </div>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>دقیقه</dt>
          <dd className={styles.factValue}>{scenario.minutes}</dd>
        </div>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>سطح</dt>
          <dd className={styles.factValue}>
            <LevelBadge level={scenario.level} label />
          </dd>
        </div>
      </dl>

      <section className={ui.stack} aria-labelledby="steps-title">
        <div className={ui.row}>
          <h2 id="steps-title" className={ui.cardTitle}>
            مراحل این درس
          </h2>
          <span className={ui.meta}>{scenario.steps.length} مرحله</span>
        </div>

        <ol className={styles.steps}>
          {scenario.steps.map((step, index) => {
            const detail = stepDetail(step);

            return (
              <li key={`${step.type}-${index}`} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.stepBody}>
                  <span className={styles.stepHead}>
                    <span className={styles.stepLabel}>
                      {stepLabel[step.type]}
                    </span>
                    <span className={styles.stepMeta}>{detail.meta}</span>
                  </span>
                  <span className={styles.stepText}>{detail.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className={ui.stack} aria-labelledby="phrases-title">
        <div className={ui.row}>
          <h2 id="phrases-title" className={ui.cardTitle}>
            جمله‌هایی که با خودت می‌بری
          </h2>
          <span className={ui.meta}>سه عبارت کلیدی</span>
        </div>
        <div className={ui.grid3}>
          {scenario.phras.map((phrase) => (
            <PhraseCard key={phrase.en} phrase={phrase} />
          ))}
        </div>
      </section>

      {scenario.words.length > 0 ? (
        <section className={ui.stack} aria-labelledby="words-title">
          <div className={ui.row}>
            <h2 id="words-title" className={ui.cardTitle}>
              واژه‌های این درس
            </h2>
            <span className={ui.meta}>{scenario.words.length} واژه</span>
          </div>

          <ul className={styles.words}>
            {scenario.words.map((word) => (
              <li key={word.en} className={styles.word}>
                <span className={styles.wordEn} dir="ltr">
                  {word.en}
                </span>
                <span className={styles.wordFa}>{word.fa}</span>
                <span className={styles.wordSpeak}>
                  <SpeakButton text={word.en} compact />
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className={styles.cta}>
        {started ? (
          <p className={ui.meta}>
            از مرحلهٔ {currentStep} از {totalSteps - 1} ادامه می‌دهی.
          </p>
        ) : null}
        <Link
          href={`/App/scenario/${scenario.slug}/lesson`}
          className={`${ui.button} ${ui.block}`}
        >
          {finished
            ? "یک‌بار دیگر تمرین کن"
            : started
              ? "ادامه بده"
              : "شروع درس"}
        </Link>
      </div>
    </div>
  );
}
