import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Hero.module.css";

/* هیرو، دو چیز را کنار هم می‌گذارد: وعده در سمت راست، و خودِ محصول در چپ.
   قاب چپ یک تصویر تزئینی نیست؛ همان مرحلهٔ «انتخاب جمله» از درس
   «سفارش در کافه» است با گزینه‌های واقعی درس — تا آدم در یک نگاه بفهمد
   اینجا چه اتفاقی می‌افتد، بدون اینکه چیزی بیشتر از آنچه ساخته شده ادعا شود. */

const OPTIONS = [
  "I want latte.",
  "Can I get a latte, please?",
  "Give me a latte.",
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        {/* وعده — سمت راست */}
        <div className={styles.content}>
          <Reveal>
            <p className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden="true" />
              درس تعاملی · سطح A1 · ۱۱ دقیقه
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 id="hero-title" className={styles.title}>
              سناریوهای <span className={styles.accent}>واقعی</span>
              <br />
              رو تمرین کن
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className={styles.subtitle}>
              نقش خودت رو انتخاب کن و با لئو صحبت کن؛ از دقیقهٔ اول انگلیسی
              می‌شنوی و با جملهٔ انگلیسی جواب می‌دهی.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className={styles.actions}>
              <CtaLink
                href={SITE.demoHref}
                className={styles.primary}
                where="hero"
              >
                {SITE.cta}
              </CtaLink>
              <p className={styles.note}>
                بدون ثبت‌نام · بدون کارت بانکی
              </p>
              <Link href="#path" className={styles.secondary}>
                نقشهٔ راه یادگیری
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
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* محصول — سمت چپ */}
        <div className={styles.media}>
          <div className={styles.stage}>
            <span className={styles.aura} aria-hidden="true" />

            <figure className={styles.app} aria-hidden="true">
              <div className={styles.appBar}>
                <span className={styles.appTitle}>سفارش در کافه</span>
                <span className={styles.appLevel}>A1</span>
                <span className={styles.appMinutes}>۱۱ دقیقه</span>
              </div>

              <div className={styles.appTrack}>
                <span className={styles.appStep}>مرحلهٔ ۲ از ۴</span>
                <span className={styles.appSegments}>
                  <span className={styles.segOn} />
                  <span className={styles.segOn} />
                  <span />
                  <span />
                </span>
              </div>

              <div className={styles.bubble}>
                <span className={styles.bubbleName}>لئو</span>
                <span className={styles.bubbleLine} dir="ltr">
                  Hi there! What can I get for you?
                </span>
                <svg
                  className={styles.bubbleSpeaker}
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 5 6.5 9H3v6h3.5L11 19z" />
                  <path d="M15.2 9.2a4 4 0 0 1 0 5.6" />
                  <path d="M18 6.5a8 8 0 0 1 0 11" />
                </svg>
              </div>

              <p className={styles.prompt}>
                برای سفارش مؤدبانه در کافه کدام جمله درست‌تر است؟
              </p>

              <ul className={styles.options}>
                {OPTIONS.map((option, index) => (
                  <li
                    key={option}
                    className={`${styles.option} ${
                      index === 1 ? styles.optionChosen : ""
                    }`}
                  >
                    <span className={styles.optionMark} />
                    <span className={styles.optionText} dir="ltr">
                      {option}
                    </span>
                    {index === 1 ? (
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
                      >
                        <path d="m4 12.5 5 5L20 6.5" />
                      </svg>
                    ) : null}
                  </li>
                ))}
              </ul>
            </figure>

            <Image
              src={assetPath("/images/leo-hero.webp")}
              alt="لئو، همراه تمرین انگلیسی"
              width={1254}
              height={1254}
              priority
              sizes="280px"
              className={styles.leo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
