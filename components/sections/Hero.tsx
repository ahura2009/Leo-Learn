"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { assetPath } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Hero.module.css";

/* لئو و چهار کارت مهارت از تصویر اصلی جدا شده‌اند و دو لایهٔ مستقل‌اند.
   جای هر لایه درصدی از قاب اصلی (۱۲۶۶×۱۲۴۲) است؛ پس ترکیب همان تصویر
   می‌ماند ولی هر لایه حرکت خودش را دارد. حرکت با CSS اجرا می‌شود و
   پارالاکس با موس فقط دو متغیر CSS را عوض می‌کند — بدون کتابخانهٔ اضافه. */

const LEO = { left: 23.697, top: 0, width: 58.847, w: 745, h: 1229 };

/* depth: میزان واکنش به موس (کارت‌ها بیشتر از لئو)
   period/delay: تا هر کارت ریتم خودش را داشته باشد و هم‌زمان نلرزند */
const CARDS = [
  { name: "speak", left: 9.479, top: 19.485, width: 17.773, w: 225, h: 225, depth: 13, period: 6.8, delay: -1.2, amp: 0.8, tilt: 1 },
  { name: "listen", left: 78.91, top: 22.142, width: 18.404, w: 233, h: 229, depth: 16, period: 7.6, delay: -3.4, amp: 1.1, tilt: 0.85 },
  { name: "vocabulary", left: 6.24, top: 44.042, width: 20.616, w: 261, h: 205, depth: 12, period: 8.4, delay: -0.6, amp: 0.9, tilt: 1.15 },
  { name: "grammar", left: 76.066, top: 50.886, width: 20.774, w: 263, h: 208, depth: 18, period: 7.1, delay: -2.2, amp: 1.2, tilt: 0.9 },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;

    /* حرکت کم یا اشاره‌گر لمسی: پارالاکس خاموش می‌ماند */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let px = 0;
    let py = 0;

    const write = () => {
      frame = 0;
      stage.style.setProperty("--px", px.toFixed(3));
      stage.style.setProperty("--py", py.toFixed(3));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    const clamp = (value: number) => Math.max(-1, Math.min(1, value));

    const move = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      px = clamp(((event.clientX - box.left) / box.width - 0.5) * 2);
      py = clamp(((event.clientY - box.top) / box.height - 0.5) * 2);
      schedule();
    };

    const rest = () => {
      px = 0;
      py = 0;
      schedule();
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", rest);

    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", rest);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        {/* وعده — سمت راست */}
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
              نقش خودت رو انتخاب کن و با لئو صحبت کن.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <CtaLink
              href={SITE.demoHref}
              className={styles.primary}
              where="hero"
            >
              {SITE.cta}
            </CtaLink>
          </Reveal>
        </div>

        {/* ترکیب لئو و کارت‌ها — سمت چپ */}
        <div className={styles.sceneWrap}>
          <div className={styles.stage} ref={stageRef} aria-hidden="true">
            <div
              className={styles.leoLayer}
              style={{
                left: `${LEO.left}%`,
                top: `${LEO.top}%`,
                width: `${LEO.width}%`,
              }}
            >
              <div className={styles.leoFloat}>
                {/* eslint-disable-next-line @next/next/no-img-element -- لایهٔ تزئینی هیرو، بدون بهینه‌سازی Next */}
                <img
                  src={assetPath("/images/hero/leo-character.png")}
                  alt=""
                  width={LEO.w}
                  height={LEO.h}
                  className={styles.leo}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            <div className={styles.cards}>
              {CARDS.map((card) => (
                <div
                  key={card.name}
                  className={styles.cardLayer}
                  style={
                    {
                      left: `${card.left}%`,
                      top: `${card.top}%`,
                      width: `${card.width}%`,
                      "--depth": card.depth,
                      "--period": `${card.period}s`,
                      "--delay": `${card.delay}s`,
                      "--amp": card.amp,
                      "--tilt": card.tilt,
                    } as CSSProperties
                  }
                >
                  <div className={styles.cardFloat}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- لایهٔ تزئینی هیرو، بدون بهینه‌سازی Next */}
                    <img
                      src={assetPath(`/images/hero/cards/${card.name}.png`)}
                      alt=""
                      width={card.w}
                      height={card.h}
                      className={styles.cardImg}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
