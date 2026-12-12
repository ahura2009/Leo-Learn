"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./Path.module.css";

/* نقشه یک بوم ثابت دارد. درصد موقعیتِ کارت‌ها و گره‌ها از همین
   دو عدد در می‌آید تا HTML و SVG دقیقاً روی هم بیفتند. */
const VIEW_W = 1000;
const VIEW_H = 2000;

const START = { x: 500, y: 60 };

/* هر ایستگاه یک دایرهٔ کوچک است که وسطش روی خط مسیر می‌نشیند؛
   فقط کد سطح داخل دایره است و عنوانش بیرون، کنار دایره. */
type Station = {
  code: string;
  title: string;
  x: number;
  y: number;
};

const stations: Station[] = [
  { code: "A1", title: "اولین جمله‌ها", x: 740, y: 250 },
  { code: "A2", title: "راه افتادن", x: 260, y: 570 },
  { code: "B1", title: "داستان گفتن", x: 740, y: 890 },
  { code: "B2", title: "روان و بی‌ترجمه", x: 260, y: 1210 },
  { code: "C1", title: "دقیق و ظریف", x: 740, y: 1530 },
  { code: "C2", title: "مثل یک نیتیو", x: 260, y: 1850 },
];

/* مسیر از خودِ ایستگاه‌ها ساخته می‌شود تا هیچ‌وقت از دایره‌ها جدا
   نیفتد. هر پای بین دو ایستگاه یک Sِ عمیق است که وسطِ راه تا بیرونِ
   ستون ایستگاه‌ها باز می‌شود؛ همین باز شدن، خمِ نوار را از یک S ساده
   تندتر و موجی‌تر می‌کند. روی خودِ ایستگاه مماس عمودی است، پس خط
   از کنار عنوانِ بیرونِ دایره رد نمی‌شود. */
const KNEE_OUT = 120; // باز شدنِ اضافهٔ وسطِ هر پای، بیرون از ستون ایستگاه
const TANGENT = 110; // کنترل عمودی؛ مماسِ عمودی روی ایستگاه

const buildRoute = () => {
  const d: string[] = [`M ${START.x} ${START.y}`];
  const first = stations[0];

  d.push(
    `C ${START.x} ${START.y + 90} ${first.x} ${first.y - TANGENT} ${first.x} ${first.y}`,
  );

  for (let i = 1; i < stations.length; i += 1) {
    const prev = stations[i - 1];
    const cur = stations[i];
    const midY = (prev.y + cur.y) / 2;
    const knee = prev.x + (prev.x > VIEW_W / 2 ? KNEE_OUT : -KNEE_OUT);

    d.push(
      `C ${prev.x} ${prev.y + TANGENT} ${knee} ${prev.y + TANGENT} ${knee} ${midY}`,
    );
    d.push(
      `C ${knee} ${cur.y - TANGENT} ${cur.x} ${cur.y - TANGENT} ${cur.x} ${cur.y}`,
    );
  }

  return d.join(" ");
};

