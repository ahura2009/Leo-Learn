"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Companion.module.css";

/* هر نقش تصویر و گفت‌وگوی خودش را دارد. چرخه هر ۳٫۸ ثانیه یک‌بار
   جلو می‌رود و بعد از نقش چهارم به اولی برمی‌گردد. */
type Talk = { who: "leo" | "you"; en: string };

const roles: {
  name: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  /** سه حبابِ همان نقش: سلام لئو، جواب تو، واکنش لئو */
  talk: Talk[];
}[] = [
  {
    name: "گارسون کافه",
    image: "/images/Leo/leo-barista.webp",
    alt: "لئو با پیش‌بند گارسون کافه",
    width: 1235,
    height: 1274,
    talk: [
      { who: "leo", en: "Hi! What can I get you?" },
      { who: "you", en: "I'd like a latte, please." },
      { who: "leo", en: "Sure. Small, medium or large?" },
    ],
  },
  {
    name: "مصاحبه‌گر",
    image: "/images/Leo/leo-interview.webp",
    alt: "لئو در نقش مصاحبه‌گر شغلی",
    width: 1254,
    height: 1254,
    talk: [
      { who: "leo", en: "So, tell me about yourself." },
      { who: "you", en: "I've been a designer for three years." },
      { who: "leo", en: "Interesting. Why do you want this job?" },
    ],
  },
  {
    name: "همکار جدید",
    image: "/images/Leo/leo-colleague.webp",
    alt: "لئو در نقش همکار جدید",
    width: 1235,
    height: 1274,
    talk: [
      { who: "leo", en: "Hey, I'm Sam. First day here?" },
      { who: "you", en: "Yes, it's my first day. Nice to meet you." },
      { who: "leo", en: "Welcome! Let me show you around." },
    ],
  },
  {
    name: "پزشک",
    image: "/images/Leo/leo-doctor.webp",
    alt: "لئو در نقش پزشک",
    width: 1235,
    height: 1274,
    talk: [
      { who: "leo", en: "What seems to be the problem?" },
      { who: "you", en: "I've had a sore throat for three days." },
      { who: "leo", en: "Do you have a fever too?" },
    ],
  },
];

const COUNT = roles.length;
/** زاویهٔ هر کارت روی حلقه */
const STEP_DEG = 360 / COUNT;

/* چرخه کندتر از قبل است تا سه حبابِ هر نقش فرصت خواندن داشته باشند. */
const ROTATE_MS = 3800;
/** مدت انتقال در CSS — باید با transition در Companion.module.css یکی باشد */
const MOVE_MS = 1250;
/** رفتنِ حباب‌های قبلی — باید با انیمیشن خروج در Companion.module.css یکی باشد */
const EXIT_MS = 150;

/* هر کارت روی حلقه می‌چرخد و هم‌زمان در جای خودش کمی برمی‌گردد تا رو به
   دوربین بماند. اگر پادچرخش را کامل بدهیم کارت هیچ‌وقت زاویه نمی‌گیرد
   و سه‌بعدی دیده نمی‌شود؛ اگر ندهیم، کارت مثل وجه استوانه از ۹۰ درجه
   می‌گذرد و پشتش ظاهر می‌شود. راه میانه: زاویهٔ هر کارت را از سینوس
   موقعیتش بگیر — جلو و ته صفر، دو طرف در بیشترین حد. این‌طور زاویه
   همیشه در این بازه می‌ماند، متقارن است، و با حرکت حلقه پیوسته عوض
   می‌شود. */
const TURN = 32;

/** بلندشدن کارت پشتی — معادل کج‌بودن جزئی محور حلقه (درصدِ بلندی کارت) */
const LIFT = 17;

const REDUCED = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion() {
  return window.matchMedia(REDUCED).matches;
}

