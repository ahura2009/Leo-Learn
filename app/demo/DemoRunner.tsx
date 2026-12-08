"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StepDots } from "@/app/App/components/StepDots";
import { ListenStep } from "@/app/App/scenario/[slug]/lesson/ListenStep";
import { ChooseStep } from "@/app/App/scenario/[slug]/lesson/ChooseStep";
import { BuildStep } from "@/app/App/scenario/[slug]/lesson/BuildStep";
import { RoleplayStep } from "@/app/App/scenario/[slug]/lesson/RoleplayStep";
import type { Scenario, ScenarioProgress } from "@/app/App/lib/types";
import { SITE } from "@/lib/site";
import { track } from "@/lib/analytics";
import styles from "./demo.module.css";

/* دموی بدون ثبت‌نام: همان مراحل درس کافه با همان کامپوننت‌ها، اما هیچ
   چیزی ذخیره نمی‌شود و به حساب کاربری وصل نیست. آخرین گام، دعوت به
   ساختن حساب است تا پیشرفت واقعی شروع شود. */

const stepLabels = ["گوش کن", "انتخاب کن", "بساز", "گفت‌وگو", "نتیجه"];

export function DemoRunner({ scenario }: { scenario: Scenario }) {
  const totalSteps = scenario.steps.length + 1;
  const [stepIndex, setStepIndex] = useState(0);
  const [turns, setTurns] = useState<ScenarioProgress["turns"]>([]);

  /* شروع دمو و رسیدن به نتیجه — دو رویداد قیف */
  useEffect(() => {
    track("demo_start");
  }, []);

  const step = scenario.steps[stepIndex];

  useEffect(() => {
    if (!step) track("demo_complete");
  }, [step]);
  const goTo = (index: number) => setStepIndex(Math.min(index, totalSteps - 1));

  let body: React.ReactNode;

  if (!step) {
    body = (
      <div className={styles.result}>
        <p className={styles.kicker}>۵ · نتیجه</p>
        <h2 className={styles.resultTitle}>درس را تمام کردی</h2>
        <p className={styles.resultText}>
          این درس سفارش در کافه و پرسیدن قیمت را تمرین کرد. برای اینکه
          پیشرفتت ذخیره شود، سناریوهای بعدی باز شوند و روزهای پیوسته‌ات
          ثبت شود، یک حساب بساز.
        </p>

        <div className={styles.resultActions}>
          <Link href="/App/sign-up" className={styles.primary}>
            {SITE.cta}
          </Link>
          <Link href="/" className={styles.secondary}>
            بازگشت به صفحهٔ اصلی
          </Link>
        </div>
      </div>
    );
  } else if (step.type === "listen") {
    body = (
      <ListenStep
        key={stepIndex}
        lines={step.lines}
        onDone={() => goTo(stepIndex + 1)}
      />
    );
  } else if (step.type === "choose") {
    body = (
      <ChooseStep
        key={stepIndex}
        step={step}
        onDone={() => goTo(stepIndex + 1)}
      />
    );
  } else if (step.type === "build") {
    body = (
      <BuildStep
        key={stepIndex}
        step={step}
        onDone={() => goTo(stepIndex + 1)}
      />
    );
  } else {
    body = (
      <RoleplayStep
        key={stepIndex}
        turns={step.turns}
        saved={turns}
        onTurnDone={(turnIndex) => {
          setTurns((current) => {
            const next = [...current];
            next[turnIndex] = { turnIndex, attempts: 1, done: true };
            return next;
          });
        }}
        onDone={() => goTo(stepIndex + 1)}
      />
    );
  }

  return (
    <div className={styles.screen}>
      <header className={styles.top}>
        <Link href="/" className={styles.exit} aria-label="خروج از دمو">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>

        <StepDots total={totalSteps} current={stepIndex} />

        <span className={styles.counter}>
          {stepLabels[stepIndex]} · {stepIndex + 1}/{totalSteps}
        </span>
      </header>

      <div className={styles.card}>{body}</div>

      <p className={styles.note}>
        این دموی بدون ثبت‌نام است و پیشرفتی ذخیره نمی‌کند.
      </p>
    </div>
  );
}
