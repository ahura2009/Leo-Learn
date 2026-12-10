"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Hero.module.css";

/* هیرو، خودِ پنج ثانیهٔ اول درس است، نه تصویری از آن:
   صحنهٔ کافه، لئو، و خطی که از فارسی به انگلیسی می‌چرخد. زیرش سه گزینه
   با همان متن درس؛ انتخاب درست، جواب لئو را می‌آورد. متن فارسی و انگلیسی
   هر دو در DOM هست، پس بدون جاوااسکریپت هم هیرو کامل خوانده می‌شود و
   فقط حرکت از دست می‌رود. */

const LINE_FA = "چی سفارش می‌دی؟";
const LINE_EN = "What can I get for you?";
const LEO_REPLY_EN = "Sure. Small, medium or large?";
const LEO_REPLY_FA = "حتماً. کوچیک، متوسط یا بزرگ؟";

const OPTIONS = ["I want latte.", "Can I get a latte, please?", "Give me a latte."];
const CORRECT = 1;

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  } catch {
    /* بدون صدا هم درس کار می‌کند */
  }
}

export function Hero() {
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  /* شمارهٔ پخش: با هر بار پخش، کلید واژه‌ها عوض می‌شود و حرکت خط
     از نو اجرا می‌شود — تبدیل اولیه هم با CSS انجام می‌شود، نه با React،
     تا بدون جاوااسکریپت هم خط کامل و خوانا بماند. */
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function replay() {
    speak(LINE_EN);
    setRun((current) => current + 1);
  }

  function choose(index: number) {
    if (index === CORRECT) {
      setPicked(index);
      setWrong(null);
      speak(LEO_REPLY_EN);
      return;
    }
    setWrong(index);
    const id = window.setTimeout(() => setWrong(null), 700);
    timers.current.push(id);
  }

  const solved = picked === CORRECT;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        {/* وعده — سمت راست */}
        <div className={styles.content}>
          <Reveal>
            <h1 id="hero-title" className={styles.title}>
              سناریوهای <span className={styles.accent}>واقعی</span>
              <br />
              رو تمرین کن
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className={styles.subtitle}>
              نقش خودت رو انتخاب کن و با لئو صحبت کن.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <CtaLink
              href={SITE.demoHref}
              className={`${styles.primary} ${solved ? styles.primarySolved : ""}`}
              where="hero"
            >
              {SITE.cta}
            </CtaLink>
          </Reveal>
        </div>

        {/* همان ثانیهٔ اول درس — سمت چپ */}
        <div className={styles.sceneWrap}>
          <Reveal delay={120} className={styles.scene}>
            <div className={styles.stage}>
              <span className={styles.glow} aria-hidden="true" />
              <span className={styles.bokeh} aria-hidden="true" />

              <div className={styles.leoWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element -- صحنه تزئینی هیرو، بدون بهینه‌سازی Next */}
                <img
                  src={assetPath("/images/leo-hero.webp")}
                  alt=""
                  width={1254}
                  height={1254}
                  className={styles.leo}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <span className={styles.counter} aria-hidden="true" />

              <div className={styles.lineBox} key={run}>
                <p className={styles.lineFa}>{LINE_FA}</p>

                <p className={styles.lineEn} dir="ltr">
                  {LINE_EN.split(" ").map((word, index) => (
                    <span
                      key={`${run}-${word}-${index}`}
                      className={styles.word}
                      style={{ animationDelay: `${520 + index * 65}ms` }}
                    >
                      {word}
                    </span>
                  ))}
                </p>

                <button
                  type="button"
                  className={styles.speaker}
                  onClick={replay}
                  aria-label="پخش جملهٔ انگلیسی"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 5 6.5 9H3v6h3.5L11 19z" />
                    <path d="M15.2 9.2a4 4 0 0 1 0 5.6" />
                    <path d="M18 6.5a8 8 0 0 1 0 11" />
                  </svg>
                </button>
              </div>
            </div>

            <div className={styles.deck}>
              <p className={styles.prompt}>
                برای سفارش مؤدبانه در کافه کدام جمله درست‌تر است؟
              </p>

              <ul className={styles.options}>
                {OPTIONS.map((option, index) => {
                  const chosen = picked === index;
                  const missed = wrong === index;
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        className={`${styles.option} ${
                          chosen ? styles.optionChosen : ""
                        } ${missed ? styles.optionWrong : ""}`}
                        onClick={() => choose(index)}
                        aria-pressed={chosen}
                      >
                        <span className={styles.optionMark} aria-hidden="true" />
                        <span className={styles.optionText} dir="ltr">
                          {option}
                        </span>
                        {chosen ? (
                          <svg
                            className={styles.optionCheck}
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="m4 12.5 5 5L20 6.5" />
                          </svg>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p
                className={`${styles.reply} ${solved ? styles.replyIn : ""}`}
                role="status"
                aria-live="polite"
              >
                {solved ? (
                  <>
                    <span className={styles.replyEn} dir="ltr">
                      {LEO_REPLY_EN}
                    </span>
                    <span className={styles.replyFa}>{LEO_REPLY_FA}</span>
                  </>
                ) : null}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
