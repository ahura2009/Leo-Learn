import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Hero.module.css";

/* هیرو، خلوت: یک تیتر، یک جمله، یک دکمه — و در سمت چپ تنها یک عنصر:
   همان مرحلهٔ «انتخاب جمله» از درس «سفارش در کافه» با گزینه‌های واقعی
   درس. هیچ چیز دیگری روی صفحه نیست تا خودِ محصول حرف بزند. */

const OPTIONS = [
  "I want latte.",
  "Can I get a latte, please?",
  "Give me a latte.",
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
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

          <Reveal delay={150}>
            <CtaLink
              href={SITE.demoHref}
              className={styles.primary}
              where="hero"
            >
              {SITE.cta}
            </CtaLink>
          </Reveal>
        </div>

        <Reveal delay={120} className={styles.media}>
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
        </Reveal>
      </div>
    </section>
  );
}
