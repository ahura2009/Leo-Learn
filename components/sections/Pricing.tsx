import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — سه پلن Free / Plus / Max، همه ماهانه. پلن‌ها از همان منبع اپ
   (`lib/plans`) می‌آیند تا لندینگ و صفحهٔ اشتراک یک قیمت و یک فهرست
   امکانات داشته باشند. هر پلن طرح بصری خودش را دارد. */

function Check() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function FreeMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function PlusMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

function MaxMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8l4 3 5-6 5 6 4-3-2 10H5L3 8Z" />
      <path d="M5 21h14" />
    </svg>
  );
}

const MARKS = { free: FreeMark, plus: PlusMark, max: MaxMark } as const;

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
          ماهانه، بدون تعهد بلندمدت. از Free شروع کن؛ هر وقت خواستی به Plus یا
          Max برو.
        </p>
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => {
          const Mark = MARKS[plan.tone];
          const isFree = plan.id === "free";

          return (
            <Reveal key={plan.id} delay={index * 80}>
              <article className={`${styles.card} ${styles[plan.tone]}`}>
                <header className={styles.cardHead}>
                  <div className={styles.nameRow}>
                    <span className={styles.mark} aria-hidden="true">
                      <Mark />
                    </span>
                    <h3 className={styles.planName} dir="ltr">
                      {plan.name}
                    </h3>
                    {plan.badge ? (
                      <span className={styles.badge}>{plan.badge}</span>
                    ) : null}
                  </div>
                  <p className={styles.tagline}>{plan.tagline}</p>
                </header>

                <p className={styles.price}>
                  <span className={styles.priceNum}>{plan.price}</span>
                  <span className={styles.unit}>تومان</span>
                </p>
                <p className={styles.period}>{plan.period}</p>

                <FeatureList items={plan.features} />

                <CtaLink
                  href={isFree ? SITE.demoHref : "/App/subscription"}
                  className={`${styles.cta} ${styles[`${plan.tone}Cta`]}`}
                  where={`pricing-${plan.id}`}
                >
                  {isFree ? SITE.cta : "انتخاب پلن"}
                </CtaLink>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className={styles.footNoteWrap}>
        <p className={styles.footNote}>
          پرداخت آنلاین هنوز فعال نیست؛ تا آن روز پلن Free همین حالا کار
          می‌کند و قیمت Plus و Max فقط برای اطلاع است.
        </p>
      </Reveal>
    </section>
  );
}
