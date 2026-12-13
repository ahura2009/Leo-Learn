import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — سه پلن Free / Plus / Max، همه ماهانه. پلن‌ها از همان منبع اپ
   (`lib/plans`) می‌آیند تا لندینگ و صفحهٔ اشتراک یک قیمت و یک فهرست
   امکانات داشته باشند.

   طرح: هیچ آیکون، نشان یا برچسبی. فقط نام، یک خط توضیح، عدد، و سه خط
   امکان. هویت هر پلن از رنگ همان یک لایه می‌آید: Free بی‌رنگ، Plus طلایی،
   Max بنفشِ سیاه. */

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
        <p className={styles.lead}>
          ماهانه، بدون تعهد بلندمدت.
        </p>
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => {
          const isFree = plan.id === "free";

          return (
            <Reveal key={plan.id} delay={index * 80}>
              <article className={`${styles.card} ${styles[plan.tone]}`}>
                <header className={styles.cardHead}>
                  <h3 className={styles.planName} dir="ltr">
                    {plan.name}
                  </h3>
                  <p className={styles.tagline}>{plan.tagline}</p>
                </header>

                <p className={styles.price}>
                  <span className={styles.priceNum}>{plan.price}</span>
                  <span className={styles.unit}>تومان</span>
                </p>
                <p className={styles.period}>{plan.period}</p>

                <ul className={styles.features}>
                  {plan.features.map((feature) => (
                    <li key={feature} className={styles.feature}>
                      {feature}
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
        <p className={styles.footNote}>
          پرداخت آنلاین هنوز فعال نیست؛ تا آن روز Free همین حالا کار می‌کند و
          قیمت دو پلن دیگر فقط برای اطلاع است.
        </p>
      </Reveal>
    </section>
  );
}
