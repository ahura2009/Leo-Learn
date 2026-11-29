"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import styles from "./Path.module.css";

/* نقشه یک بوم ثابت دارد. درصد موقعیتِ کارت‌ها و گره‌ها از همین
   دو عدد در می‌آید تا HTML و SVG دقیقاً روی هم بیفتند. */
const VIEW_W = 1000;
const VIEW_H = 3800;

/* مسیر از نقطهٔ شروع (۵۰۰،۶۰) مارپیچ می‌چرخد و روی هر ایستگاه
   یک گره دارد؛ آخرِ مسیر دوباره به وسط برمی‌گردد. */
const ROUTE_D =
  "M 500 60 " +
  "C 540 180 580 300 580 470 " +
  "C 580 720 420 850 420 1100 " +
  "C 420 1350 580 1480 580 1730 " +
  "C 580 1980 420 2110 420 2360 " +
  "C 420 2610 580 2740 580 2990 " +
  "C 580 3180 420 3260 420 3440 " +
  "C 420 3560 470 3620 500 3680";

type Station = {
  code: string;
  level: string;
  title: string;
  text: string;
  lessons: string;
  scenarios: string;
  color: string;
  x: number;
  y: number;
  side: "left" | "right";
};

const stations: Station[] = [
  {
    code: "A1",
    level: "مقدماتی",
    title: "اولین جمله‌ها",
    text: "از احوال‌پرسی و معرفی خودت تا سفارش ساده توی کافه. از همون روز اول حرفت رو می‌زنی.",
    lessons: "۲۴",
    scenarios: "۱۰",
    color: "#f4bd0d",
    x: 580,
    y: 470,
    side: "right",
  },
  {
    code: "A2",
    level: "پایه",
    title: "راه افتادن",
    text: "خرید، پرسیدن آدرس، قرار گذاشتن. جمله‌ها کوتاهن، ولی دیگه کارت راه می‌افته.",
    lessons: "۲۲",
    scenarios: "۱۲",
    color: "#f19a4a",
    x: 420,
    y: 1100,
    side: "left",
  },
  {
    code: "B1",
    level: "متوسط",
    title: "داستان گفتن",
    text: "تجربه‌هات رو تعریف می‌کنی، نظر می‌دی و توی گفت‌وگوهای روزمره سرِ پا می‌مونی.",
    lessons: "۲۰",
    scenarios: "۱۴",
    color: "#e8746b",
    x: 580,
    y: 1730,
    side: "right",
  },
  {
    code: "B2",
    level: "متوسط بالا",
    title: "روان و بی‌ترجمه",
    text: "بدون اینکه تو ذهنت ترجمه کنی جواب می‌دی؛ بحث، توضیح دادن و کارهای اداری.",
    lessons: "۱۸",
    scenarios: "۱۴",
    color: "#b483f2",
    x: 420,
    y: 2360,
    side: "left",
  },
  {
    code: "C1",
    level: "پیشرفته",
    title: "دقیق و ظریف",
    text: "اصطلاح‌ها، طعنه و لحن‌ها رو می‌گیری. متن‌های طولانی و رسمی هم رامت می‌شن.",
    lessons: "۱۶",
    scenarios: "۱۲",
    color: "#5d8ff5",
    x: 580,
    y: 2990,
    side: "right",
  },
  {
    code: "C2",
    level: "تسلط",
    title: "مثل یک نیتیو",
    text: "هر جا، هر لحن، هر سرعت. انگلیسی برات می‌شه زبان دومِ واقعی، نه یه درسِ مدرسه.",
    lessons: "۱۴",
    scenarios: "۱۰",
    color: "#3fd0b0",
    x: 420,
    y: 3440,
    side: "left",
  },
];

const faCount = ["۱", "۲", "۳", "۴", "۵", "۶"];

/* خطوط تراز نقشه — فقط بافت، هیچ معنای داده‌ای ندارند */
const contours = [
  "M -60 210 C 90 140 210 260 380 230 S 700 130 1060 220",
  "M -60 500 C 160 440 300 560 460 520 S 780 430 1060 510",
  "M -60 780 C 120 730 220 830 380 800 S 720 700 1060 790",
  "M -60 1180 C 150 1110 300 1250 470 1200 S 800 1090 1060 1170",
  "M -60 1460 C 100 1400 240 1520 400 1480 S 730 1360 1060 1450",
  "M -60 1900 C 170 1830 320 1970 480 1910 S 790 1810 1060 1890",
  "M -60 2280 C 130 2220 260 2340 420 2300 S 750 2180 1060 2260",
  "M -60 2700 C 160 2640 300 2760 460 2710 S 770 2600 1060 2680",
  "M -60 3060 C 110 3000 250 3120 410 3080 S 740 2960 1060 3040",
  "M -60 3460 C 150 3400 300 3520 470 3470 S 790 3360 1060 3440",
];

