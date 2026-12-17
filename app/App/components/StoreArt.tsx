"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { assetPath } from "@/lib/asset-path";
import { fa } from "../lib/curriculum";
import type { ItemTone, StoreItem } from "../lib/store-catalog";
import s from "../store.module.css";

/* تصویرسازی اختصاصی فروشگاه. هر آیتم نقش خودش را دارد و همهٔ شکل‌ها
   برداری و فلت‌اند: رنگ‌ها از توکن‌های tone (کلاس‌های toneX در
   store.module.css) می‌آیند تا در هر دو تم تیره و روشن درست بنشینند. */

type ArtProps = { tone: ItemTone };

/* ---------- قاب‌ها ---------- */

/* حلقه و تزئینات هر قاب، بدون چهره — هم در کارت ویترین و هم دور عکس
   واقعی پروفایل در صفحهٔ جزئیات می‌نشیند. */
export function FrameRing({ id }: { id: string }) {
  switch (id) {
    case "ring-sky":
    case "ring-sunny":
    case "ring-green":
      return (
        <>
          <circle cx="60" cy="60" r="38" className={s.ringA} />
          <circle cx="60" cy="60" r="43" className={s.ringHair} />
        </>
      );
    case "ring-double":
      return (
        <>
          <circle cx="60" cy="60" r="41" className={s.ringBold} />
          <circle cx="60" cy="60" r="34" className={s.ringThin} />
        </>
      );
    case "frame-explorer":
      return (
        <>
          <circle cx="60" cy="60" r="36" className={s.ringA} />
          {/* هشت نشان قطب‌نما دور قاب */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="60"
              y1="60"
              x2="60"
              y2="14"
              className={i % 2 === 0 ? s.tickLong : s.tickShort}
              transform={`rotate(${i * 45} 60 60)`}
            />
          ))}
          {/* ستارهٔ چهارپرِ بالای قاب */}
          <path d="M60 2 L63.5 10.5 L72 14 L63.5 17.5 L60 26 L56.5 17.5 L48 14 L56.5 10.5 Z" className={s.fillSky} />
          <circle cx="60" cy="14" r="2.4" className={s.fillPaper} />
        </>
      );
    case "frame-cafe":
      return (
        <>
          <circle cx="60" cy="60" r="36" className={s.ringA} />
          {/* فنجان روی لبهٔ بالای قاب */}
          <path d="M49 15 H71 V24 a5 5 0 0 1 -5 5 H54 a5 5 0 0 1 -5 -5 Z" className={s.fillPaper} />
          <path d="M71 17 h3 a4 4 0 0 1 0 8 h-3" className={s.strokeDeep2} />
          <path d="M55 11 c-2 -2 2 -4 0 -6 M61 11 c-2 -2 2 -4 0 -6 M67 11 c-2 -2 2 -4 0 -6" className={s.steam} />
          {/* دانه‌های قهوه پایین قاب */}
          <ellipse cx="50" cy="103" rx="3.4" ry="2.2" className={s.fillDeep} transform="rotate(-25 50 103)" />
          <ellipse cx="70" cy="103" rx="3.4" ry="2.2" className={s.fillDeep} transform="rotate(25 70 103)" />
        </>
      );
    case "frame-rain":
      return (
        <>
          <circle cx="60" cy="60" r="36" className={s.ringA} />
          {/* چتر بالای قاب */}
          <path d="M37 16 A23 23 0 0 1 83 16 Z" className={s.fillPaper} />
          <path d="M37 16 A23 23 0 0 1 46 2.5 V16 Z M46 16 V2.5 A23 23 0 0 1 60 16 Z M60 16 A23 23 0 0 1 74 2.5 V16 Z M74 16 V2.5 A23 23 0 0 1 83 16 Z" className={s.fillA} />
          <path d="M60 16 V33 a4 4 0 0 0 8 0" className={s.strokeDeep2} />
          {/* قطره‌های باران */}
          <path d="M28 44 c-2 3 -2 5 0 6.4 c2 -1.4 2 -3.4 0 -6.4 Z" className={s.fillA} />
          <path d="M92 44 c-2 3 -2 5 0 6.4 c2 -1.4 2 -3.4 0 -6.4 Z" className={s.fillA} />
          <path d="M92 78 c-2 3 -2 5 0 6.4 c2 -1.4 2 -3.4 0 -6.4 Z" className={s.fillDeep} />
          <path d="M28 78 c-2 3 -2 5 0 6.4 c2 -1.4 2 -3.4 0 -6.4 Z" className={s.fillDeep} />
        </>
      );
    case "frame-eternal":
      return (
        <>
          <circle cx="60" cy="60" r="36" className={s.ringA} />
          {/* شاخه‌های افتخار دو طرف */}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={i}>
              <ellipse cx="26" cy={44 + i * 8} rx="6.4" ry="3" className={s.fillDeep} transform={`rotate(${-40 + i * 14} 26 ${44 + i * 8})`} />
              <ellipse cx="94" cy={44 + i * 8} rx="6.4" ry="3" className={s.fillDeep} transform={`rotate(${40 - i * 14} 94 ${44 + i * 8})`} />
            </g>
          ))}
          {/* تاج بالای قاب */}
          <path d="M42 17 L47 5 L53.5 13 L60 2 L66.5 13 L73 5 L78 17 Z" className={s.fillGold} />
          <rect x="42" y="17" width="36" height="4.4" rx="2.2" className={s.fillGoldDeep} />
          <circle cx="60" cy="10.5" r="2" className={s.fillPaper} />
          <path d="M60 98 L62.6 103.4 L68 104.2 L64 108 L65 113.4 L60 110.6 L55 113.4 L56 108 L52 104.2 L57.4 103.4 Z" className={s.fillGold} />
        </>
      );
    default:
      return <circle cx="60" cy="60" r="38" className={s.ringA} />;
  }
}

