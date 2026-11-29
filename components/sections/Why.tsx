import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Why.module.css";

const notes = [
  {
    title: "از دانستن تا گفتن",
    text: "جمله‌ای که بلدی باید از دهن بیرون بیاد.",
  },
  {
    title: "فرصت تمرین",
    text: "همیشه کسی نیست که یه ربع باهات انگلیسی حرف بزنه.",
  },
  {
    title: "فضای امن",
    text: "اینجا کسی قضاوتت نمی‌کنه؛ راحت غلط بگو.",
  },
  {
    title: "مسیر روشن",
    text: "می‌دونی امروز چی تمرین کنی و بعدش سراغ چی بری.",
  },
];

// قفسهٔ کتاب — چیزی که خوانده‌ایم، ولی به جمله تبدیل نمی‌شود
const books = [
  { label: "گرامر", height: 168, width: 42 },
  { label: "لغت", height: 140, width: 36 },
  { label: "داستان", height: 188, width: 46, gold: true },
  { label: "لیسنینگ", height: 130, width: 36 },
  { label: "تست", height: 156, width: 38 },
];

// شماره‌های فارسی، فقط برای تزیین ترتیب
const numbers = ["۰۱", "۰۲", "۰۳", "۰۴"];

function Notes({ start }: { start: number }) {
  return (
    <ol className={styles.notes}>
      {notes.slice(start, start + 2).map((note, index) => (
        <li key={note.title} className={styles.note}>
          <span className={styles.noteNum} aria-hidden="true">
            {numbers[start + index]}
          </span>
          <div className={styles.noteBody}>
            <h3 className={styles.noteTitle}>{note.title}</h3>
            <p className={styles.noteText}>{note.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Why() {
  return (
    <section id="features" className={styles.why} aria-labelledby="why-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            قابلیت‌ها
          </span>

          <h2 id="why-title" className={styles.title}>
            کلی کتاب خوندی
            <br />
            و هنوز <span className={styles.mark}>نمی‌تونی حرف بزنی؟</span>
          </h2>

          <p className={styles.subtitle}>
            چهار چیزی که در تمرینِ حرف زدن تعیین‌کننده‌اند:
          </p>
        </Reveal>

        {/* صحنه: جملهٔ نیمه‌تمام بالای قفسهٔ کتاب‌ها، با سیمی که وصل نمی‌شود */}
        <div className={styles.stage}>
          <Reveal className={styles.noteCol} delay={120}>
            <Notes start={0} />
          </Reveal>

          <Reveal className={styles.artifact} delay={60}>
            <div className={styles.bubble}>
              <span className={styles.bubbleTag}>
                <span className={styles.pulse} aria-hidden="true" />
                چیزی که باید بگی
              </span>

              <p className={styles.line} dir="ltr" lang="en">
                &ldquo;I&rsquo;d like a{" "}
                <span className={styles.blank}>
                  <span className={styles.blankWord} aria-hidden="true">
                    coffee
                  </span>
                </span>{" "}
                and a{" "}
                <span className={styles.blank}>
                  <span className={styles.blankWord} aria-hidden="true">
                    muffin
                  </span>
                </span>
                .&rdquo;
              </p>

              <p className={styles.stall} dir="ltr" lang="en">
                uh… how do I say that?
                <span className={styles.caret} aria-hidden="true" />
              </p>
            </div>

            {/* سیم دوتکه — همان فاصلهٔ بین خواندن و گفتن */}
            <div className={styles.wire} aria-hidden="true">
              <span className={styles.seg} />
              <span className={styles.spark} />
              <span className={styles.seg} />
            </div>

            <div className={styles.shelfWrap}>
              <span className={styles.shelfLabel}>چیزی که خوندی</span>

              <div className={styles.shelf} aria-hidden="true">
                {books.map((book) => (
                  <span
                    key={book.label}
                    className={`${styles.book} ${
                      book.gold ? styles.bookGold : ""
                    }`}
                    style={
                      {
                        "--book-h": `${book.height}px`,
                        "--book-w": `${book.width}px`,
                      } as CSSProperties
                    }
                  >
                    <span className={styles.bookLabel}>{book.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className={styles.noteCol} delay={200}>
            <Notes start={2} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
