import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { SITE } from "@/lib/site";
import styles from "./FinalCta.module.css";

/* CTA پایانی — قبل از فوتر. همان پیشنهاد، همان دکمه، با رفع ریسک. */

export function FinalCta() {
  return (
    <section className={styles.cta} aria-labelledby="final-cta-title">
      <Reveal className={styles.inner}>
        <h2 id="final-cta-title" className={styles.title}>
          اولین درس را همین حالا امتحان کن
        </h2>
        <p className={styles.lead}>
          سفارش در کافه، حدود ۱۱ دقیقه، بدون ثبت‌نام. اگر جور بود، حساب بساز
          تا پیشرفتت ذخیره شود.
        </p>

        <div className={styles.actions}>
          <CtaLink href={SITE.demoHref} className={styles.primary} where="final">
            {SITE.cta}
          </CtaLink>
          <Link href="#pricing" className={styles.secondary}>
            قیمت‌ها
          </Link>
        </div>

        <p className={styles.reassure}>
          بدون کارت بانکی · بدون ثبت‌نام برای دمو · هر وقت خواستی ادامه بده
        </p>
      </Reveal>
    </section>
  );
}
