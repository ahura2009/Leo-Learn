import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — بدون ثبت‌نام و بدون ترک صفحه دیده می‌شود.
   پلن رایگان همین حالا قابل استفاده است؛ پلن‌های پرداختی تا فعال‌شدن
   پرداخت آنلاین «به‌زودی» می‌مانند تا ادعای نادرست نباشد. */

const free = PLANS.find((plan) => plan.id === "free");
const monthly = PLANS.find((plan) => plan.id === "monthly");

function Check() {
  return (
    <svg
      width="15"
      height="15"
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
  );
}

export function Pricing() {
  if (!free || !monthly) return null;

  return (
    <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
      <Reveal className={styles.head}>
        <h2 id="pricing-title" className={styles.title}>
          قیمت‌ها، بدون پیچیدگی
        </h2>
        <p className={styles.lead}>
          الان همهٔ چیزی که منتشر شده رایگان است. اشتراک وقتی پرداخت آنلاین
          باز شود فعال می‌شود.
        </p>
      </Reveal>

      <div className={styles.grid}>
        <Reveal>
          <article className={`${styles.card} ${styles.cardFree}`}>
            <header className={styles.cardHead}>
              <h3 className={styles.planName}>{free.name}</h3>
              <p className={styles.price}>
                <span className={styles.priceNum}>{free.price}</span>
                <span className={styles.unit}>تومان</span>
              </p>
              <p className={styles.period}>{free.period}</p>
            </header>

            <ul className={styles.features}>
              {free.features.map((feature) => (
                <li key={feature} className={styles.feature}>
                  <Check />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <CtaLink href={SITE.demoHref} className={styles.cta} where="pricing">
              {SITE.cta}
            </CtaLink>
          </article>
        </Reveal>

        <Reveal delay={90}>
          <article className={`${styles.card} ${styles.cardPaid}`}>
            <header className={styles.cardHead}>
              <div className={styles.nameRow}>
                <h3 className={styles.planName}>{monthly.name}</h3>
                <span className={styles.soon}>به‌زودی</span>
              </div>
              <p className={styles.price}>
                <span className={styles.priceNum}>{monthly.price}</span>
                <span className={styles.unit}>تومان</span>
              </p>
              <p className={styles.period}>{monthly.period}</p>
            </header>

            <ul className={styles.features}>
              {monthly.features.map((feature) => (
                <li key={feature} className={styles.feature}>
                  <Check />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <p className={styles.note}>
              پرداخت آنلاین هنوز فعال نیست؛ همین‌که باز شود، از همین‌جا اعلام
              می‌کنیم.
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
