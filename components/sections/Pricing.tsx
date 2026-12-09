import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS, FOUNDERS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — پلن‌ها از همان منبع اپ (`lib/plans`) می‌آیند تا لندینگ و
   صفحهٔ اشتراک یک قیمت و یک فهرست امکانات داشته باشند. */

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

function CrownIcon() {
  return (
    <svg
      width="22"
      height="22"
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

function PersonIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.4" />
      <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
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

/* فقط یادداشت‌های صرفه‌جویی نمایش داده می‌شوند؛ بقیه متن‌های داخلی اپ‌اند. */
const savingsOf = (note: string) => (note.includes("صرفه‌جویی") ? note : null);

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
          const savings = savingsOf(plan.note);
          const isFree = plan.id === "free";

          return (
            <Reveal key={plan.id} delay={index * 70}>
              <article
                className={`${styles.card} ${isFree ? styles.cardFree : ""}`}
              >
                <header className={styles.cardHead}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <p className={styles.price}>
                    <span className={styles.priceNum}>{plan.price}</span>
                    <span className={styles.unit}>تومان</span>
                  </p>
                  {savings ? (
                    <p className={styles.savings}>{savings}</p>
                  ) : null}
                </header>

                <FeatureList items={plan.features} />

                <CtaLink
                  href={isFree ? SITE.demoHref : "/App/subscription"}
                  className={`${styles.cta} ${
                    isFree ? "" : styles.ctaGhost
                  }`}
                  where={`pricing-${plan.id}`}
                >
                  {isFree ? SITE.cta : "انتخاب پلن"}
                </CtaLink>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* ---------- بنیان‌گذاران ---------- */}
      <Reveal className={styles.founders}>
        <div className={styles.foundersInfo}>
          <h3 className={styles.foundersTitle}>
            یک‌بار بخر،
            <br />
            همیشه داشته باش.
          </h3>
          <p className={styles.foundersText}>
            یک پرداخت یک‌باره، بدون تمدید: دسترسی مادام‌العمر به همهٔ نسخه‌های
            لئولرن. این پلن فقط برای ۱۰۰ نفر اول باز است.
          </p>

          <CtaLink
            href="/App/subscription"
            className={styles.foundersCta}
            where="pricing-founders"
          >
            بنیان‌گذار شو
          </CtaLink>
        </div>

        <article className={styles.foundersCard}>
          <div className={styles.medal} aria-hidden="true">
            <CrownIcon />
          </div>
          <h4 className={styles.foundersName}>{FOUNDERS.name}</h4>
          <p className={styles.foundersPrice}>
            <span className={styles.foundersNum}>{FOUNDERS.price}</span>
            <span className={styles.unit}>تومان</span>
          </p>
          <span className={styles.foundersTag}>
            <PersonIcon />
            محدود به ۱۰۰ نفر
          </span>

          <FeatureList items={FOUNDERS.features} />
        </article>
      </Reveal>
    </section>
  );
}
