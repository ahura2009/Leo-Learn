import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Method.module.css";

const steps = [
  {
    title: 'موقعیت را انتخاب کن',
    question: 'از سفارش در کافه شروع کن؛ موقعیت‌های بعدی یکی‌یکی اضافه می‌شوند.',
    photo: '/images/SRC/situation.webp',
    alt: 'گارسون کافه در حال گرفتن سفارش',
  },
  {
    title: 'با لئو تمرین کن',
    question: 'گوش کن، جمله را از تکه‌ها بساز و در گفت‌وگو جواب بده.',
    photo: '/images/SRC/real.webp',
    alt: 'نمای نزدیک دو نفر در حال گفت‌وگوی طبیعی',
  },
  {
    title: 'بازخورد بگیر و مرور کن',
    question: 'نکتهٔ فارسی روی پاسخ، تکرار همان مرحله، و واژه‌ها در صف مرور.',
    photo: '/images/SRC/context.webp',
    alt: 'سلام دوستانه در برابر احوال‌پرسی رسمی',
  },
];

export function Method() {
  return (
    <section id="how" className={styles.method} aria-labelledby="method-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="method-title" className={styles.title}>
            یک درس، سه گام
          </h2>
        </Reveal>

        <div className={styles.cards}>
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 120}>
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
