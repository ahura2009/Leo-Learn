import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import { scenarioMeta } from "@/app/App/lib/scenarios";
import { SITE } from "@/lib/site";
import { fa } from "@/lib/fa";
import styles from "./Scenarios.module.css";

/* کارت‌های سناریو از همان رجیستری اپ خوانده می‌شوند: عنوان، تصویر، سطح و
   وضعیت انتشار. فقط سناریوی آماده کلیک‌پذیر است و به درس نمایشی می‌رود؛
   بقیه «به‌زودی» می‌مانند تا هیچ لینک مرده‌ای روی صفحه نباشد. */

type Badge = "easy" | "medium" | "hard";

const levelBadge: Record<string, Badge> = {
  A1: "easy",
  A2: "easy",
  B1: "medium",
  B2: "hard",
  C1: "hard",
  C2: "hard",
};

const badgeLabel: Record<Badge, string> = {
  easy: "آسان",
  medium: "متوسط",
  hard: "پیشرفته",
};

const scenarios = scenarioMeta.map((item) => ({
  slug: item.slug,
  title: item.title,
  photo: item.photo,
  level: levelBadge[item.level] ?? "medium",
  available: item.available,
}));

const readyCount = scenarios.filter((item) => item.available).length;

export function Scenarios() {
  return (
    <section
      id="scenarios"
      className={styles.scenarios}
      aria-labelledby="scenarios-title"
    >
      <Reveal className={styles.head}>
        <h2 id="scenarios-title" className={styles.title}>
          قبل از موقعیت، تمرینش کن!
        </h2>
        <p className={styles.lead}>
          {fa(scenarios.length)} موقعیت در فهرست است؛ {fa(readyCount)} درس همین حالا
          آماده است و بقیه یکی‌یکی اضافه می‌شوند.
        </p>
      </Reveal>

      <div className={styles.carousel}>
        <div className={styles.track}>
          {/* فهرست دو بار پشت هم می‌آید تا حلقه بی‌پایان بدون پرش ببندد.
              نسخهٔ دوم از دید screen reader پنهان است. */}
          {[0, 1].map((copy) =>
            scenarios.map((item) => {
              const inner = (
                <>
                  {item.photo ? (
                    <Image
                      src={assetPath(item.photo)}
                      alt={item.title}
                      fill
                      sizes="176px"
                      className={styles.photo}
                    />
                  ) : null}

                  <span className={`${styles.level} ${styles[item.level]}`}>
                    {badgeLabel[item.level]}
                  </span>

                  {item.available ? (
                    <span className={styles.ready}>آماده</span>
                  ) : (
                    <span className={styles.soon}>به‌زودی</span>
                  )}

                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </>
              );

              if (!item.available) {
                return (
                  <div
                    key={`${copy}-${item.slug}`}
                    className={`${styles.card} ${styles.cardSoon}`}
                    aria-hidden={copy === 1}
                  >
                    {inner}
                  </div>
                );
              }

              return (
                <Link
                  key={`${copy}-${item.slug}`}
                  href={SITE.demoHref}
                  className={styles.card}
                  aria-hidden={copy === 1}
                  tabIndex={copy === 1 ? -1 : undefined}
                  aria-label={`سناریوی ${item.title} — ${
                    badgeLabel[item.level]
                  }، آمادهٔ تمرین`}
                >
                  {inner}
                </Link>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
}
