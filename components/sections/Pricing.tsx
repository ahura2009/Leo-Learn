import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — سه پلن Free / Plus / Max، همه ماهانه. پلن‌ها از همان منبع اپ
   (`lib/plans`) می‌آیند.

   طرح: هر پلن هویت خودش را دارد — Free آرام و بی‌رنگ، Plus با حاشیهٔ
   طلایی و دکمهٔ پر به‌عنوان پیشنهاد ما، Max سرمه‌ایِ تیره با حاشیهٔ
   طلایی. کارت‌ها فقط نام، قیمت، فهرست امکانات و دکمه را دارند؛ بدون
   نشان کنار نام، بدون خط توضیح زیر نام و قیمت و بدون «مشاهدهٔ همهٔ
   امکانات». زیر کارت‌ها فقط متنِ لینک‌مانند «مقایسهٔ پلن‌ها» نشسته؛
   صفحهٔ مقایسه هنوز ساخته نشده است. */

const BADGES: Partial<Record<string, string>> = { plus: "پیشنهاد ما" };

export function Pricing() {
  return (
    <section
      id="pricing"
      className={styles.pricing}
      aria-labelledby="pricing-title"
    >
      <Reveal className={styles.head}>
        <h2 id="pricing-title" className={styles.title}>
          اشتراک‌ها
        </h2>
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => {
          const isFree = plan.id === "free";
          const badge = BADGES[plan.id];

          return (
            <Reveal
              key={plan.id}
              delay={index * 80}
              className={plan.tone === "plus" ? styles.plusSlot : undefined}
            >
              <article className={`${styles.card} ${styles[plan.tone]}`}>
                {badge ? <span className={styles.badge}>{badge}</span> : null}

                <header className={styles.cardHead}>
                  <h3 className={styles.planName} dir="ltr">
                    {plan.name}
                  </h3>
                </header>

                <p className={styles.price}>
                  <span className={styles.priceNum}>{plan.price}</span>
                  <span className={styles.unit}>تومان</span>
                </p>

                <hr className={styles.rule} />

                <ul className={styles.features}>
                  {plan.features.map((feature) => (
                    <li key={feature} className={styles.feature}>
                      <span className={styles.featureIcon} aria-hidden="true">
                        <Check size={17} strokeWidth={2.2} />
                      </span>
                      <span className={styles.featureBody}>
                        <span className={styles.featureTitle}>
                          <span className={styles.featureText}>{feature}</span>
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <CtaLink
                  href={isFree ? SITE.demoHref : "/App/subscription"}
                  className={styles.cta}
                  where={`pricing-${plan.id}`}
                >
                  {isFree ? "شروع رایگان" : "انتخاب پلن"}
                </CtaLink>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className={styles.footNoteWrap}>
        <span className={styles.compareLink}>مقایسهٔ پلن‌ها</span>
      </Reveal>
    </section>
  );
}
