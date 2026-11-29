import { Reveal } from "@/components/ui/Reveal";
import styles from "./Why.module.css";

const points = [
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

const numbers = ["۰۱", "۰۲", "۰۳", "۰۴"];

export function Why() {
  return (
    <section id="features" className={styles.why} aria-labelledby="why-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="why-title" className={styles.title}>
            کلی کتاب خوندی
            <br />
            و هنوز <span className={styles.mark}>نمی‌تونی حرف بزنی؟</span>
          </h2>
        </Reveal>

        {/* یک جملهٔ واقعی، نیمه‌تمام — جای خالی‌ها با hover پر می‌شوند. */}
        <Reveal className={styles.bubble} delay={80}>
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
          </p>
        </Reveal>

        <ol className={styles.points}>
          {points.map((point, index) => (
            <li key={point.title} className={styles.point}>
              <span className={styles.pointNum} aria-hidden="true">
                {numbers[index]}
              </span>
              <h3 className={styles.pointTitle}>{point.title}</h3>
              <p className={styles.pointText}>{point.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