function FrameArt({ id, tone }: { id: string; tone: ItemTone }) {
  return (
    <span className={s.artBox} data-tone={tone}>
      <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
        <circle cx="60" cy="60" r="27" className={s.sil} />
        <circle cx="60" cy="52" r="10.5" className={s.sil} />
        <path d="M42 84 a18 15 0 0 1 36 0 Z" className={s.sil} />
        <FrameRing id={id} />
      </svg>
    </span>
  );
}

/* ---------- جلوه‌ها ---------- */

function Star4({ x, y, size, className }: { x: number; y: number; size: number; className: string }) {
  return (
    <path
      d={`M0 ${-size} L${size * 0.26} ${-size * 0.26} L${size} 0 L${size * 0.26} ${size * 0.26} L0 ${size} L${-size * 0.26} ${size * 0.26} L${-size} 0 L${-size * 0.26} ${-size * 0.26} Z`}
      className={className}
      transform={`translate(${x} ${y})`}
    />
  );
}

function Leaf({ x, y, rot, className }: { x: number; y: number; rot: number; className: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-9 0 C -4 -7, 5 -7, 10 0 C 5 7, -4 7, -9 0 Z" className={className} />
      <path d="M-8 0 H8" className={s.leafRib} />
    </g>
  );
}

function EffectArt({ id }: { id: string }) {
  switch (id) {
    case "fx-sparkle":
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <Star4 x={60} y={56} size={26} className={s.fillGold} />
          <Star4 x={28} y={34} size={11} className={s.fillA} />
          <Star4 x={92} y={40} size={13} className={s.fillA} />
          <Star4 x={86} y={88} size={9} className={s.fillGold} />
          <Star4 x={34} y={86} size={8} className={s.fillGold} />
          <circle cx="50" cy="96" r="2.6" className={s.fillA} />
          <circle cx="72" cy="26" r="2.2" className={s.fillDeep} />
        </svg>
      );
    case "fx-leaf":
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <Leaf x={34} y={28} rot={-35} className={s.fillA} />
          <Leaf x={78} y={30} rot={40} className={s.fillDeep} />
          <Leaf x={62} y={60} rot={-15} className={s.fillGold} />
          <Leaf x={30} y={74} rot={55} className={s.fillDeep} />
          <Leaf x={86} y={80} rot={-50} className={s.fillA} />
          <Leaf x={54} y={98} rot={12} className={s.fillDeep} />
          <circle cx="98" cy="52" r="2.4" className={s.fillA} />
          <circle cx="16" cy="50" r="2" className={s.fillDeep} />
        </svg>
      );
    case "fx-confetti":
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <rect x="50" y="18" width="9" height="22" rx="3" className={s.fillA} transform="rotate(-24 54 29)" />
          <rect x="80" y="36" width="9" height="22" rx="3" className={s.fillGold} transform="rotate(32 84 47)" />
          <rect x="26" y="40" width="9" height="22" rx="3" className={s.fillSky} transform="rotate(48 30 51)" />
          <rect x="74" y="76" width="9" height="22" rx="3" className={s.fillDeep} transform="rotate(-36 78 87)" />
          <rect x="36" y="78" width="9" height="22" rx="3" className={s.fillA} transform="rotate(14 40 89)" />
          <circle cx="58" cy="34" r="5" className={s.fillDeep} />
          <circle cx="96" cy="64" r="4" className={s.fillSky} />
          <circle cx="24" cy="68" r="4" className={s.fillGold} />
          <circle cx="60" cy="66" r="4.6" className={s.fillA} />
          <circle cx="56" cy="96" r="3.6" className={s.fillSky} />
          <path d="M44 56 q6 -8 12 0" className={s.strokeInk2} />
        </svg>
      );
    case "fx-starfall":
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <rect x="10" y="14" width="100" height="92" rx="18" className={s.fillNavyDeep} />
          <circle cx="30" cy="34" r="1.8" className={s.fillPaper} />
          <circle cx="88" cy="30" r="1.6" className={s.fillPaper} />
          <circle cx="70" cy="52" r="1.4" className={s.fillPaper} />
          <circle cx="40" cy="76" r="1.6" className={s.fillPaper} />
          <circle cx="96" cy="84" r="1.8" className={s.fillPaper} />
          <circle cx="22" cy="60" r="1.3" className={s.fillPaper} />
          {/* سه شهاب دنباله‌دار */}
          <path d="M24 28 L52 48" className={s.meteorTail} />
          <Star4 x={54} y={50} size={8} className={s.fillGold} />
          <path d="M54 26 L84 52" className={s.meteorTailSky} />
          <Star4 x={86} y={54} size={7} className={s.fillSky} />
          <path d="M46 64 L72 88" className={s.meteorTail} />
          <Star4 x={74} y={90} size={9} className={s.fillGold} />
        </svg>
      );
    case "fx-firework":
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <Firework x={36} y={38} r={22} rays={10} className={s.burstA} />
          <Firework x={84} y={44} r={18} rays={8} className={s.burstGold} />
          <Firework x={60} y={86} r={20} rays={10} className={s.burstSky} />
          <circle cx="36" cy="38" r="4" className={s.fillPaper} />
          <circle cx="84" cy="44" r="3.2" className={s.fillPaper} />
          <circle cx="60" cy="86" r="3.4" className={s.fillPaper} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
          <Star4 x={60} y={60} size={24} className={s.fillA} />
        </svg>
      );
  }
}