const contourRings = [
  { cx: 770, cy: 640, rotate: -18 },
  { cx: 245, cy: 1585, rotate: 12 },
  { cx: 705, cy: 2470, rotate: -8 },
  { cx: 300, cy: 3240, rotate: 22 },
];

const pctX = (x: number) => `${(x / VIEW_W) * 100}%`;
const pctY = (y: number) => `${(y / VIEW_H) * 100}%`;

/* ---------- رنگ مسیر ----------
   هر ایستگاه یک رنگ دارد. رنگ ایستگاه قبلی تا نزدیک ایستگاه بعدی
   می‌ماند و بعد در طول چند درصد آرام به رنگ بعدی محو می‌شود. */
const FADE = 150 / VIEW_H;

const routeStops: { at: number; color: string }[] = [];

stations.forEach((station, i) => {
  const at = station.y / VIEW_H;

  if (i === 0) {
    routeStops.push({ at: 0, color: station.color });
    routeStops.push({ at: at - FADE, color: station.color });
    return;
  }

  routeStops.push({ at: at - FADE, color: stations[i - 1].color });
  routeStops.push({ at: at + FADE, color: station.color });
});

const hexToRgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const mixColor = (from: string, to: string, t: number) => {
  const [r1, g1, b1] = hexToRgb(from);
  const [r2, g2, b2] = hexToRgb(to);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r} ${g} ${b})`;
};

/* رنگ زیرِ نشانگر باید دقیقاً همان رنگی باشد که روی مسیر می‌بیند */
const colorAt = (progress: number) => {
  let color = routeStops.length > 0 ? routeStops[0].color : stations[0].color;

  for (let i = 1; i < routeStops.length; i += 1) {
    const stop = routeStops[i];
    if (progress <= stop.at) {
      const prev = routeStops[i - 1];
      const span = stop.at - prev.at;
      const raw = span > 0 ? (progress - prev.at) / span : 1;
      const t = Math.min(Math.max(raw, 0), 1);
      const smooth = t * t * (3 - 2 * t);
      return mixColor(prev.color, stop.color, smooth);
    }
    color = stop.color;
  }

  return color;
};

export function Path() {
  const mapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const hudFillRef = useRef<HTMLSpanElement>(null);
  const hudCodeRef = useRef<HTMLSpanElement>(null);
  const hudNameRef = useRef<HTMLSpanElement>(null);
  const hudCountRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mapEl = mapRef.current;
    const stage = stageRef.current;
    const route = routeRef.current;
    if (!mapEl || !stage || !route) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobileQuery = window.matchMedia("(max-width: 899px)");

    /* طول مسیر یک بار حساب می‌شود؛ بعد با dashoffset همان مقدار
       جلو می‌رویم تا خط طلایی دقیقاً تا پای نشانگر برسد. */
    const length = route.getTotalLength();
    route.style.strokeDasharray = `${length}`;
    route.style.strokeDashoffset = `${length}`;

    const glow = glowRef.current;
    if (glow) {
      glow.style.strokeDasharray = `${length}`;
      glow.style.strokeDashoffset = `${length}`;
    }

    let stageTop = 0;
    let stageH = 1;
    let stageW = 1;
    let nodeYs: number[] = stations.map(() => 0);
    let frame = 0;
    let resizeFrame = 0;
    let target = 0;
    let shown = -1;
    let activeIndex = -99;

    const updateHud = (index: number) => {
      const i = Math.min(Math.max(index, 0), stations.length - 1);
      const station = stations[i];
      if (hudCodeRef.current) hudCodeRef.current.textContent = station.code;
      if (hudNameRef.current) hudNameRef.current.textContent = station.level;
      if (hudCountRef.current) {
        hudCountRef.current.textContent = `${faCount[i]} از ${
          faCount[stations.length - 1]
        }`;
      }
    };

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      stageH = stage.offsetHeight || 1;
      stageW = stage.offsetWidth || 1;

      const mobile = mobileQuery.matches;

      /* در موبایل چیدمان جریانی است و گره‌های SVG دیده نمی‌شوند؛
         پس موقعیت هر ایستگاه را از خود کارت می‌گیریم. */
      nodeYs = stations.map((_, i) => {
        const el = mobile ? cardRefs.current[i] : nodeRefs.current[i];
        if (!el) return 0;
        const box = el.getBoundingClientRect();
        const center = mobile ? box.top + 26 : box.top + box.height / 2;
        return center + window.scrollY - stageTop;
      });
    };

    const paint = (y: number) => {
      if (mapEl.dataset.ready !== "true") mapEl.dataset.ready = "true";

      const ratio = Math.min(Math.max(y / stageH, 0), 1);

      /* در انتهای مسیر، نشانگر دقیقاً روی نقطهٔ قله می‌نشیند؛
         نقطه را محو می‌کنیم تا روی هم نیفتند. */
      mapEl.classList.toggle(styles.isDone, ratio > 0.985);

      if (hudFillRef.current) {
        hudFillRef.current.style.width = `${ratio * 100}%`;
      }
      if (railFillRef.current) {
        railFillRef.current.style.height = `${ratio * 100}%`;
      }

      if (!mobileQuery.matches) {
        /* ارتفاع دید کاربر را به طولِ مسیر تبدیل می‌کنیم: مسیر در y
           یکنوا بالا می‌رود، پس جست‌وجوی دودویی روی طول کار می‌کند
           و نشانگر همیشه دقیقاً زیر خطِ دید می‌ماند. */
        const viewY = ratio * VIEW_H;
        let lo = 0;
        let hi = length;

        for (let i = 0; i < 20; i += 1) {
          const mid = (lo + hi) / 2;
          if (route.getPointAtLength(mid).y < viewY) lo = mid;
          else hi = mid;
        }

        const point = route.getPointAtLength(lo);
        const xPx = (point.x / VIEW_W) * stageW;
        const yPx = (point.y / VIEW_H) * stageH;

        if (markerRef.current) {
          markerRef.current.style.transform = `translate3d(${xPx}px, ${yPx}px, 0)`;
        }
        route.style.strokeDashoffset = `${length - lo}`;
        if (glow) glow.style.strokeDashoffset = `${length - lo}`;
      }

      let index = -1;
      for (let i = 0; i < nodeYs.length; i += 1) {
        if (y + 24 >= nodeYs[i]) index = i;
      }

      if (index !== activeIndex) {
        activeIndex = index;
        stations.forEach((_, i) => {
          const reached = i <= index;
          const current = i === index;
          const card = cardRefs.current[i];
          const node = nodeRefs.current[i];

          card?.classList.toggle(styles.isReached, reached);
          card?.classList.toggle(styles.isCurrent, current);
          node?.classList.toggle(styles.isReached, reached);
          node?.classList.toggle(styles.isCurrent, current);
        });
        updateHud(index);
      }
    };

    const updateTarget = () => {
      const focus = window.scrollY + window.innerHeight * 0.54;
      target = Math.min(Math.max(focus - stageTop, 0), stageH);
    };

    const tick = () => {
      frame = 0;

      if (shown < 0 || reduceMotion) {
        shown = target;
      } else {
        shown += (target - shown) * 0.24;
      }

      if (Math.abs(target - shown) < 0.5) shown = target;

      paint(shown);

      if (shown !== target) frame = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      updateTarget();
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        measure();
        shown = -1;
        schedule();
      });
    };

    measure();
    updateTarget();
    shown = target;
    paint(target);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize);
    mobileQuery.addEventListener("change", handleResize);

    const observer = new ResizeObserver(handleResize);
    observer.observe(stage);

    /* پس از لود فونت‌ها ارتفاع متن‌ها عوض می‌شود؛ موقعیت‌ها دوباره اندازه‌گیری شوند */
    if (document.fonts) {
      document.fonts.ready.then(handleResize).catch(() => {});
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
      mobileQuery.removeEventListener("change", handleResize);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
    };
  }, []);

  return (
    <section id="path" className={styles.path} aria-labelledby="path-title">
      <div className={styles.head}>
        <h2 id="path-title" className={styles.title}>
          کل راه از <bdi>A1</bdi> تا{" "}
          <span className={styles.accent}>C2</span>، روی یک نقشه
        </h2>

        <p className={styles.subtitle}>
          اسکرول کن و قدم‌به‌قدم روی مسیر جلو برو. هر ایستگاه یک سطح است؛ از
          اولین جمله تا حرف زدن مثل خودی.
        </p>

        <ul className={styles.legend}>
          <li>
            <b>۶</b> سطح
          </li>
          <li>
            <b>+۱۰۰</b> درس
          </li>
          <li>
            <b>+۵۰</b> سناریو
          </li>
        </ul>

        <p className={styles.hint} aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="3" width="12" height="18" rx="6" />
            <path d="M12 7v4" />
          </svg>
          برای حرکت روی نقشه، اسکرول کن
        </p>
      </div>

      <div className={styles.map} ref={mapRef}>
        <div className={styles.hud}>
          <span className={styles.hudIcon} aria-hidden="true">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1z" />
            </svg>
          </span>

          <div className={styles.hudMeta}>
            <span className={styles.hudEyebrow}>ایستگاه</span>
            <span className={styles.hudLevel}>
              <span className={styles.hudCode} ref={hudCodeRef}>
                A1
              </span>
              <span className={styles.hudName} ref={hudNameRef}>
                مقدماتی
              </span>
            </span>
          </div>

          <div className={styles.hudTrack} aria-hidden="true">
            <span className={styles.hudFill} ref={hudFillRef} />
            {stations.map((station) => (
              <span
                key={station.code}
                className={styles.hudTick}
                style={{ "--y": pctY(station.y) } as CSSProperties}
              />
            ))}
          </div>

          <span className={styles.hudCount} ref={hudCountRef}>
            ۱ از ۶
          </span>
        </div>

        <div className={styles.stage} ref={stageRef}>
          <span className={styles.grid} aria-hidden="true" />

          <svg
            className={styles.contours}
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {contours.map((d) => (
              <path key={d} className={styles.contourLine} d={d} />
            ))}
            {contourRings.map((ring) => (
              <g
                key={`${ring.cx}-${ring.cy}`}
                transform={`rotate(${ring.rotate} ${ring.cx} ${ring.cy})`}
              >
                {[1, 0.72, 0.46].map((scale) => (
                  <ellipse
                    key={scale}
                    className={styles.contourRing}
                    cx={ring.cx}
                    cy={ring.cy}
                    rx={170 * scale}
                    ry={100 * scale}
                  />
                ))}
              </g>
            ))}
          </svg>

          <svg
            className={styles.route}
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className={styles.routeShadow}
              d={ROUTE_D}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className={styles.routeBase}
              d={ROUTE_D}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className={styles.routeDashes}
              d={ROUTE_D}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className={styles.routeGlow}
              ref={glowRef}
              d={ROUTE_D}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className={styles.routeProgress}
              ref={routeRef}
              d={ROUTE_D}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className={styles.rail} aria-hidden="true">
            <span className={styles.railFill} ref={railFillRef} />
          </div>

          <div
            className={styles.startFlag}
            style={{ "--y": pctY(60) } as CSSProperties}
            aria-hidden="true"
          >
            نقطهٔ شروع
          </div>

          {stations.map((station, i) => (
            <span
              key={station.code}
              className={styles.node}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              style={
                {
                  "--x": pctX(station.x),
                  "--y": pctY(station.y),
                } as CSSProperties
              }
              aria-hidden="true"
            >
              {station.code}
            </span>
          ))}

          <div className={styles.marker} ref={markerRef} aria-hidden="true">
            <span className={styles.markerPulse} />
            <span className={styles.markerDot} />
            <span className={styles.markerLabel}>شما اینجا</span>
          </div>

          {stations.map((station, i) => (
            <article
              key={station.code}
              className={styles.card}
              data-side={station.side}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{ "--y": pctY(station.y) } as CSSProperties}
            >
              <div className={styles.cardTop}>
                <span className={styles.code} dir="ltr">
                  {station.code}
                </span>
                <span className={styles.levelChip}>{station.level}</span>
              </div>

              <h3 className={styles.cardTitle}>{station.title}</h3>
              <p className={styles.cardText}>{station.text}</p>

              <div className={styles.meta}>
                <span className={styles.metaItem}>{station.lessons} درس</span>
                <span className={styles.metaItem}>
                  {station.scenarios} سناریو
                </span>
              </div>
            </article>
          ))}

          <div
            className={styles.finish}
            style={{ "--y": pctY(3680) } as CSSProperties}
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 21V4" />
              <path d="M5 4h11l-2 4 2 4H5" />
            </svg>
            رسیدی به قله
          </div>
        </div>

        <div className={styles.mapFoot}>
          <p>
            از اولین «سلام» تا گفت‌وگوی بی‌ترجمه — همه‌اش همین شش ایستگاه است.
          </p>
          <Link href="/App/sign-up" className={styles.cta}>
            از ایستگاه اول شروع کن
          </Link>
        </div>
      </div>
    </section>
  );
}
