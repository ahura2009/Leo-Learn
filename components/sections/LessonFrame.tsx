import cafeOrderJson from "@/app/App/data/scenarios/cafe-order.json";
import type { Scenario } from "@/app/App/lib/types";
import styles from "./LessonFrame.module.css";

/* قاب درس در هیرو — محتوایش از همان فایل سناریوی واقعی می‌آید، پس با
   محصول ناهمخوان نمی‌شود. مرحلهٔ «انتخاب کن» انتخاب شده چون در یک نگاه
   نشان می‌دهد کاربر چه می‌کند و چه بازخوردی می‌گیرد. */

const cafeOrder = cafeOrderJson as unknown as Scenario;
const chooseStep = cafeOrder.steps.find((step) => step.type === "choose");

export function LessonFrame() {
  if (!chooseStep || chooseStep.type !== "choose") return null;

  return (
    <figure className={styles.frame} aria-label="نمونهٔ یک مرحلهٔ درس">
      <header className={styles.head}>
        <span className={styles.badge}>۲ از ۵ · انتخاب کن</span>
        <span className={styles.meta}>سفارش در کافه · A1</span>
      </header>

      <p className={styles.prompt}>{chooseStep.promptFa}</p>

      <ul className={styles.options}>
        {chooseStep.options.map((option, index) => {
          const isAnswer = index === chooseStep.answer;

          return (
            <li
              key={option}
              className={`${styles.option} ${
                isAnswer ? styles.optionCorrect : ""
              }`}
            >
              <span className={styles.optionText} dir="ltr">
                {option}
              </span>

              {isAnswer ? (
                <svg
                  className={styles.check}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : null}
            </li>
          );
        })}
      </ul>

      {chooseStep.noteFa ? (
        <figcaption className={styles.note}>
          <span className={styles.noteWho}>لئو</span>
          {chooseStep.noteFa}
        </figcaption>
      ) : null}
    </figure>
  );
}