function Firework({ x, y, r, rays, className }: { x: number; y: number; r: number; rays: number; className: string }) {
  return (
    <g>
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * (r * 0.35)}
            y1={y + Math.sin(a) * (r * 0.35)}
            x2={x + Math.cos(a) * r}
            y2={y + Math.sin(a) * r}
            className={className}
          />
        );
      })}
    </g>
  );
}

/* ---------- تم‌های مسیر ---------- */

/* مسیر یادگیریِ کوچک داخل هر تم: یک خط مارپیچ و چهار دایرهٔ درس */
function PathMotif({ className, done, next }: { className: string; done: string; next: string }) {
  return (
    <g>
      <path d="M18 102 C 40 92, 46 78, 64 74 S 98 66, 104 50" className={className} />
      <circle cx="22" cy="101" r="7.5" className={done} />
      <circle cx="58" cy="77" r="7.5" className={done} />
      <circle cx="88" cy="65" r="7.5" className={next} />
      <circle cx="104" cy="48" r="6" className={className} />
    </g>
  );
}

function ThemeArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
      <rect x="6" y="10" width="108" height="100" rx="20" className={s.themeFrame} />
      {id === "theme-cafe" && (
        <>
          <rect x="6" y="10" width="108" height="100" rx="20" className={s.themeBgCafe} />
          <circle cx="86" cy="36" r="15" className={s.themeSun} />
          {/* سایبان کافه */}
          <path d="M6 30 H114 V10 H6 Z" className={s.themeCafeRoof} />
          <path d="M12 30 a10 9 0 0 0 20 0 Z M32 30 a10 9 0 0 0 20 0 Z M52 30 a10 9 0 0 0 20 0 Z M72 30 a10 9 0 0 0 20 0 Z M92 30 a10 9 0 0 0 20 0 Z" className={s.themeCafeAwning} />
          <path d="M16 110 V72 a10 10 0 0 1 10 -10 H38 a10 10 0 0 1 10 10 V110 Z" className={s.themeCafeWindow} />
          <path d="M32 110 V62" className={s.themeCafeMullion} />
          <PathMotif className={s.themePathDark} done={s.themeNodeGold} next={s.themeNodePaper} />
        </>
      )}
      {id === "theme-mist" && (
        <>
          <rect x="6" y="10" width="108" height="100" rx="20" className={s.themeBgMist} />
          {/* خط افق شهر در مه */}
          <path d="M14 70 V52 h10 V62 h8 V44 h12 V64 h10 V56 h10 V68 h12 V52 h10 V60 h12 V70 Z" className={s.themeCity} />
          <rect x="10" y="72" width="100" height="7" rx="3.5" className={s.themeFog} />
          <rect x="22" y="84" width="86" height="6" rx="3" className={s.themeFog} />
          {/* اتوبوس قرمز کوچک */}
          <rect x="24" y="58" width="30" height="13" rx="4" className={s.themeBus} />
          <rect x="27" y="61" width="7" height="5" rx="1.5" className={s.themeFog} />
          <rect x="36" y="61" width="7" height="5" rx="1.5" className={s.themeFog} />
          <circle cx="31" cy="72" r="3" className={s.themePathDark} />
          <circle cx="47" cy="72" r="3" className={s.themePathDark} />
          <PathMotif className={s.themePathInk} done={s.themeNodeSky} next={s.themeNodePaper} />
        </>
      )}
      {id === "theme-london" && (
        <>
          <rect x="6" y="10" width="108" height="100" rx="20" className={s.themeBgNight} />
          <circle cx="32" cy="34" r="10" className={s.themeMoon} />
          <circle cx="36" cy="30" r="9" className={s.themeBgNight} />
          <circle cx="58" cy="26" r="1.5" className={s.themeStar} />
          <circle cx="96" cy="34" r="1.6" className={s.themeStar} />
          <circle cx="76" cy="44" r="1.3" className={s.themeStar} />
          <circle cx="18" cy="56" r="1.3" className={s.themeStar} />
          {/* برج ساعت */}
          <path d="M80 110 V44 h14 V110 Z" className={s.themeTower} />
          <path d="M80 44 L87 24 L94 44 Z" className={s.themeTower} />
          <circle cx="87" cy="58" r="5" className={s.themeClock} />
          <path d="M87 55 V58 L89 59" className={s.themePathInk} />
          <path d="M14 110 V86 h16 V96 h12 V80 h14 V110 Z" className={s.themeTower} />
          <PathMotif className={s.themePathGold} done={s.themeNodeGold} next={s.themeNodePaper} />
        </>
      )}
      {id === "theme-sahara" && (
        <>
          <rect x="6" y="10" width="108" height="100" rx="20" className={s.themeBgNight} />
          <circle cx="86" cy="34" r="9" className={s.themeMoon} />
          <circle cx="90" cy="31" r="8" className={s.themeBgNight} />
          <circle cx="26" cy="28" r="1.6" className={s.themeStar} />
          <circle cx="46" cy="40" r="1.4" className={s.themeStar} />
          <circle cx="62" cy="24" r="1.6" className={s.themeStar} />
          <circle cx="100" cy="50" r="1.3" className={s.themeStar} />
          {/* تپه‌های کویری */}
          <path d="M6 84 C 28 64, 52 70, 72 86 S 104 96, 114 84 V110 H6 Z" className={s.themeDuneBack} />
          <path d="M6 98 C 30 82, 56 88, 80 98 S 104 102, 114 96 V110 H6 Z" className={s.themeDuneFront} />
          <PathMotif className={s.themePathDark} done={s.themeNodePaper} next={s.themeNodeGold} />
        </>
      )}
    </svg>
  );
}

