import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Capabilities.module.css";

/* سه ستون کارت که خودکار و عمودی حرکت می‌کنند.
   ستون وسط قابلیت‌های اصلی درس است و دو ستون کناری ابزارهایی که
   کنارِ یادگیری می‌نشینند. هر کارت یک قاب تصویرِ افقی دارد؛ تا وقتی
   تصویر نهایی آماده نشود، قاب خالی می‌ماند. */

type Capability = {
  title: string;
  text: string;
  /** تصویر افقی کارت؛ نبودنش یعنی قاب فعلاً خالی است. */
  image?: string;
};

const main: Capability[] = [
  {
    title: "انتخاب موقعیت",
    text: "از کافه تا مصاحبه؛ موقعیت را انتخاب کن و از همان اول داخلش برو.",
  },
  {
    title: "گوش دادن",
    text: "اول گفت‌وگو را کامل بشنو؛ هر جمله با ترجمهٔ فارسی کنارش است.",
  },
  {
    title: "انتخاب جمله",
    text: "بین چند جمله، همان را انتخاب کن که در واقعیت به گوشت می‌خورد.",
  },
  {
    title: "ساختن جمله",
    text: "کلمه‌ها را بچین و جملهٔ کامل را خودت بساز.",
  },
  {
    title: "گفت‌وگو با لئو",
    text: "لئو نقش طرف مقابل را بازی می‌کند؛ جواب بده و اگر گیر کردی راهنما بگیر.",
  },
];

const tools: Capability[] = [
  {
    title: "بررسی متن",
    text: "متن انگلیسی‌ات را بده؛ خوانایی و سطح تقریبی‌اش را ببین.",
  },
  {
    title: "دیکشنری",
    text: "معنی واژه را همان‌جا پیدا کن.",
  },
  {
    title: "فلش‌کارت",
    text: "واژه‌ها را در فاصله‌های رو به افزایش مرور کن.",
  },
  {
    title: "تلفظ",
    text: "واژه یا جمله را در سه سرعت بشنو و تکرار کن.",
  },
  {
    title: "مرور فاصله‌دار",
    text: "هر واژه سر وقت خودش برمی‌گردد؛ نه زودتر، نه دیرتر.",
  },
];

const support: Capability[] = [
  {
    title: "دفتر واژه",
    text: "واژه‌هایی که جمع می‌کنی، یک‌جا و مرتب.",
  },
  {
    title: "گرامر",
    text: "قاعده‌ها را کوتاه و به فارسی بخوان.",
  },
  {
    title: "پیشرفت",
    text: "ببین چه کردی و کجا ایستاده‌ای.",
  },
  {
    title: "دستاوردها",
    text: "برای هر قدم، یک نشان می‌گیری.",
  },
  {
    title: "ادامهٔ درس",
    text: "از همان مرحله‌ای که ماندی، ادامه بده.",
  },
];

function Card({ item, main }: { item: Capability; main?: boolean }) {
  return (
    <article className={`${styles.card} ${main ? styles.cardMain : ""}`}>
      <div className={styles.media} aria-hidden="true">
        {item.image ? (
          <Image src={item.image} alt="" fill sizes="360px" />
        ) : null}
      </div>
      <h3 className={styles.cardTitle}>{item.title}</h3>
      <p className={styles.cardText}>{item.text}</p>
    </article>
  );
}

type ColumnProps = {
  items: Capability[];
  main?: boolean;
  /** مدت یک دور کامل؛ عدد بزرگ‌تر یعنی حرکت آرام‌تر. */
  speed: number;
  /** ستون وسط به سمت بالا می‌رود و ستون‌های کناری به سمت پایین. */
  direction: "up" | "down";
  label: string;
};

function Column({ items, main, speed, direction, label }: ColumnProps) {
  /* دو نسخه از همان فهرست؛ نسخهٔ دوم فقط برای بستن حلقه است و از دید
     screen reader پنهان می‌ماند. */
  const copies = [0, 1];

  return (
    <div
      className={`${styles.column} ${main ? styles.columnMain : ""}`}
      aria-label={label}
      role="group"
    >
      <div
        className={`${styles.track} ${direction === "up" ? styles.rise : styles.fall}`}
        style={{ "--duration": `${speed}s` } as CSSProperties}
      >
        {copies.map((copy) => (
          <div
            key={copy}
            className={`${styles.group} ${copy === 1 ? styles.duplicate : ""}`}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item) => (
              <Card key={item.title} item={item} main={main} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className={styles.capabilities}
      aria-labelledby="capabilities-title"
    >
      <Reveal className={styles.head}>
        <h2 id="capabilities-title" className={styles.title}>
          هر قدم یادگیری، <span className={styles.accent}>با لئو</span>
        </h2>
        <p className={styles.subtitle}>
          از انتخاب موقعیت تا حرف زدن با لئو؛ هر کارت، یک کار واقعی در اپ است.
        </p>
      </Reveal>

      <div className={styles.board}>
        <Column
          items={tools}
          speed={68}
          direction="down"
          label="ابزارهای همراه"
        />
        <Column
          items={main}
          main
          speed={52}
          direction="up"
          label="قابلیت‌های اصلی درس"
        />
        <Column
          items={support}
          speed={62}
          direction="down"
          label="پیشرفت و پشتیبانی"
        />
      </div>
    </section>
  );
}
