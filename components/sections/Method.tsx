import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Method.module.css";

const steps = [
  {
    letter: "S",
    title: "موقعیت",
    question: "کجا هستم؟",
    text: "یه موقعیت واقعی رو بردار: سفارش غذا، آشنایی با یه آدم تازه، مصاحبهٔ کاری. دقیقاً می‌دونی همین‌جا باید چی بگی.",
    photo: "/images/SRC/situation.webp",
    alt: "گارسون کافه در حال گرفتن سفارش",
  },
  {
    letter: "R",
    title: "واقعی",
    question: "در زندگی واقعی چه می‌شود؟",
    text: "به‌جای دیالوگ‌های کتابی، انگلیسیِ طبیعی می‌بینی: اصطلاح‌هایی که مردم واقعاً می‌گن و همون لحن کوچه و بازار.",
    photo: "/images/SRC/real.webp",
    alt: "نمای نزدیک دو نفر در حال گفت‌وگوی طبیعی",
  },
  {
    letter: "C",
    title: "زمینه",
    question: "کِی و کجا به کارش می‌برم؟",
    text: "یاد می‌گیری هر جمله کجا و با کی درست درمیاد. «چه خبر؟» برای دوست، «چطور هستید؟» برای محیط رسمی.",
    photo: "/images/SRC/context.webp",
    alt: "سلام دوستانه در برابر احوال‌پرسی رسمی",
  },
];

export function Method() {
  return (
    <section id="how" className={styles.method} aria-labelledby="method-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className={styles.badge}>روش لئو</span>

          <h2 id="method-title" className={styles.title}>
            روش سه‌قدمی <span>SRC</span> با لئو
          </h2>

          <p className={styles.subtitle}>
            روش‌های قدیمی از گرامر شروع می‌کنن. SRC از موقعیت شروع می‌کنه: موقعیتی که توش گیر می‌کنی، جمله‌ای که واقعاً گفته می‌شه، و زمینه‌ای که اون جمله رو درست می‌کنه.
          </p>
        </Reveal>

        <div className={styles.cards}>
          {steps.map((step, index) => (
            <Reveal key={step.letter} delay={index * 120}>
              <article className={styles.card}>
                <div className={styles.frame}>
                  <Image
                    src={assetPath(step.photo)}
                    alt={step.alt}
                    width={800}
                    height={600}
                    sizes="(max-width: 900px) 90vw, 400px"
                    className={styles.frameImage}
                  />
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.cardQuestion}>{step.question}</p>
                  <p className={styles.cardText}>{step.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
