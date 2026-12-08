import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import { LessonFrame } from "./LessonFrame";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        {/* متن — سمت راست */}
        <div className={styles.content}>
          <Reveal>
            <p className={styles.kicker}>
              برای فارسی‌زبان‌هایی که می‌خواهند حرف بزنند
            </p>

            <h1 id="hero-title" className={styles.title}>
              انگلیسی را برای
              <br />
              <span className={styles.accent}>موقعیت واقعی</span> تمرین کن
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className={styles.subtitle}>
              از سفارش در کافه شروع کن: گوش کن، جمله بساز و با لئو گفت‌وگو کن.
              راهنمایی فارسی، تمرین انگلیسی — و همان درس اول را بدون ثبت‌نام
              امتحان می‌کنی.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className={styles.actions}>
              <CtaLink href={SITE.demoHref} className={styles.primary} where="hero">
                {SITE.cta}
              </CtaLink>
              <Link href="#how" className={styles.secondary}>
                روش کار
              </Link>
            </div>

            <p className={styles.reassure}>
              بدون ثبت‌نام · حدود ۱۱ دقیقه · صدا در مرورگر
            </p>
          </Reveal>
        </div>

        {/* لئو + قاب واقعی درس — سمت چپ */}
        <div className={styles.media}>
          <div className={styles.leoWrap}>
            <Image
              src={assetPath("/images/leo-hero.webp")}
              alt="لئو، همراه یادگیری زبان انگلیسی"
              width={1254}
              height={1254}
              priority
              sizes="(max-width: 1100px) 90vw, 640px"
              className={styles.mediaImage}
            />
          </div>

          <div className={styles.frameSlot}>
            <LessonFrame />
          </div>
        </div>
      </div>
    </section>
  );
}
