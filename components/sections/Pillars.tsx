import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import styles from "./Pillars.module.css";

/* سه ردیف متناوب به سبک صفحهٔ معرفی دوئولینگو: یک طرف تیتر درشتِ
   رنگی و یک خط متن، طرف دیگر قاب تصویر. ردیف‌ها یکی در میان آینه
   می‌شوند (متن راست، بعد چپ، بعد راست) و هر کدام یک صفحهٔ کامل‌اند تا
   موقع اسکرول فقط همان ردیف در قاب باشد و همسایه‌ها از پشت هدر
   بیرون نزنند.
   تصویر هر ردیف یک ماکت برداری فلت است؛ ردیف اول تلویزیون با نماد
   پخش، ردیف دوم صفحهٔ گفت‌وگوی صوتی با عکس اختصاصی لئو، و ردیف سوم
   کارت روزهای پیوسته. وقتی تصویر نهایی آماده شد فقط محتوای `.stage`
   عوض می‌شود. */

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

/* ماکت ردیف اول: یک تلویزیون رترو با نماد پخش روی صفحه — بدون هیچ
   برچسب و نوشته‌ای. همان زبان فلتِ تصویرسازی برداری بخش‌های بعدی. */
function TvMock() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.blob} />

      <div className={styles.tvWrap}>
        <svg viewBox="0 0 360 280" className={styles.tvSvg}>
          {/* آنتن دو شاخه */}
          <line x1="180" y1="56" x2="126" y2="16" className={styles.tvAntenna} />
          <line x1="180" y1="56" x2="234" y2="16" className={styles.tvAntenna} />
          <circle cx="126" cy="16" r="8" className={styles.tvAntennaTip} />
          <circle cx="234" cy="16" r="8" className={styles.tvAntennaTip} />

          {/* پایه‌ها */}
          <path d="M92 244 L84 262 H122 L128 244 Z" className={styles.tvFoot} />
          <path d="M268 244 L276 262 H238 L232 244 Z" className={styles.tvFoot} />

          {/* بدنه */}
          <rect x="36" y="54" width="288" height="196" rx="32" className={styles.tvBody} />

          {/* صفحه */}
          <rect x="60" y="78" width="196" height="148" rx="18" className={styles.tvScreen} />
          <rect x="70" y="88" width="176" height="128" rx="12" className={styles.tvScreenInner} />

          {/* نماد پخش */}
          <circle cx="158" cy="152" r="44" className={styles.tvPlayPulse} />
          <circle cx="158" cy="152" r="34" className={styles.tvPlay} />
          <path d="M148 137 L172 152 L148 167 Z" className={styles.tvPlayTri} />

          {/* ستون کنترل: دو پیچ و چند خط بلندگو */}
          <circle cx="290" cy="104" r="13" className={styles.tvKnob} />
          <line x1="290" y1="104" x2="290" y2="95" className={styles.tvKnobLine} />
          <circle cx="290" cy="144" r="13" className={styles.tvKnob} />
          <line x1="290" y1="144" x2="297" y2="139" className={styles.tvKnobLine} />
          <line x1="276" y1="180" x2="304" y2="180" className={styles.tvSlit} />
          <line x1="276" y1="192" x2="304" y2="192" className={styles.tvSlit} />
          <line x1="276" y1="204" x2="304" y2="204" className={styles.tvSlit} />
          <line x1="276" y1="216" x2="304" y2="216" className={styles.tvSlit} />
        </svg>
      </div>
    </div>
  );
}

/* ماکت ردیف دوم: صفحهٔ گفت‌وگوی صوتی به سبک چت صوتی؛ گوشی، عکس
   پروفایل اختصاصی لئو، موج صدا و دکمهٔ میکروفون هم‌اندازهٔ پروفایل. */
function VoiceChatMock() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.blob} />

      <div className={styles.voiceWrap}>
        <div className={styles.voiceCard}>
          <span className={styles.voicePhones}>
            <svg viewBox="0 0 24 24">
              <path d="M4 13.5a8 8 0 0 1 16 0" />
              <rect x="3" y="12.6" width="4.6" height="7.4" rx="2.3" />
              <rect x="16.4" y="12.6" width="4.6" height="7.4" rx="2.3" />
            </svg>
          </span>

          <span className={styles.voiceAvatar}>
            <Image
              src={assetPath("/images/hero/leo-avatar.webp")}
              alt=""
              width={480}
              height={480}
              sizes="96px"
              className={styles.voiceAvatarImg}
            />
          </span>

          {/* موج صدای زنده */}
          <span className={styles.wave}>
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className={styles.waveBar} />
            ))}
          </span>

          <span className={styles.micBtn}>
            <svg viewBox="0 0 24 24">
              <rect x="9" y="2.8" width="6" height="11.2" rx="3" />
              <path d="M5.4 11a6.6 6.6 0 0 0 13.2 0" />
              <path d="M12 17.6V21M8.4 21h7.2" />
            </svg>
          </span>
        </div>
      </div>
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
          <TvMock />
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
          <VoiceChatMock />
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
