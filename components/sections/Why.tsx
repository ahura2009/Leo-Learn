import { Reveal } from "@/components/ui/Reveal";
import styles from "./Why.module.css";

/* دغدغه‌ها — فقط عنوان، بدون توضیح. راه‌حلشان در بلوک پایین می‌آید. */
const concerns = [
  { num: "۰۱", title: "مسیر یادگیری" },
  { num: "۰۲", title: "فضای امن" },
  { num: "۰۳", title: "پارتنر زبان" },
  { num: "۰۴", title: "استفاده از", latin: "English" },
];

/* راه‌حل‌ها — کوتاه، و هر کدام با شماره به دغدغهٔ خودش وصل است. */
const solutions = [
  {
    num: "۰۱",
    concern: "مسیر یادگیری",
    text: "یک موقعیت واقعی، قدم‌به‌قدم؛ می‌دانی امروز چه تمرین کنی.",
  },
  {
    num: "۰۲",
    concern: "فضای امن",
    text: "هیچ‌کس قضاوتت نمی‌کند؛ راحت غلط بگو و ادامه بده.",
  },
  {
    num: "۰۳",
    concern: "پارتنر زبان",
    text: "توی هر درس، لئو طرف مقابلِ گفت‌وگوست و جوابت را می‌گیرد.",
  },
  {
    num: "۰۴",
    concern: "استفاده از English",
    text: "از دقیقهٔ اول انگلیسی می‌شنوی و با جملهٔ انگلیسی جواب می‌دهی.",
  },
];

export function Why() {
  return (
    <section id="features" className={styles.why} aria-labelledby="why-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="why-title" className={styles.title}>
            دغدغه‌های هر <span className={styles.mark}>زبان‌آموز</span>
          </h2>
        </Reveal>

        {/* چهار دغدغه، فقط عنوان — مثل یک فهرست، نه کارت‌های توضیح‌دار */}
        <ol className={styles.concerns}>
          {concerns.map((item, index) => (
            <li key={item.title}>
              <Reveal className={styles.concern} delay={index * 90}>
                <span className={styles.concernNum} aria-hidden="true">
                  {item.num}
                </span>
                <h3 className={styles.concernTitle}>
                  {item.title}
                  {item.latin ? (
                    <>
                      {" "}
                      <span className={styles.latin} dir="ltr" lang="en">
                        {item.latin}
                      </span>
                    </>
                  ) : null}
                </h3>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* بلوک راه‌حل: تیتر در سمت راست، چهار جواب کوتاه در سمت چپ */}
        <Reveal className={styles.solution} delay={80}>
          <div className={styles.solutionHead}>
            <span className={styles.eyebrow}>راه‌حل</span>
            <h3 className={styles.solutionTitle}>
              راه‌حل Leo Lern
              <br />
              چیست؟
            </h3>
            <p className={styles.solutionLead}>
              هر دغدغه، یک جواب ساده — نه وعدهٔ بزرگ.
            </p>
          </div>

          <ul className={styles.solutionList}>
            {solutions.map((item) => (
              <li key={item.num} className={styles.solutionItem}>
                <span className={styles.solutionNum} aria-hidden="true">
                  {item.num}
                </span>
                <div>
                  <p className={styles.solutionLabel}>{item.concern}</p>
                  <p className={styles.solutionText}>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