export function Companion() {
  const [active, setActive] = useState(0);
  /* شمارندهٔ گام‌ها. هیچ‌وقت به صفر برنمی‌گردد و فقط بالا می‌رود، تا
     زاویهٔ حلقه پیوسته بماند و کارت‌ها دور بزنند، نه اینکه از یک لبهٔ
     صفحه به لبهٔ دیگر بپرند. همیشه با active هم‌ارز است (mod ۴). */
  const [phase, setPhase] = useState(0);
  /* وقتی کاربر نقشی را انتخاب می‌کند که چند خانه دورتر است، به‌جای
     پرش مستقیم، خانه‌به‌خانه دور حلقه می‌چرخیم. تا رسیدن به هدف،
     این مقدار شمارش معکوس گام‌های باقی‌مانده است. */
  const [stepsLeft, setStepsLeft] = useState(0);
  // با هر انتخاب کاربر، شمارنده بالا می‌رود و تایمر خودکار از نو شروع می‌شود
  const [tick, setTick] = useState(0);

  const step = useCallback(() => {
    setPhase((p) => p + 1);
    setActive((a) => (a + 1) % COUNT);
  }, []);

  /* چرخش خودکار. کلیک کاربر آن را متوقف نمی‌کند — فقط از نقش
     انتخاب‌شده ادامه می‌دهد، به همین دلیل tick در وابستگی‌هاست.
     وقتی در حال گام‌برداشتن به سمت هدف هستیم، تایمر خودکار
     دخالت نمی‌کند. */
  useEffect(() => {
    if (stepsLeft > 0) return;
    if (prefersReducedMotion()) return;

    const id = setInterval(step, ROTATE_MS);
    return () => clearInterval(id);
  }, [phase, tick, stepsLeft, step]);

  /* گام‌های انتخاب کاربر — یکی‌یکی، با همان سرعت حرکت عادی */
  useEffect(() => {
    if (stepsLeft <= 0) return;

    const id = setTimeout(() => {
      step();
      setStepsLeft((n) => n - 1);
    }, MOVE_MS);

    return () => clearTimeout(id);
  }, [stepsLeft, phase, step]);

  /* کلیک روی نقش.
     اگر نقش یکی جلوتر است، یک گام. اگر چند خانه دورتر است،
     همان تعداد گام دور حلقه — نه پرش مستقیم. این‌طور لئوی پشتی با
     همان چرخش حلقه می‌آید جلو، نه با ظاهر شدن ناگهانی. */
  const select = (index: number) => {
    if (index === active) return;

    // چند گام رو به جلو لازم است تا به این نقش برسیم
    const distance = ((index - active) % COUNT + COUNT) % COUNT;

    if (prefersReducedMotion()) {
      setPhase((p) => p + distance);
      setActive(index);
      setStepsLeft(0);
    } else {
      setStepsLeft(distance - 1);
      step();
    }
    setTick((t) => t + 1);
  };

  /* گفت‌وگوی سمت راست با نقش فعال عوض می‌شود، نه با پرش:
     اول حباب‌های نقش قبلی کوتاه بیرون می‌روند، بعد حباب‌های نقش تازه
     یکی‌یکی و پلکانی می‌آیند. «در حال رفتن» از اختلافِ نقش فعال با
     نقشِ نمایش‌داده‌شده در می‌آید، نه از یک state جدا. */
  const [shown, setShown] = useState(0);
  const leaving = active !== shown;

  useEffect(() => {
    if (active === shown) return;

    const id = window.setTimeout(
      () => setShown(active),
      /* با «کم‌کردن حرکت»، متن مستقیم عوض می‌شود. */
      prefersReducedMotion() ? 0 : EXIT_MS,
    );

    return () => window.clearTimeout(id);
  }, [active, shown]);

  const shownRole = roles[shown];

  return (
    <section
      id="leo"
      className={styles.companion}
      aria-labelledby="companion-title"
    >
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="companion-title" className={styles.title}>
            با <span className={styles.titleAccent}>لئو</span> آشنا شو!
          </h2>

          {/* گفت‌وگوی همان نقش — با هر چرخش حلقه، سه حباب عوض می‌شوند */}
          <div
            className={`${styles.thread} ${
              leaving ? styles.threadLeaving : ""
            }`}
          >
            {shownRole.talk.map((bubble, index) => (
              <div
                key={`${shown}-${index}`}
                className={`${styles.turn} ${
                  bubble.who === "you" ? styles.turnYou : ""
                } ${bubble.who === "leo" && index > 0 ? styles.turnFollow : ""}`}
                style={{ "--i": index } as React.CSSProperties}
              >
                {bubble.who === "leo" && index === 0 ? (
                  <span className={styles.avatar} aria-hidden="true">
                    <Image
                      src={assetPath(shownRole.image)}
                      alt=""
                      width={shownRole.width}
                      height={shownRole.height}
                      sizes="64px"
                      className={styles.avatarImage}
                    />
                  </span>
                ) : null}

                {bubble.who === "leo" ? (
                  <div className={styles.bubbleLeo}>
                    <span className={styles.who}>لئو · {shownRole.name}</span>
                    <p className={styles.line} dir="ltr">
                      {bubble.en}
                    </p>
                  </div>
                ) : (
                  <div className={styles.bubbleYou}>
                    <span className={styles.whoYou}>تو</span>
                    <p className={styles.line} dir="ltr">
                      {bubble.en}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className={styles.note}>
            لئو در هر موقعیت <span className={styles.noteKey}>نقش طرف مقابل</span>{" "}
            را بازی می‌کند، جوابت را می‌شنود و{" "}
            <span className={styles.noteKey}>گفت‌وگو</span> را جلو می‌برد.
          </p>
        </Reveal>

        {/* چهار نقش، روی یک حلقهٔ چرخان */}
        <Reveal className={styles.stage} delay={120}>
          <div className={styles.media}>
            <span className={styles.mediaGlow} aria-hidden="true" />
            <div className={styles.mediaStage}>
              <span className={styles.floorGlow} aria-hidden="true" />

              <div className={styles.mediaRing}>
                {roles.map((role, index) => {
                  /* موقعیت کارت روی حلقه. با هر گام ۹۰ درجه کم می‌شود،
                     پس زاویه همیشه پیوسته است و کارت مسیر کمانی را
                     طی می‌کند، نه خط راست. */
                  const posDeg = (index - phase) * STEP_DEG;

                  // زاویهٔ نرمال‌شده در بازهٔ ‎-۱۸۰..۱۸۰‎ برای محاسبهٔ عمق
                  const norm = (((posDeg % 360) + 540) % 360) - 180;
                  const rad = (norm * Math.PI) / 180;
                  const depth = (1 - Math.cos(rad)) / 2; // ۰ جلو، ۱ ته
                  /* زاویهٔ کارت دور محور خودش. از --pos کم می‌شود تا
                     موقعیت کارت روی حلقه عوض نشود؛ فقط سرِ جای خودش
                     می‌گردد. */
                  const turnDeg = TURN * Math.sin(rad);

                  const r = (n: number) => Math.round(n * 1000) / 1000;
                  const style = {
                    "--pos": `${r(posDeg)}deg`,
                    "--psi": `${r(turnDeg - posDeg)}deg`,
                    "--lift": `${r(-depth * LIFT)}%`,
                    "--scale": `${r(1 - depth * 0.4)}`,
                    "--blur": `${r(depth * 3.2)}px`,
                    /* عمق با تیره‌شدن نشان داده می‌شود، نه شفافیت. با
                       شفافیت، کارت‌های لایه‌های پشتی از روی هم دیده
                       می‌شدند و وسط حرکت تصویر گِل می‌شد. */
                    "--alpha": `${r(1 - depth * 0.18)}`,
                    "--dim": `${r(1 - depth * 0.42)}`,
                    /* ترتیب لایه‌ها از عمق می‌آید، نه از ترتیب DOM. بدون
                       این، لئوی پشتی روی لئوی جلو نقاشی می‌شود. مقدار
                       اعشاری نیست (z-index صحیح می‌خواهد) و با همان مدت
                       حرکت میان‌یابی می‌شود تا وسط راه نپرد. */
                    "--z": `${Math.round(160 - depth * 120)}`,
                  } as React.CSSProperties;

                  return (
                    <Image
                      key={role.name}
                      src={assetPath(role.image)}
                      alt={index === active ? role.alt : ""}
                      width={role.width}
                      height={role.height}
                      sizes="min(80vw, 560px)"
                      aria-hidden={index !== active}
                      loading="eager"
                      preload={index === 0}
                      className={`${styles.mediaImage} ${
                        index === active ? styles.mediaImageActive : ""
                      }`}
                      style={style}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* نام چهار نقش — فقط عنوان، بدون توضیح؛ هر کدام حلقه را می‌چرخاند */}
          <ul className={styles.roles}>
            {roles.map((role, index) => (
              <li key={role.name}>
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-pressed={active === index}
                  className={`${styles.role} ${
                    active === index ? styles.roleActive : ""
                  }`}
                >
                  <span className={styles.roleDot} aria-hidden="true" />
                  {role.name}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
