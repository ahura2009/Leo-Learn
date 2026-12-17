import {
  BatteryCharging,
  BookOpen,
  Check,
  CheckCheck,
  Crown,
  Gift,
  Infinity as InfinityIcon,
  Library,
  Medal,
  Palette,
  PlayCircle,
  RefreshCw,
  Trophy,
  Users,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { PLANS } from "@/lib/plans";
import { SITE } from "@/lib/site";
import styles from "./Pricing.module.css";

/* قیمت — سه پلن Free / Plus / Max، همه ماهانه. پلن‌ها از همان منبع اپ
   (`lib/plans`) می‌آیند.

   طرح: هر پلن هویت خودش را دارد — Free آرام و بی‌رنگ، Plus با حاشیهٔ
   طلایی و دکمهٔ پر به‌عنوان پیشنهاد ما، Max بنفشِ مشکی با حاشیه و
   جزئیات بنفش. کارت‌ها فقط نام، قیمت، فهرست امکانات و دکمه را دارند؛
   هر امکان آیکون مرتبط خودش را دارد. زیر کارت‌ها فقط متنِ لینک‌مانند
   «مقایسهٔ پلن‌ها» نشسته؛ صفحهٔ مقایسه هنوز ساخته نشده است. */

const BADGES: Partial<Record<string, string>> = { plus: "پیشنهاد ما" };

/* آیکون هر امکان؛ کلیدها همان متن‌های فهرست `lib/plans` هستند */
const FEATURE_ICONS: Record<string, LucideIcon> = {
  "فصل اول": BookOpen,
  "رقابت در لیگ": Trophy,
  "پر شدن نیرو در ۴۸ ساعت": Zap,
  "تمامی فصل‌ها": Library,
  "تشکیل باشگاه": Users,
  "شخصی‌سازی پروفایل": Palette,
  "تمامی امکانات Free": CheckCheck,
  "شرکت در لیگ جاودانگان": Medal,
  "پر شدن نیرو در ۱۲ ساعت": BatteryCharging,
  "تماشای قسمت‌های قبلی": PlayCircle,
  "گفت‌وگوی تصویری": Video,
  "نیروی بی‌نهایت": InfinityIcon,
  "مرور شخصی‌سازی‌شده": RefreshCw,
  "بونوس‌های ویژه": Gift,
  "تشکیل باشگاه جاودانگان": Crown,
};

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
                  {plan.features.map((feature) => {
                    const Icon = FEATURE_ICONS[feature] ?? Check;

                    return (
                      <li key={feature} className={styles.feature}>
                        <span className={styles.featureIcon} aria-hidden="true">
                          <Icon size={18} strokeWidth={1.9} />
                        </span>
                        <span className={styles.featureBody}>
                          <span className={styles.featureTitle}>
                            <span className={styles.featureText}>{feature}</span>
                          </span>
                        </span>
                      </li>
                    );
                  })}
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
