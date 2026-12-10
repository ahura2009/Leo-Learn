import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Why.module.css";

/* دردها — هر کدام یک جملهٔ آشنا، و همان‌جا راه‌حلش با لینک به بخشی که
   واقعاً دربارهٔ آن حرف می‌زند. جای فهرست بی‌توضیحِ قبلی را گرفته تا
   خواننده به‌جای شمردن قابلیت‌ها، خودش را در جمله‌ها ببیند. */

const pains = [
  {
    pain: "کلمه بلدم، ولی وقتِ حرف زدن قفل می‌کنم",
    answer: "یک موقعیت واقعی، قدم‌به‌قدم",
    href: "#path",
  },
  {
    pain: "از غلط گفتن می‌ترسم",
    answer: "فضای امن، بدون قضاوت",
    href: "#how",
  },
  {
    pain: "کسی نیست که باهام انگلیسی حرف بزنه",
    answer: "لئو طرفِ گفت‌وگوست",
    href: "#leo",
  },
];

export function Why() {
  return (
    <section id="features" className={styles.why} aria-labelledby="why-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="why-title" className={styles.title}>
            سه دردی که هر زبان‌آموز می‌شناسد
          </h2>
        </Reveal>

        <ul className={styles.cards}>
          {pains.map((item, index) => (
            <li key={item.pain}>
              <Reveal className={styles.card} delay={index * 90}>
                <h3 className={styles.pain}>{item.pain}</h3>
                <span className={styles.rule} aria-hidden="true" />
                <Link href={item.href} className={styles.answer}>
                  <span className={styles.answerLabel}>راه‌حل</span>
                  <span className={styles.answerLink}>{item.answer}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
