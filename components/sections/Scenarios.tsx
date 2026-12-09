"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import { scenarioMeta } from "@/app/App/lib/scenarios";
import { SITE } from "@/lib/site";
import styles from "./Scenarios.module.css";

/* کارت‌های سناریو از همان رجیستری اپ خوانده می‌شوند: عنوان، تصویر و سطح.
   همهٔ کارت‌ها مثل کافه کلیک‌پذیرند و به درس نمایشی می‌روند — بدون برچسب
   «آماده» و بدون حالت قفل. */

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
}));

/* فهرست سه بار پشت هم رندر می‌شود تا هم حلقهٔ آرام بی‌پایان بسته شود و هم
   دکمه‌های جهت در هر دو سمت جای کافی داشته باشند. نسخه‌های دوم و سوم از
   دید screen reader پنهان‌اند. */
const copies = [0, 1, 2];

const DRIFT_SPEED = 30; // پیکسل بر ثانیه

export function Scenarios() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const hoverRef = useRef(false);
  const busyRef = useRef(false);
  const inViewRef = useRef(true);
  const busyTimer = useRef<number | undefined>(undefined);

  /* جابه‌جایی ریل با ترنسفورم، نه اسکرول: در RTL هم سمتِ حرکت روشن است
     و هم حلقه بدون پرش می‌بندد. */
  const paint = useCallback((animate: boolean) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transition = animate
      ? "transform 0.5s cubic-bezier(0.22, 0.61, 0.36, 1)"
      : "none";
    el.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const copyWidth = () => el.offsetWidth / 3;

    // از نسخهٔ وسط شروع می‌کنیم تا هر دو جهت جای رفتن داشته باشند
    const start = copyWidth();
    if (start > 0) {
      posRef.current = start;
      paint(false);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 80) / 1000;
      last = now;
      const width = copyWidth();

      if (
        width > 0 &&
        !hoverRef.current &&
        !busyRef.current &&
        inViewRef.current
      ) {
        posRef.current += DRIFT_SPEED * dt;
        // یک نسخه که رد شد، بی‌صدا به عقب برگرد — محتوا یکسان است
        if (posRef.current >= width * 1.5) posRef.current -= width;
        paint(false);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paint]);

  // بیرون از دید، ریل را حرکت نده
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* یک کارت جابه‌جا می‌کند. اگر نزدیک لبهٔ نسخه‌ها باشیم، اول بی‌صدا یک
     نسخه عقب/جلو می‌رویم تا حرکت همیشه کوتاه و درست بماند. بعد از پایان
     حرکت، رانش آرام دوباره از سر گرفته می‌شود. */
  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    const width = el.offsetWidth / 3;
    const card = el.firstElementChild as HTMLElement | null;
    if (!width || !card) return;

    const gap = parseFloat(getComputedStyle(card).marginLeft) || 0;
    const step = card.offsetWidth + gap;

    if (posRef.current < width * 0.5 || posRef.current >= width * 1.5) {
      posRef.current += posRef.current < width * 0.5 ? width : -width;
      paint(false);
      el.getBoundingClientRect(); // پرش را قطعی کن تا با حرکت قاطی نشود
    }

    posRef.current += dir * step;
    paint(true);

    // تا حرکت تمام نشده رانش را نگه دار، بعد ادامه بده
    busyRef.current = true;
    window.clearTimeout(busyTimer.current);
    busyTimer.current = window.setTimeout(() => {
      busyRef.current = false;
    }, 520);
  };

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
      </Reveal>

      <div className={styles.stage}>
        {/* «>» کارت‌ها را از راست وارد و از چپ خارج می‌کند */}
        <button
          type="button"
          className={`${styles.navBtn} ${styles.prev}`}
          onClick={() => nudge(-1)}
          aria-label="سناریوهای قبلی"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9.5 6.5 15 12l-5.5 5.5" />
          </svg>
        </button>

        <button
          type="button"
          className={`${styles.navBtn} ${styles.next}`}
          onClick={() => nudge(1)}
          aria-label="سناریوهای بعدی"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14.5 6.5 9 12l5.5 5.5" />
          </svg>
        </button>

        <div
          className={styles.carousel}
          onMouseEnter={() => {
            hoverRef.current = true;
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
          }}
          onFocus={() => {
            hoverRef.current = true;
          }}
          onBlur={() => {
            hoverRef.current = false;
          }}
        >
          <div ref={trackRef} className={styles.track}>
            {copies.map((copy) =>
              scenarios.map((item) => (
                <Link
                  key={`${copy}-${item.slug}`}
                  href={SITE.demoHref}
                  className={styles.card}
                  aria-hidden={copy > 0}
                  tabIndex={copy > 0 ? -1 : undefined}
                  aria-label={`سناریوی ${item.title} — ${badgeLabel[item.level]}`}
                >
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

                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </Link>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
