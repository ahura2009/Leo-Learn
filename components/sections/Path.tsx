"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./Path.module.css";

/* نقشه یک بوم ثابت دارد. درصد موقعیتِ کارت‌ها و گره‌ها از همین
   دو عدد در می‌آید تا HTML و SVG دقیقاً روی هم بیفتند. */
const VIEW_W = 1000;
const VIEW_H = 2000;

/* مسیر از نقطهٔ شروع پایین می‌آید و بین دو لبه مارپیچ می‌شود؛
   هر پیچ با دو نقطهٔ کنترلِ نزدیک به لبه‌ها تیزتر و پیچیده‌تر می‌شود. */
const ROUTE_D = [
  "M 500 40",
  "C 560 120 620 180 620 300",
  "C 620 410 380 510 380 620",
  "C 380 730 620 830 620 940",
  "C 620 1050 380 1150 380 1260",
  "C 380 1370 620 1470 620 1580",
  "C 620 1690 380 1790 380 1900",
  "C 380 1950 440 1975 500 1988",
].join(" ");

type Station = {
  code: string;
  level: string;
  title: string;
  x: number;
  y: number;
  side: "left" | "right";
};

const stations: Station[] = [
  {
    code: "A1",
    level: "مقدماتی",
    title: "اولین جمله‌ها",
    x: 620,
    y: 300,
    side: "right",
  },
  {
    code: "A2",
    level: "پایه",
    title: "راه افتادن",
    x: 380,
    y: 620,
    side: "left",
  },
  {
    code: "B1",
    level: "متوسط",
    title: "داستان گفتن",
    x: 620,
    y: 940,
    side: "right",
  },
  {
    code: "B2",
    level: "متوسط بالا",
    title: "روان و بی‌ترجمه",
    x: 380,
    y: 1260,
    side: "left",
  },
  {
    code: "C1",
    level: "پیشرفته",
    title: "دقیق و ظریف",
    x: 620,
    y: 1580,
    side: "right",
  },
  {
    code: "C2",
    level: "تسلط",
    title: "مثل یک نیتیو",
    x: 380,
    y: 1900,
    side: "left",
  },
];

/* نمونه‌های ثابت از مسیر — یک بار موقع لود ساخته می‌شوند تا هر فریمِ
   اسکرول به‌جای ده‌ها فراخوانیِ getPointAtLength فقط یک جست‌وجوی
   دودویی روی آرایه انجام دهد. */
const SAMPLE_COUNT = 200;

const pctX = (x: number) => `${(x / VIEW_W) * 100}%`;
const pctY = (y: number) => `${(y / VIEW_H) * 100}%`;

export function Path() {
  const mapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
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

    /* طول مسیر و جدول نمونه‌ها یک بار حساب می‌شوند */
    const length = route.getTotalLength();
    const sampleYs: number[] = [];
    const sampleLens: number[] = [];

    for (let i = 0; i <= SAMPLE_COUNT; i += 1) {
      const len = (length * i) / SAMPLE_COUNT;
      sampleLens.push(len);
      sampleYs.push(route.getPointAtLength(len).y);
    }

    route.style.strokeDasharray = `${length}`;
    route.style.strokeDashoffset = `${length}`;

    /* ارتفاعِ y را به طولِ مسیر تبدیل می‌کند؛ y روی مسیر یکنوا زیاد می‌شود */
    const lengthAtY = (y: number) => {
      let lo = 0;
      let hi = SAMPLE_COUNT;

      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sampleYs[mid] < y) lo = mid + 1;
        else hi = mid;
      }

      const i = Math.max(1, Math.min(lo, SAMPLE_COUNT));
      const y0 = sampleYs[i - 1];
      const y1 = sampleYs[i];
      const span = y1 - y0;
      const t = span > 0 ? Math.min(Math.max((y - y0) / span, 0), 1) : 1;

      return sampleLens[i - 1] + (sampleLens[i] - sampleLens[i - 1]) * t;
    };

    let stageTop = 0;
    let stageH = 1;
    let nodeYs: number[] = stations.map(() => 0);
    let frame = 0;
    let resizeFrame = 0;
    let target = 0;
    let shown = -1;
    let activeIndex = -99;
    let paintedOffset = -1;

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

      if (railFillRef.current) {
        railFillRef.current.style.height = `${ratio * 100}%`;
      }

      if (!mobileQuery.matches) {
        const drawn = lengthAtY(ratio * VIEW_H);
        const offset = length - drawn;

        /* فقط وقتی تغییر محسوس است، استایل را بنویس */
        if (Math.abs(offset - paintedOffset) > 0.5) {
          paintedOffset = offset;
          route.style.strokeDashoffset = `${offset}`;
        }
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
        paintedOffset = -1;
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
          نقشه راه <span className={styles.accent}>تو!</span>
        </h2>
      </div>

      <div className={styles.map} ref={mapRef}>
        <div className={styles.stage} ref={stageRef}>
          <svg
            className={styles.route}
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className={styles.routeBase}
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
            style={{ "--y": pctY(40) } as CSSProperties}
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