/* ---------- مهرهای سفری ---------- */

function StampArt({ id }: { id: string }) {
  const punches = [34, 46, 58, 70, 82];
  return (
    <svg viewBox="0 0 120 120" className={s.artSvg} aria-hidden="true">
      {/* لبهٔ دندانه‌دار تمبر با برش‌های هم‌رنگ زمینه */}
      <rect x="24" y="18" width="72" height="84" rx="6" className={s.fillPaper} />
      {punches.map((x) => (
        <g key={x}>
          <circle cx={x} cy="18" r="3.2" className={s.fillPunch} />
          <circle cx={x} cy="102" r="3.2" className={s.fillPunch} />
          <circle cx="24" cy={x === 34 ? 30 : x === 46 ? 42 : x === 58 ? 60 : x === 70 ? 78 : 90} r="3.2" className={s.fillPunch} />
          <circle cx="96" cy={x === 34 ? 30 : x === 46 ? 42 : x === 58 ? 60 : x === 70 ? 78 : 90} r="3.2" className={s.fillPunch} />
        </g>
      ))}
      <rect x="30" y="24" width="60" height="72" rx="3" className={s.stampInner} />

      {id === "stamp-birmingham" ? (
        <>
          {/* اتوبوس قرمز دوطبقه زیر باران */}
          <rect x="42" y="46" width="36" height="26" rx="6" className={s.fillCoral} />
          <rect x="46" y="51" width="12" height="7" rx="2" className={s.fillPaper} />
          <rect x="62" y="51" width="12" height="7" rx="2" className={s.fillPaper} />
          <rect x="46" y="62" width="28" height="4" rx="2" className={s.fillPaper} />
          <circle cx="51" cy="74" r="4" className={s.fillNavyDeep} />
          <circle cx="69" cy="74" r="4" className={s.fillNavyDeep} />
          <path d="M38 38 l-3 7 M52 36 l-3 7 M66 36 l-3 7 M80 38 l-3 7" className={s.rainTick} />
          <text x="60" y="89" textAnchor="middle" className={s.stampText}>
            BIRMINGHAM
          </text>
        </>
      ) : (
        <>
          {/* فنجان بخاردار */}
          <path d="M44 54 H74 V68 a10 10 0 0 1 -10 10 H54 a10 10 0 0 1 -10 -10 Z" className={s.fillA} />
          <path d="M74 57 h4 a6 6 0 0 1 0 12 h-4" className={s.strokeDeep2} />
          <path d="M52 48 c-2 -3 2 -5 0 -8 M60 48 c-2 -3 2 -5 0 -8 M68 48 c-2 -3 2 -5 0 -8" className={s.steam} />
          <path d="M46 83 q14 6 28 0" className={s.strokeDeep2} />
          <text x="60" y="94" textAnchor="middle" className={s.stampText}>
            CAFE
          </text>
        </>
      )}
    </svg>
  );
}

