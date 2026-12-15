"use client";

import { useState } from "react";
import {
  Boxes,
  Check,
  ChevronDown,
  Coffee,
  Headset,
  Layers,
  Minus,
  Repeat2,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import {
  PLANS,
  PLAN_COMPARISON,
  PLAN_ORDER,
  type PlanTone,
} from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — سه پلن Free / Plus / Max، همه ماهانه. پلن‌ها از همان منبع اپ
   (`lib/plans`) می‌آیند تا لندینگ و صفحهٔ اشتراک یک قیمت و یک فهرست
   امکانات داشته باشند.

   طرح: هر پلن هویت خودش را دارد — Free آرام و بی‌رنگ، Plus با حاشیهٔ
   طلایی و دکمهٔ پر به‌عنوان پیشنهاد ما، Max سرمه‌ایِ تیره با جزئیات
   طلایی. امکانات آیکون دارند و سقف ابزارها به‌جای عدد، با نوار نمایش
   داده می‌شود؛ چون سقف عددیِ ثابتی در کد اپ تعریف نشده، هیچ عددی
   از خودمان نمی‌گذاریم. «همهٔ امکانات» همان جدول مقایسهٔ واقعی اپ است. */

type FeatureVisual = {
  icon: LucideIcon;
  /** فقط ابزارها سقف دارند؛ مقدارش نوعِ نوار است، نه یک عدد */
  meter?: "capped" | "uncapped";
};

const FEATURE_VISUALS: Record<string, FeatureVisual> = {
  "درس کافه": { icon: Coffee },
  "مرور واژه‌ها": { icon: Repeat2 },
  "سناریوهای بیشتر": { icon: Layers },
  "سناریوهای تازه، زودتر": { icon: Rocket },
  "ابزارها با سقف ماهانه": { icon: Boxes, meter: "capped" },
  "ابزارها بدون سقف": { icon: Boxes, meter: "uncapped" },
  "پشتیبانی مستقیم": { icon: Headset },
  "پشتیبانی با اولویت": { icon: Headset },
};

/* ردیف اول جدول مقایسه قیمت است و بالای کارت دیده می‌شود؛ بقیهٔ ردیف‌ها
   جزئیات کامل همان پلن‌اند. */
const DETAIL_ROWS = PLAN_COMPARISON.slice(1);

const BADGES: Partial<Record<PlanTone, string>> = { plus: "پیشنهاد ما" };

export function Pricing() {
  const [openPlan, setOpenPlan] = useState<string | null>(null);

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
        <p className={styles.lead}>ماهانه، بدون تعهد بلندمدت.</p>
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => {
          const isFree = plan.id === "free";
          const isOpen = openPlan === plan.id;
          const badge = BADGES[plan.tone];
          const column = PLAN_ORDER.indexOf(plan.tone);
          const detailsId = `plan-details-${plan.id}`;

          return (
            <Reveal
              key={plan.id}
              delay={index * 80}
              className={plan.tone === "plus" ? styles.plusSlot : undefined}
            >
              <article className={`${styles.card} ${styles[plan.tone]}`}>
                {badge ? <span className={styles.badge}>{badge}</span> : null}

                <header className={styles.cardHead}>
                  <div className={styles.nameRow}>
                    <h3 className={styles.planName} dir="ltr">
                      {plan.name}
                    </h3>
                  </div>
                  <p className={styles.tagline}>{plan.tagline}</p>
                </header>

                <p className={styles.price}>
                  <span className={styles.priceNum}>{plan.price}</span>
                  <span className={styles.unit}>تومان</span>
                </p>
                <p className={styles.period}>
                  <span>{plan.period}</span>
                  <span className={styles.sep} aria-hidden="true">
                    ·
                  </span>
                  <span>{plan.note}</span>
                </p>

                <hr className={styles.rule} />

                <ul className={styles.features}>
                  {plan.features.map((feature) => {
                    const visual = FEATURE_VISUALS[feature];
                    const Icon = visual?.icon ?? Check;

                    return (
                      <li key={feature} className={styles.feature}>
                        <span className={styles.featureIcon} aria-hidden="true">
                          <Icon size={17} strokeWidth={1.8} />
                        </span>
                        <span className={styles.featureBody}>
                          <span className={styles.featureText}>{feature}</span>
                          {visual?.meter ? (
                            <span
                              className={styles.meter}
                              data-kind={visual.meter}
                              aria-hidden="true"
                            >
                              <span className={styles.meterTrack}>
                                <span className={styles.meterFill} />
                              </span>
                            </span>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className={styles.details}>
                  <button
                    type="button"
                    className={styles.more}
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                    onClick={() => setOpenPlan(isOpen ? null : plan.id)}
                  >
                    <span>
                      {isOpen ? "بستن جزئیات" : "مشاهده همهٔ امکانات"}
                    </span>
                    <ChevronDown
                      size={16}
                      strokeWidth={2}
                      className={styles.moreChevron}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={styles.collapse}
                    data-open={isOpen ? "true" : undefined}
                    aria-hidden={isOpen ? undefined : true}
                  >
                    <div className={styles.collapseInner}>
                      <ul id={detailsId} className={styles.detailList}>
                        {DETAIL_ROWS.map((row) => {
                          const value = row.values[column];
                          const isMissing = value === "—";
                          const isIncluded = value === "دارد";

                          return (
                            <li key={row.label} className={styles.detailRow}>
                              <span className={styles.detailLabel}>
                                {row.label}
                              </span>
                              <span
                                className={styles.detailValue}
                                data-off={isMissing ? "true" : undefined}
                              >
                                {isMissing || isIncluded ? (
                                  isIncluded ? (
                                    <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                                  ) : (
                                    <Minus size={14} strokeWidth={2.4} aria-hidden="true" />
                                  )
                                ) : null}
                                {isMissing ? "ندارد" : value}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>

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
