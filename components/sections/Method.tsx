import { Reveal } from "@/components/ui/Reveal";
import styles from "./Method.module.css";

/* متد SRC — هر گام یک حرف، بدون تصویر */
const steps = [
  {
    letter: "S",
    term: "Situation",
    index: "۰۱",
    title: "موقعیت را انتخاب کن",
    question: "از سفارش در کافه شروع کن؛ موقعیت‌های بعدی یکی‌یکی اضافه می‌شوند.",
  },
  {
    letter: "R",
    term: "Real",
    index: "۰۲",
    title: "با لئو تمرین کن",
    question: "گوش کن، جمله را از تکه‌ها بساز و در گفت‌وگو جواب بده.",
  },
  {
    letter: "C",
    term: "Context",
    index: "۰۳",
    title: "بازخورد بگیر و مرور کن",
    question: "نکتهٔ فارسی روی پاسخ، تکرار همان مرحله، و واژه‌ها در صف مرور.",
  },
];

export function Method() {
  return (
    <section id="how" className={styles.method} aria-labelledby="method-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="method-title" className={styles.title}>
            متد <span dir="ltr">SRC</span>
          </h2>
        </Reveal>

        <div className={styles.cards}>
          {steps.map((step, index) => (
            <Reveal key={step.letter} delay={index * 120}>
              <article className={styles.card}>
                <div className={styles.frame} aria-hidden="true">
                  <span className={styles.index}>{step.index}</span>
                  <span className={styles.letter}>{step.letter}</span>
                  <span className={styles.term}>{step.term}</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.cardQuestion}>{step.question}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
