"use client";

import { useState } from "react";
import {
  Boxes,
  Check,
  ChevronDown,
  Coffee,
  Crown,
  Headset,
  Layers,
  Minus,
  Repeat2,
  Rocket,
  Sprout,
  Star,
  Video,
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
   زرد و دکمهٔ سرمه‌ایِ Primary به‌عنوان پیشنهاد ما، Max بنفشِ عمیق با
   قاب و جزئیات بنفش. هر امکان یک خط توضیح کوتاه دارد که از `docs/truth.md`
   می‌آید. «همهٔ امکانات» همان جدول مقایسهٔ واقعی اپ است. */

type FeatureVisual = {
  icon: LucideIcon;
  /** یک خط توضیح زیر عنوان امکان — همه از قابلیت‌های واقعی محصول */
  hint: string;
  /** امکان شاخص پلن که جدا برجسته می‌شود */
  star?: boolean;
};

const FEATURE_VISUALS: Record<string, FeatureVisual> = {
  "گفت‌وگوی تصویری با لئو": {
    icon: Video,
    hint: "فقط در پلن Max",
    star: true,
  },
  "درس کافه": {
    icon: Coffee,
    hint: "۵ مرحله، حدود ۱۱ دقیقه، بازخورد فارسی",
  },
  "ابزارها با سقف ماهانه": {
    icon: Boxes,
    hint: "بررسی متن، دیکشنری، فلش‌کارت و تلفظ",
  },
  "ابزارها بدون سقف": {
    icon: Boxes,
    hint: "بررسی متن، دیکشنری، فلش‌کارت و تلفظ",
  },
  "مرور واژه‌ها": {
    icon: Repeat2,
    hint: "مرور فاصله‌دار تا واژه‌ها در ذهنت بمانند",
  },
  "سناریوهای بیشتر": {
    icon: Layers,
    hint: "موقعیت‌های بیشتری برای تمرین",
  },
  "سناریوهای تازه، زودتر": {
    icon: Rocket,
    hint: "هر سناریوی جدید، اول دست تو",
  },
  "پشتیبانی مستقیم": {
    icon: Headset,
    hint: "جواب مستقیم از تیم",
  },
  "پشتیبانی با اولویت": {
    icon: Headset,
    hint: "جواب از تیم، پیش از بقیه",
  },
};

const PLAN_ICONS: Record<PlanTone, LucideIcon> = {
  free: Sprout,
  plus: Star,
  max: Crown,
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
      </Reveal>

      <div className={styles.grid}>
        {PLANS.map((plan, index) => {
          const isFree = plan.id === "free";
          const isOpen = openPlan === plan.id;
          const badge = BADGES[plan.tone];
          const PlanIcon = PLAN_ICONS[plan.tone];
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
                    <span className={styles.emblem} aria-hidden="true">
                      <PlanIcon size={19} strokeWidth={1.9} />
                    </span>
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
                      <li
                        key={feature}
                        className={`${styles.feature}${
                          visual?.star ? ` ${styles.featureStar}` : ""
                        }`}
                      >
                        <span className={styles.featureIcon} aria-hidden="true">
                          <Icon size={17} strokeWidth={1.8} />
                        </span>
                        <span className={styles.featureBody}>
                          <span className={styles.featureTitle}>
                            <span className={styles.featureText}>{feature}</span>
                            {visual?.star ? (
                              <span className={styles.starTag}>ویژه</span>
                            ) : null}
                          </span>
                          {visual?.hint ? (
                            <span className={styles.featureHint}>
                              {visual.hint}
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
