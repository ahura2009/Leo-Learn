import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        {/* متن — سمت راست */}
        <div className={styles.content}>
          <Reveal>
            <h1 id="hero-title" className={styles.title}>
              سناریوهای <span className={styles.accent}>واقعی</span>
              <br />
              رو تمرین کن
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className={styles.subtitle}>
              نقش خودت رو انتخاب کن و با لئو صحبت کن!
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className={styles.actions}>
              <CtaLink href={SITE.demoHref} className={styles.primary} where="hero">
                شروع رایگان
              </CtaLink>
              <Link href="#path" className={styles.secondary}>
                نقشهٔ راه
              </Link>
            </div>
          </Reveal>
        </div>

        {/* لئو — سمت چپ */}
        <div className={styles.media}>
          <div className={styles.leoWrap}>
            <Image
              src={assetPath("/images/leo-hero.webp")}
              alt="لئو، همراه یادگیری زبان انگلیسی"
              width={1254}
              height={1254}
              priority
              sizes="(max-width: 1100px) 90vw, 660px"
              className={styles.mediaImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