const ROUTE_D = buildRoute();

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
  const maskRef = useRef<SVGEllipseElement[]>([]);
  const stationRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mapEl = mapRef.current;
    const stage = stageRef.current;
    const route = routeRef.current;
    if (!mapEl || !stage || !route) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobileQuery = window.matchMedia("(max-width: 899px)");

    /* جدول نمونه‌ها در فضای خودِ صفحه ساخته می‌شود، نه فضای SVG.
       مسیر با preserveAspectRatio="none" در دو محور جدا کشیده می‌شود و
       non-scaling-stroke هم dash را در پیکسلِ صفحه حساب می‌کند؛ پس طولی
       که به dash می‌دهیم باید همین طولِ کشیده‌شده باشد. */
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i <= SAMPLE_COUNT; i += 1) {
      const p = route.getPointAtLength((route.getTotalLength() * i) / SAMPLE_COUNT);
      points.push({ x: p.x, y: p.y });
    }

    const sampleYs: number[] = points.map((p) => p.y);
    let sampleLens: number[] = [];
    let screenTotal = 0;

    /* طولِ کشیده‌شده از یک y تا انتهای مسیر */
    const buildScreenLengths = () => {
      const sx = (stage.offsetWidth || 1) / VIEW_W;
      const sy = (stage.offsetHeight || 1) / VIEW_H;

      sampleLens = [0];
      for (let i = 1; i <= SAMPLE_COUNT; i += 1) {
        const dx = (points[i].x - points[i - 1].x) * sx;
        const dy = (points[i].y - points[i - 1].y) * sy;
        sampleLens.push(sampleLens[i - 1] + Math.hypot(dx, dy));
      }
      screenTotal = sampleLens[SAMPLE_COUNT];

      route.style.strokeDasharray = `${screenTotal}`;
      route.style.strokeDashoffset = `${screenTotal}`;
    };

    buildScreenLengths();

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
    /* فاصلهٔ لبهٔ دایره از مرکزش؛ در measure از عرض واقعی دایره پر می‌شود */
    let reachPad = 74;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      stageH = stage.offsetHeight || 1;

      const mobile = mobileQuery.matches;

      /* با تغییر اندازه، طولِ کشیده‌شدهٔ مسیر عوض می‌شود */
      buildScreenLengths();
      paintedOffset = -1;

      /* سوراخِ ماسک باید روی صفحه دقیقاً دایره و هم‌اندازهٔ خود دایره
         باشد. بوم در محور افقی و عمودی با دو ضریب جدا کشیده می‌شود،
         پس rx و ry از همان ضریب‌ها حساب می‌شوند، وگرنه حفره بیضی
         می‌شود و نوار پیش از رسیدن به دایره بریده می‌ماند. */
      const sx = (stage.offsetWidth || 1) / VIEW_W;
      const sy = stageH / VIEW_H;

      maskRef.current?.forEach((el, i) => {
        const r = (stationRefs.current[i]?.offsetWidth || 72) / 2 + 1;
        el.setAttribute("rx", String(r / sx));
        el.setAttribute("ry", String(r / sy));
      });

      reachPad = (stationRefs.current[0]?.offsetWidth || 72) / 2 + 2;

      /* روی بوم، جای هر ایستگاه از همان مختصات SVG می‌آید — نه از DOM.
         این‌طور نوکِ خط و روشن‌شدن دایره با یک عدد سنجیده می‌شوند و
         هیچ‌وقت از هم جدا نمی‌افتند. */
      nodeYs = stations.map((station, i) => {
        if (!mobile) return (station.y / VIEW_H) * stageH;

        const el = stationRefs.current[i];
        if (!el) return 0;
        const box = el.getBoundingClientRect();
        return box.top + box.height / 2 + window.scrollY - stageTop;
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
        const offset = screenTotal - drawn;

        /* فقط وقتی تغییر محسوس است، استایل را بنویس */
        if (Math.abs(offset - paintedOffset) > 0.5) {
          paintedOffset = offset;
          route.style.strokeDashoffset = `${offset}`;
        }
      }

      /* ایستگاه همان لحظه‌ای «فعلی» می‌شود که نوکِ نوار به لبهٔ دایره
         برسد. داخل دایره خط با ماسک بریده شده، پس اگر تا مرکز صبر
         کنیم نوار زودتر از دایره می‌رسد و دو تا از هم جدا می‌افتند. */
      const edge = mobileQuery.matches ? 26 : reachPad;
      let index = -1;
      for (let i = 0; i < nodeYs.length; i += 1) {
        if (y >= nodeYs[i] - edge) index = i;
      }

      if (index !== activeIndex) {
        activeIndex = index;
        stations.forEach((_, i) => {
          const reached = i <= index;
          const current = i === index;
          const station = stationRefs.current[i];

          station?.classList.toggle(styles.isReached, reached);
          station?.classList.toggle(styles.isCurrent, current);
        });
      }
    };

    /* پیشرفت با اسکرول خطی است و هیچ ضریبی ندارد؛ نوکِ نوار دقیقاً
       همان‌جایی است که خطِ دید کاربر روی بخش نشسته. */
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
            {/* خط از زیر هر دایره رد نمی‌شود: دور هر ایستگاه یک سوراخ
                در ماسک هست تا نوشتهٔ داخل دایره روی خط نیفتد و خودِ
                دایره هم هیچ پس‌زمینه‌ای لازم نداشته باشد. */}
            <defs>
              <mask
                id="path-route-mask"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width={VIEW_W}
                height={VIEW_H}
              >
                <rect
                  x="0"
                  y="0"
                  width={VIEW_W}
                  height={VIEW_H}
                  fill="#fff"
                />
                {stations.map((station, i) => (
                  <ellipse
                    key={station.code}
                    ref={(el) => {
                      if (el) maskRef.current[i] = el;
                    }}
                    cx={station.x}
                    cy={station.y}
                    rx={84}
                    ry={84}
                    fill="#000"
                  />
                ))}
              </mask>
            </defs>

            <path
              className={styles.routeBase}
              d={ROUTE_D}
              mask="url(#path-route-mask)"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className={styles.routeProgress}
              ref={routeRef}
              d={ROUTE_D}
              mask="url(#path-route-mask)"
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
            <article
              key={station.code}
              className={styles.station}
              data-side={station.x > VIEW_W / 2 ? "right" : "left"}
              ref={(el) => {
                stationRefs.current[i] = el;
              }}
              style={
                {
                  "--x": pctX(station.x),
                  "--y": pctY(station.y),
                } as CSSProperties
              }
            >
              <span className={styles.code} dir="ltr">
                {station.code}
              </span>
              <h3 className={styles.cardTitle}>{station.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
