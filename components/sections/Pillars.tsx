import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import styles from "./Pillars.module.css";

/* سه ردیف متناوب به سبک صفحهٔ معرفی دوئولینگو: یک طرف تیتر درشتِ
   رنگی و یک خط متن، طرف دیگر قاب تصویر. ردیف‌ها یکی در میان آینه
   می‌شوند (متن راست، بعد چپ، بعد راست) و هر کدام یک صفحهٔ کامل‌اند تا
   موقع اسکرول فقط همان ردیف در قاب باشد و همسایه‌ها از پشت هدر
   بیرون نزنند.
   هر قاب فعلاً به‌جای تصویر، ماکتی برداری از خود محصول است؛ وقتی
   تصویر نهایی آماده شد فقط محتوای `.stage` عوض می‌شود. */

type Tone = "gold" | "blue" | "orange";

const toneClass: Record<Tone, string> = {
  gold: styles.toneGold,
  blue: styles.toneBlue,
  orange: styles.toneOrange,
};

/* خطِ ماژیک زیر کلمهٔ کلیدی تیتر؛ مثل زیرخط دست‌کشیده، نه خط صاف. */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className={styles.mark}>
      {children}
      <svg
        className={styles.swash}
        viewBox="0 0 140 16"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M5 10.5C30 4.5 55 13.5 82 7.5c18-4 36-3 53 1.5" />
      </svg>
    </span>
  );
}

/* ماکت ردیف اول: کارت سناریوی کافه، همان چیزی که در اپ هست. */
function ScenarioMock() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.blob} />

      <div className={`${styles.floatCard} ${styles.scenarioCard}`}>
        <div className={styles.badges}>
          <span className={styles.badge}>سطح A1</span>
          <span className={styles.badge}>۱۱ دقیقه</span>
        </div>

        <p className={styles.cardName}>سفارش در کافه</p>

        <div className={styles.steps}>
          {[0, 1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={`${styles.step} ${
                step < 2 ? styles.stepDone : step === 2 ? styles.stepNow : ""
              }`}
            />
          ))}
        </div>

        <div className={styles.freeRow}>
          <span className={styles.freePill}>رایگان</span>
          <span className={styles.freeNote}>بدون ثبت‌نام</span>
        </div>
      </div>

      <span className={`${styles.chip} ${styles.chipA}`}>داستان کوتاه</span>
      <span className={`${styles.chip} ${styles.chipB}`}>موقعیت واقعی</span>
    </div>
  );
}

/* ماکت ردیف دوم: یک نوبت گفت‌وگو از درس کافه با بازخورد فارسی. */
function ChatMock() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.blob} />

      <div className={`${styles.floatCard} ${styles.chatCard}`}>
        <div className={styles.msgLeo}>
          <span className={styles.msgWho}>لئو</span>
          <p className={styles.en} dir="ltr">
            Hi! What can I get you?
          </p>
        </div>

        <div className={styles.msgYou}>
          <p className={styles.en} dir="ltr">
            I&apos;d like a latte, please.
          </p>
        </div>

        <div className={styles.feedback}>
          <span className={styles.tick}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 12.6 4 4 8-9" />
            </svg>
          </span>
          <span>آفرین! جوابت درست بود.</span>
        </div>
      </div>

      <span className={`${styles.chip} ${styles.chipA}`}>بازخورد فارسی</span>
      <span className={`${styles.chip} ${styles.chipB}`}>گفت‌وگوی دونفره</span>
    </div>
  );
}

/* ماکت ردیف سوم: زنجیرهٔ روزهای پیوسته — رقیب تو فقط دیروزِ خودت است. */
function StreakMock() {
  const week = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.blob} />

      <div className={`${styles.floatCard} ${styles.streakCard}`}>
        <div className={styles.streakHead}>
          <span className={styles.flame}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.4 2.6c.5 3.2-1.6 4.6-1.6 4.6 .3-1.9-.9-3-2.2-3.7.3 1.9-2.9 3.9-2.9 8.1a6.3 6.3 0 0 0 12.6 0c0-3.6-2.6-6.6-5.9-9Z" />
            </svg>
          </span>
          <span className={styles.streakNum}>۴</span>
          <span className={styles.streakLabel}>روز پیوسته</span>
        </div>

        <ul className={styles.week}>
          {week.map((day, index) => (
            <li
              key={day}
              className={`${styles.day} ${index < 4 ? styles.dayDone : ""}`}
            >
              <span className={styles.dayLabel}>{day}</span>
              <span className={styles.dayDot} />
            </li>
          ))}
        </ul>
      </div>

      <span className={`${styles.chip} ${styles.chipA}`}>فقط با خودت</span>
      <span className={`${styles.chip} ${styles.chipB}`}>هر روز یک قدم</span>
    </div>
  );
}

export function Pillars() {
  return (
    <section
      id="pillars"
      className={styles.pillars}
      aria-labelledby="pillars-title"
    >
      <h2 id="pillars-title" className={styles.srOnly}>
        چرا {SITE.name}؟
      </h2>

      {/* ۰۱ — رایگان، داستانی، کاربردی */}
      <article className={`${styles.row} ${toneClass.gold}`}>
        <span className={styles.ghost} aria-hidden="true">
          ۰۱
        </span>

        <Reveal className={styles.copy}>
          <h3 className={styles.title}>
            رایگان، داستانی، <Mark>کاربردی</Mark>
          </h3>
          <p className={styles.line}>
            درس نمایشی کافه بدون ثبت‌نام باز می‌شود و هر موقعیت، یک داستان
            کوتاه از دل زندگی واقعی است.
          </p>
        </Reveal>

        <Reveal className={styles.media} delay={120}>
          <ScenarioMock />
        </Reveal>
      </article>

      {/* ۰۲ — قدرت گرفته از هوش مصنوعی */}
      <article className={`${styles.row} ${styles.flip} ${toneClass.blue}`}>
        <span className={styles.ghost} aria-hidden="true">
          ۰۲
        </span>

        <Reveal className={styles.copy}>
          <h3 className={styles.title}>
            قدرت گرفته از <Mark>هوش مصنوعی</Mark>
          </h3>
          <p className={styles.line}>
            لئو در هر گفت‌وگو نقش طرف مقابل را بازی می‌کند، جوابت را می‌سنجد و
            بازخورد فارسی می‌دهد.
          </p>
        </Reveal>

        <Reveal className={styles.media} delay={120}>
          <ChatMock />
        </Reveal>
      </article>

      {/* ۰۳ — رقابت در لیگ */}
      <article className={`${styles.row} ${toneClass.orange}`}>
        <span className={styles.ghost} aria-hidden="true">
          ۰۳
        </span>

        <Reveal className={styles.copy}>
          <h3 className={styles.title}>
            رقابت در <Mark>لیگ</Mark>
          </h3>
          <p className={styles.line}>
            فقط با خودت رقابت کن؛ هر روز پیوسته تمرین کن تا زنجیره‌ات بلندتر و
            بلندتر شود.
          </p>
        </Reveal>

        <Reveal className={styles.media} delay={120}>
          <StreakMock />
        </Reveal>
      </article>
    </section>
  );
}