/* ---------- کارت‌های کلکسیونی لئو ---------- */

function LeoCardArt({ item }: { item: StoreItem }) {
  const number = item.id === "card-colleague" ? 1 : item.id === "card-barista" ? 2 : item.id === "card-doctor" ? 3 : 4;
  return (
    <div className={s.leoCard} data-tone={item.tone}>
      <span className={s.leoCardCorner} aria-hidden="true" />
      <Image
        src={assetPath(item.image!)}
        width={420}
        height={420}
        alt=""
        sizes="160px"
        className={s.leoCardImg}
      />
      <span className={s.leoCardNo}>کارت {fa(String(number).padStart(2, "0"))}</span>
    </div>
  );
}

/* ---------- انتخابگر تصویر ---------- */

export function StoreArt({ item }: { item: StoreItem }) {
  switch (item.preview) {
    case "frame":
      return <FrameArt id={item.id} tone={item.tone} />;
    case "effect":
      return (
        <span className={s.artBox} data-tone={item.tone}>
          <EffectArt id={item.id} />
        </span>
      );
    case "theme":
      return (
        <span className={s.artBox} data-tone={item.tone}>
          <ThemeArt id={item.id} />
        </span>
      );
    case "card":
      return <LeoCardArt item={item} />;
    case "stamp":
      return (
        <span className={s.artBox} data-tone={item.tone}>
          <StampArt id={item.id} />
        </span>
      );
  }
}

