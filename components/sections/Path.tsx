"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import styles from "./Path.module.css";

/* نقشه یک بوم ثابت دارد. درصد موقعیتِ کارت‌ها و گره‌ها از همین
   دو عدد در می‌آید تا HTML و SVG دقیقاً روی هم بیفتند. */
const VIEW_W = 1000;
const VIEW_H = 3050;

/* مسیر از نقطهٔ شروع (۵۰۰،۸۰) مارپیچ می‌چرخد و روی هر ایستگاه
   یک گره دارد؛ آخرِ مسیر دوباره به وسط برمی‌گردد. */
const ROUTE_D = [
  "M 500 80",
  "C 520 220 580 330 580 500",
  "C 580 640 420 810 420 950",
  "C 420 1090 580 1260 580 1400",
  "C 580 1540 420 1710 420 1850",
  "C 420 1990 580 2160 580 2300",
  "C 580 2440 420 2610 420 2750",
  "C 420 2850 465 2930 500 3000",
].join(" ");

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
    y: 500,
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
    y: 950,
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
    y: 1400,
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
    y: 1850,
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
    y: 2300,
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
    y: 2750,
    side: "left",
  },
];

const faCount = ["۱", "۲", "۳", "۴", "۵", "۶"];

/* خطوط تراز نقشه — فقط بافت، هیچ معنای داده‌ای ندارند */
const contours = [
  "M -60 160 C 90 100 210 210 380 180 S 700 90 1060 170",
  "M -60 430 C 160 370 300 480 460 440 S 780 350 1060 430",
  "M -60 700 C 120 640 220 740 380 710 S 720 620 1060 690",
  "M -60 980 C 150 920 300 1030 470 990 S 800 900 1060 970",
  "M -60 1230 C 100 1170 240 1280 400 1240 S 730 1150 1060 1220",
  "M -60 1520 C 170 1460 320 1570 480 1520 S 790 1430 1060 1500",
  "M -60 1770 C 130 1710 260 1820 420 1780 S 750 1690 1060 1750",
  "M -60 2060 C 160 2000 300 2110 460 2060 S 770 1970 1060 2040",
  "M -60 2340 C 110 2280 250 2390 410 2350 S 740 2260 1060 2330",
  "M -60 2610 C 150 2550 300 2660 470 2610 S 790 2530 1060 2600",
  "M -60 2880 C 120 2820 270 2930 430 2890 S 760 2810 1060 2870",
];

const contourRings = [
  { cx: 770, cy: 610, rotate: -18 },
  { cx: 245, cy: 1280, rotate: 12 },
  { cx: 705, cy: 1970, rotate: -8 },
  { cx: 300, cy: 2620, rotate: 22 },
];

const pctX = (x: number) => `${(x / VIEW_W) * 100}%`;
const pctY = (y: number) => `${(y / VIEW_H) * 100}%`;

/* خط همرنگ ایستگاهی است که از آن رد شده‌ای؛ رنگ فقط در یک فاصلهٔ
   کوتاه پیش از رسیدن به ایستگاه بعدی عوض می‌شود. */
const routeStops = stations.flatMap((station, i) => {
  if (i === 0) return [{ at: 0, color: station.color }];

  const previous = stations[i - 1];
  return [
    { at: station.y - 80, color: previous.color },
    { at: station.y - 12, color: station.color },
  ];
});

/* نسخهٔ نیم‌شفافِ رنگ ایستگاه برای خطوط راهنما و قاب‌ها */
const alpha = (hex: string, value: string) => `${hex}${value}`;

export function Path() {
  const mapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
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
       جلو می‌رویم تا خطِ مسیر دقیقاً تا نقطهٔ اسکرول برسد. */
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
      mapEl.style.setProperty("--tone", station.color);
      mapEl.style.setProperty("--tone-line", alpha(station.color, "8c"));
      mapEl.style.setProperty("--tone-soft", alpha(station.color, "1f"));
    };

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      stageH = stage.offsetHeight || 1;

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
           و نوکِ خط زرد همیشه دقیقاً همان ارتفاعِ اسکرول است. */
        const viewY = ratio * VIEW_H;
        let lo = 0;
        let hi = length;

        for (let i = 0; i < 22; i += 1) {
          const mid = (lo + hi) / 2;
          if (route.getPointAtLength(mid).y < viewY) lo = mid;
          else hi = mid;
        }

        route.style.strokeDashoffset = `${length - lo}`;
        if (glow) glow.style.strokeDashoffset = `${length - lo}`;
      }

      /* ایستگاه همان لحظه‌ای «فعلی» می‌شود که نوکِ خط به گره‌اش برسد؛
         نه یک قدم زودتر و نه یک قدم دیرتر. */
      let index = -1;
      for (let i = 0; i < nodeYs.length; i += 1) {
        if (y >= nodeYs[i] - 1) index = i;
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
            {/* هر ایستگاه یک رنگ دارد و خطِ پیشرفت همان‌جا به رنگ آن درمی‌آید */}
            <defs>
              <linearGradient
                id="path-route-color"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2={VIEW_H}
              >
                {routeStops.map((stop) => (
                  <stop
                    key={`${stop.at}-${stop.color}`}
                    offset={`${(stop.at / VIEW_H) * 100}%`}
                    stopColor={stop.color}
                  />
                ))}
              </linearGradient>
            </defs>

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
            style={{ "--y": pctY(80) } as CSSProperties}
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
                  "--tone": station.color,
                  "--tone-line": alpha(station.color, "8c"),
                  "--tone-soft": alpha(station.color, "1f"),
                } as CSSProperties
              }
              aria-hidden="true"
            >
              {station.code}
            </span>
          ))}

          {stations.map((station, i) => (
            <article
              key={station.code}
              className={styles.card}
              data-side={station.side}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={
                {
                  "--y": pctY(station.y),
                  "--tone": station.color,
                  "--tone-line": alpha(station.color, "66"),
                  "--tone-soft": alpha(station.color, "14"),
                } as CSSProperties
              }
            >
              <div className={styles.cardTop}>
                <span className={styles.code} dir="ltr">
                  {station.code}
                </span>
                <span className={styles.levelChip}>{station.level}</span>
                <span className={styles.step}>ایستگاه {faCount[i]}</span>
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
            style={{ "--y": pctY(3000) } as CSSProperties}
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
          <Link href="/App/scenario/cafe-order" className={styles.cta}>
            از سناریوی اول شروع کن
          </Link>
        </div>
      </div>
    </section>
  );
}
