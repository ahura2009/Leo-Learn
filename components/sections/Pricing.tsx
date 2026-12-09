import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS, FOUNDERS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — پلن‌ها از همان منبع اپ (`lib/plans`) می‌آیند تا لندینگ و
   صفحهٔ اشتراک یک قیمت و یک فهرست امکانات داشته باشند. پلن‌های
   پرداختی تا فعال‌شدن پرداخت آنلاین «به‌زودی» می‌مانند. */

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

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className={styles.features}>
      {items.map((feature) => (
        <li key={feature} className={styles.feature}>
          <Check />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function Price({
  value,
  period,
  gold,
}: {
  value: string;
  period: string;
  gold?: boolean;
}) {
  return (
    <>
      <p className={`${styles.price} ${gold ? styles.priceGold : ""}`}>
        <span className={styles.priceNum}>{value}</span>
        <span className={styles.unit}>تومان</span>
      </p>
      <p className={styles.period}>{period}</p>
    </>
  );
}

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
          برای شروع رایگان است؛ وقتی جدی شدی، ماهانه، سه‌ماهه یا سالانه.
        </p>
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => (
          <Reveal key={plan.id} delay={index * 70}>
            <article
              className={`${styles.card} ${
                plan.available ? styles.cardFree : ""
              }`}
            >
              <header className={styles.cardHead}>
                <div className={styles.nameRow}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  {plan.available ? null : (
                    <span className={styles.soon}>به‌زودی</span>
                  )}
                </div>
                <Price
                  value={plan.price}
                  period={plan.period}
                  gold={plan.available}
                />
                <p className={styles.note}>{plan.note}</p>
              </header>

              <FeatureList items={plan.features} />

              {plan.available ? (
                <CtaLink
                  href={SITE.demoHref}
                  className={styles.cta}
                  where="pricing"
                >
                  {SITE.cta}
                </CtaLink>
              ) : (
                <span className={styles.ctaOff}>به‌زودی فعال می‌شود</span>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      {/* ---------- بنیان‌گذاران: پایین‌تر از پلن‌های معمول، با توضیح ---------- */}
      <Reveal className={styles.founders}>
        <div className={styles.foundersInfo}>
          <span className={styles.eyebrow}>پلن ویژه</span>
          <h3 className={styles.foundersTitle}>
            پلن بنیان‌گذاران
            <br />
            چیست؟
          </h3>
          <p className={styles.foundersText}>
            یک پرداخت یک‌باره به‌جای اشتراک ماهانه: دسترسی دائمی به نسخهٔ ۱
            لئولرن، بدون تمدید. این پلن فقط برای ۱۰۰ نفر اول باز است.
          </p>

          <ul className={styles.chips}>
            <li className={styles.chip}>یک‌بار برای همیشه</li>
            <li className={styles.chip}>۱۰۰ نفر اول</li>
            <li className={styles.chip}>نشان بنیان‌گذار</li>
          </ul>

          <p className={styles.foundersNote}>
            دسترسی دائمی به نسخهٔ ۱ است؛ نسخه‌های بعدی جداگانه قیمت‌گذاری
            می‌شوند.
          </p>
        </div>

        <article className={`${styles.card} ${styles.foundersCard}`}>
          <header className={styles.cardHead}>
            <div className={styles.nameRow}>
              <h3 className={styles.planName}>{FOUNDERS.name}</h3>
              <span className={styles.soon}>به‌زودی</span>
            </div>
            <Price value={FOUNDERS.price} period={FOUNDERS.period} gold />
            <p className={styles.note}>{FOUNDERS.note}</p>
          </header>

          <FeatureList items={FOUNDERS.features} />

          <span className={styles.ctaOff}>به‌زودی فعال می‌شود</span>
        </article>
      </Reveal>
    </section>
  );
}
