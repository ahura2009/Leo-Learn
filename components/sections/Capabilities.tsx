import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Capabilities.module.css";

/* سه ستون کارت که خودکار و عمودی حرکت می‌کنند.
   ستون وسط قابلیت‌های اصلی درس است و مثل ریلز، هر بار یک کارت را
   نشان می‌دهد؛ دو ستون کناری ابزارهایی که کنارِ یادگیری می‌نشینند و
   پیوسته بالا می‌روند. هر کارت یک قاب تصویر دارد؛ تا وقتی تصویر
   نهایی آماده نشود، قاب خالی می‌ماند. */

type Capability = {
  title: string;
  /** تصویر کارت؛ نبودنش یعنی قاب فعلاً خالی است. */
  image?: string;
};

const main: Capability[] = [
  { title: "انتخاب موقعیت" },
  { title: "گوش دادن" },
  { title: "انتخاب جمله" },
  { title: "ساختن جمله" },
  { title: "گفت‌وگو با لئو" },
];

const tools: Capability[] = [
  { title: "بررسی متن" },
  { title: "دیکشنری" },
  { title: "فلش‌کارت" },
  { title: "تلفظ" },
  { title: "مرور فاصله‌دار" },
];

const support: Capability[] = [
  { title: "دفتر واژه" },
  { title: "گرامر" },
  { title: "پیشرفت" },
  { title: "دستاوردها" },
  { title: "ادامهٔ درس" },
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
    </article>
  );
}

type ColumnProps = {
  items: Capability[];
  main?: boolean;
  /** ستون وسط: کارت‌ها یکی‌یکی با حرکت آرام-تند-آرام جابه‌جا می‌شوند. */
  reel?: boolean;
  /** مدت یک دور کامل ستون‌های پیوسته؛ عدد بزرگ‌تر یعنی حرکت آرام‌تر. */
  speed?: number;
  /** ستون‌های کناری به سمت پایین می‌روند. */
  direction?: "up" | "down";
  label: string;
};

function Column({
  items,
  main,
  reel,
  speed = 60,
  direction = "down",
  label,
}: ColumnProps) {
  /* دو نسخه از همان فهرست؛ نسخهٔ دوم فقط برای بستن حلقه است و از دید
     screen reader پنهان می‌ماند. */
  const copies = [0, 1];

  const trackClass = reel
    ? styles.reel
    : direction === "up"
      ? styles.rise
      : styles.fall;

  return (
    <div
      className={`${styles.column} ${main ? styles.columnMain : ""}`}
      aria-label={label}
      role="group"
    >
      <div
        className={`${styles.track} ${trackClass}`}
        style={reel ? undefined : ({ "--duration": `${speed}s` } as CSSProperties)}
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
          reel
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