/* ---------- پیش‌نمایش زندهٔ صفحهٔ جزئیات ---------- */

/* قاب روی عکس واقعی پروفایل */
export function FrameOnAvatar({ item }: { item: StoreItem }) {
  return (
    <div className={s.avatarPreview} data-tone={item.tone}>
      <div className={s.avatarPhoto}>
        <Image src={assetPath("/images/avatars/avatar-03.webp")} width={104} height={104} alt="عکس پروفایل تو" />
      </div>
      <svg viewBox="0 0 120 120" className={s.avatarRingOverlay} aria-hidden="true">
        <FrameRing id={item.id} />
      </svg>
    </div>
  );
}

export type EffectParticle = { id: number; dx: number; dy: number; rot: number; delay: number; kind: number };

/* پیش‌نمایش تم: همان تم روی یک مسیر نمونه */
export function ThemeDemo({ item }: { item: StoreItem }) {
  return (
    <div className={s.themeDemo} data-tone={item.tone} aria-hidden="true">
      <svg viewBox="0 0 240 128" className={s.themeDemoSvg}>
        <rect x="0" y="0" width="240" height="128" rx="18" className={s.themeDemoBg} />
        <path d="M28 108 C 70 96, 84 70, 126 62 S 196 46, 214 24" className={s.themeDemoPath} />
        {[
          { x: 34, y: 106 },
          { x: 98, y: 76 },
          { x: 162, y: 56 },
          { x: 212, y: 26 },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={i === 3 ? 12 : 16} className={i < 3 ? s.themeDemoNodeDone : s.themeDemoNodeNext} />
            {i < 3 && <path d={`M${p.x - 6} ${p.y} l4.5 4.5 L${p.x + 7} ${p.y - 5}`} className={s.themeDemoCheck} />}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ذره‌های جلوه‌ها؛ موقعیت با متغیرهای CSS انیمیشن می‌گیرد */
export function EffectStage({
  item,
  playing,
  particles,
}: {
  item: StoreItem;
  playing: boolean;
  particles: EffectParticle[];
}) {
  return (
    <div className={s.fxStage} data-tone={item.tone} data-playing={playing} aria-hidden="true">
      <div className={s.fxArt}>
        <StoreArt item={item} />
      </div>
      {playing && (
        <div className={s.fxParticles}>
          {particles.map((p) => (
            <span
              key={p.id}
              className={s.fxParticle}
              data-kind={p.kind}
              style={
                {
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--rot": `${p.rot}deg`,
                  "--delay": `${p.delay}ms`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* کارت بزرگ‌نمایی آیتم در قاب ویترین (برای کارت‌ها تکان ملایم) */
export function CollectibleStage({ item, children }: { item: StoreItem; children: ReactNode }) {
  return (
    <div className={s.collectibleStage} data-tone={item.tone}>
      {children}
    </div>
  );
}
