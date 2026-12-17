"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import type { LeagueId } from "../lib/league";
import l from "../league.module.css";

/* نشان هر لیگ: یک مدال گردِ سه‌بعدیِ نرم با لبهٔ رنگی، صفحهٔ فرورفتهٔ تیره و
   نماد اختصاصی همان لیگ. هندسه و متریال هر نُه مدال یکی است تا یک خانوادهٔ
   بصری بسازند و فقط رنگ و نماد عوض می‌شود. رنگ‌ها از متغیرهای
   --lg-* روی [data-league] می‌آیند (league.module.css) و همه مشتق از
   توکن‌های برندند؛ گرادیان‌ها در همین نمونه ساخته می‌شوند تا متغیرها را
   از همان عنصر لیگ بگیرند. */

type EmblemIds = { rim: string; face: string; sym: string };

/* ---------- قاب مشترک مدال ---------- */

function Medallion() {
  return (
    <>
      {/* لبهٔ زیرین؛ ضخامت سه‌بعدی مدال */}
      <circle cx="32" cy="33.6" r="27.6" fill="var(--lg-edge)" />
      {/* لبهٔ رنگی با گرادیان نور */}
      <circle cx="32" cy="31.2" r="27.6" fill="var(--g-rim)" />
      {/* برق نرم روی لبه، بالا-چپ */}
      <circle
        cx="32"
        cy="31.2"
        r="25.2"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="10 148.4"
        transform="rotate(202 32 31.2)"
        opacity="0.5"
      />
      {/* صفحهٔ داخلی فرورفته */}
      <circle cx="32" cy="31.2" r="21.6" fill="var(--g-face)" stroke="var(--lg-groove)" strokeWidth="1.7" />
      {/* بازتاب نور روی لبهٔ پایینِ صفحهٔ داخلی */}
      <circle
        cx="32"
        cy="31.2"
        r="22.4"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="20 120.7"
        transform="rotate(28 32 31.2)"
        opacity="0.24"
      />
    </>
  );
}

/* ستارهٔ چهارپر برای جرقه‌های ریز */
function Sparkle({ x, y, r = 2.6, o = 0.85 }: { x: number; y: number; r?: number; o?: number }) {
  const k = r / 3;
  return (
    <path
      transform={`translate(${x} ${y}) scale(${k})`}
      d="M0-3C.4-1 .9-.4 3 0 .9.4.4 1 0 3-.4 1-.9.4-3 0-.9-.4-.4-1 0-3Z"
      fill="var(--lg-gloss)"
      opacity={o}
    />
  );
}

/* ---------- نماد هر لیگ ---------- */

/* تازه‌کار — فرفرهٔ کاغذی چهاررنگ (رنگ‌های ابتدایی: قرمز، زرد، سبز، سفید روی زمینهٔ آبی) */
function RookieGlyph() {
  const blade = "M32 31.2 L21.2 20.6 Q32 8.8 43.4 19.8 Z";
  const shine = "M29 18.6 Q32.6 14.6 37 15.8";
  const blades: { color: string; rotate?: number }[] = [
    { color: "var(--ll-coral)" },
    { color: "var(--ll-sunny)", rotate: 90 },
    { color: "var(--ll-green)", rotate: 180 },
    { color: "var(--ll-on-primary)", rotate: 270 },
  ];
  return (
    <g>
      <circle cx="32" cy="32.6" r="17.2" fill="var(--lg-groove)" opacity="0.4" />
      {blades.map((b) => (
        <g key={b.color} transform={b.rotate ? `rotate(${b.rotate} 32 31.2)` : undefined}>
          <path d={blade} fill={b.color} stroke={b.color} strokeWidth="1.4" strokeLinejoin="round" />
          <path d={shine} fill="none" stroke="var(--lg-gloss)" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
        </g>
      ))}
      {/* دکمهٔ وسط فرفره */}
      <circle cx="32" cy="31.2" r="4.7" fill="var(--ll-on-primary)" />
      <circle cx="32" cy="31.2" r="2.1" fill="var(--ll-coral)" />
      <circle cx="31" cy="30.2" r="0.85" fill="var(--ll-on-primary)" opacity="0.9" />
      <Sparkle x={18.6} y={18} r={2.6} />
      <Sparkle x={45.4} y={42.8} r={2.2} o={0.75} />
    </g>
  );
}

/* برنز — زنگ برنزی با حلقهٔ بالا و زبانه */
function BronzeGlyph() {
  return (
    <g>
      <ellipse cx="32" cy="46.6" rx="13.6" ry="2.8" fill="var(--lg-groove)" opacity="0.45" />
      <circle cx="32" cy="14.4" r="3.1" fill="var(--g-sym)" />
      <circle cx="32" cy="14.7" r="1.25" fill="var(--lg-groove)" />
      <path
        d="M32 15.6 C24.8 15.6 21.2 20.2 20.8 26.4 C20.4 32.4 18.6 36.4 15.8 40.2 Q14.6 42.2 16.8 43.2 H47.2 Q49.4 42.2 48.2 40.2 C45.4 36.4 43.6 32.4 43.2 26.4 C42.8 20.2 39.2 15.6 32 15.6 Z"
        fill="var(--g-sym)"
      />
      <path
        d="M19.6 37.4 Q32 40.4 44.4 37.4"
        fill="none"
        stroke="var(--lg-sym-lo)"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M26 21.6 C23.4 24.2 22.6 28 22.6 31.2"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="24.4" cy="35.4" r="1.15" fill="var(--lg-gloss)" opacity="0.55" />
      <circle cx="32" cy="46.6" r="3.1" fill="var(--g-sym)" />
      {/* موج‌های زنگ در گوشهٔ بالا-راست */}
      <path
        d="M45.6 18.6 A6.6 6.6 0 0 1 48.8 24.4"
        fill="none"
        stroke="var(--lg-sym-hi)"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  );
}

/* نقره — پرِ قلم نقره‌ای */
function SilverGlyph() {
  return (
    <g transform="translate(32 31.2) scale(0.86) translate(-32 -31.2)">
      {/* پرِ قلم با دو شکافِ V روی لبهٔ بیرونی، تا با برگ اشتباه نشود */}
      <path
        d="M18 47 C18.6 37.4 21.6 31.2 26.9 25.2 C31.4 20.2 38.2 16.2 47.6 14.2 C47.7 18.9 46.95 23.2 45.44 26.89 L40.6 30.4 L42.19 32.47 C41.17 33.76 40 34.91 38.7 35.9 C37.23 37.01 35.61 38.06 33.81 39.1 L29.4 38.4 L26.97 42.69 C24.29 44.01 21.31 45.42 18 47 Z"
        fill="var(--g-sym)"
        stroke="var(--g-sym)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M18.6 46.6 Q32.8 30.6 46.8 15.2"
        fill="none"
        stroke="var(--lg-sym-lo)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M25.6 26.8 C29.6 22.8 34.6 19.6 41.2 17.4"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M24.4 39.6 C27.2 38 29.8 36.6 32.2 34.8"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </g>
  );
}

/* طلا — تاج طلایی با سه گوی */
function GoldGlyph() {
  return (
    <g>
      <ellipse cx="32" cy="46.4" rx="14.4" ry="2.6" fill="var(--lg-groove)" opacity="0.45" />
      <path
        d="M17.4 39.4 L15.8 25.6 Q15.4 22.2 18.4 23.8 L25.8 29 L30.3 18.4 Q32 14.8 33.7 18.4 L38.2 29 L45.6 23.8 Q48.6 22.2 48.2 25.6 L46.6 39.4 Z"
        fill="var(--g-sym)"
      />
      <path
        d="M19.6 36.4 L18.4 27.6 M30.4 22 L31.4 18.8"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="15.9" cy="23.2" r="2.7" fill="var(--lg-sym-hi)" />
      <circle cx="32" cy="15.6" r="3" fill="var(--lg-sym-hi)" />
      <circle cx="48.1" cy="23.2" r="2.7" fill="var(--lg-sym-hi)" />
      <rect x="16.4" y="38.4" width="31.2" height="5.8" rx="2.9" fill="var(--lg-sym)" />
      <path
        d="M19 40.6 H31.6"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="24.4" cy="41.4" r="1.2" fill="var(--lg-groove)" opacity="0.5" />
      <circle cx="32" cy="41.4" r="1.2" fill="var(--lg-groove)" opacity="0.5" />
      <circle cx="39.6" cy="41.4" r="1.2" fill="var(--lg-groove)" opacity="0.5" />
    </g>
  );
}

/* پلاتینیوم — دانهٔ برف شش‌پر */
function PlatinumGlyph() {
  const arm = (
    <>
      <path d="M32 31.2 V15.8" />
      <path d="M32 23.2 L26.6 18.2 M32 23.2 L37.4 18.2" />
    </>
  );
  return (
    <g>
      <g fill="none" stroke="var(--g-sym)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`rotate(${a} 32 31.2)`}>
            {arm}
          </g>
        ))}
      </g>
      <circle cx="32" cy="31.2" r="4.4" fill="var(--lg-sym-lo)" />
      <circle cx="32" cy="31.2" r="2.2" fill="var(--lg-sym-hi)" />
      <Sparkle x={17.4} y={19.2} r={2.8} />
      <Sparkle x={46.8} y={43.2} r={2.4} o={0.8} />
    </g>
  );
}

/* زمرد — جواهر زمردی با تراش پله‌ای هشت‌ضلعی */
function EmeraldGlyph() {
  return (
    <g>
      <path d="M23.2 15.8 H40.8 L47.4 22.4 V40 L40.8 46.6 H23.2 L16.6 40 V22.4 Z" fill="var(--lg-sym-lo)" />
      <path d="M24.6 20.2 H39.4 L43.4 24.2 V38.2 L39.4 42.2 H24.6 L20.6 38.2 V24.2 Z" fill="var(--g-sym)" />
      <path
        d="M23.9 18 H40.2 L45.4 23.3 V39.1 L40.2 44.4 H23.9 L18.6 39.1 V23.3 Z"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.34"
      />
      <path
        d="M24.6 20.2 H39.4 L43.4 24.2 V38.2 L39.4 42.2 H24.6 L20.6 38.2 V24.2 Z"
        fill="none"
        stroke="var(--lg-groove)"
        strokeWidth="1.1"
        strokeLinejoin="round"
        opacity="0.35"
      />
      <path d="M26 22 H33 L25 35.6 L22.8 32.2 Z" fill="var(--lg-gloss)" opacity="0.42" />
      <path
        d="M23.6 16.7 H40.4 L46.2 22.6"
        fill="none"
        stroke="var(--lg-sym-hi)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <circle cx="38.6" cy="26.4" r="1.3" fill="var(--lg-gloss)" opacity="0.7" />
    </g>
  );
}

/* یاقوت — یاقوت قطره‌ای/شعله‌ای */
function RubyGlyph() {
  return (
    <g>
      <path
        d="M32 13.8 C34.4 19.8 39.4 23.4 43.4 28.8 C47.4 34.2 46.6 41.2 41.6 45.2 C38 48 34.8 49.2 32 49.2 C29.2 49.2 26 48 22.4 45.2 C17.4 41.2 16.6 34.2 20.6 28.8 C24.6 23.4 29.6 19.8 32 13.8 Z"
        fill="var(--g-sym)"
      />
      <path d="M32 20.8 L38.8 33 L32 44 L25.2 33 Z" fill="var(--lg-gloss)" opacity="0.2" />
      <path
        d="M25.2 33 L19.6 34.8 M38.8 33 L44.4 34.8 M25.2 33 L32 45.6 M38.8 33 L32 45.6"
        fill="none"
        stroke="var(--lg-groove)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M27.6 23.4 C24.6 27 22.2 31 21.8 35.4"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <Sparkle x={43} y={23.4} r={2.8} />
    </g>
  );
}

/* الماس — الماس تراش برلیانی */
function DiamondGlyph() {
  return (
    <g>
      <path d="M21.6 19.4 H42.4 L49.6 27.2 L32 48.6 L14.4 27.2 Z" fill="var(--lg-sym-lo)" />
      {/* تاج */}
      <path d="M21.6 19.4 H27 L22.6 27.2 H14.4 Z" fill="var(--lg-sym-hi)" />
      <path d="M27 19.4 H37 L41.4 27.2 H22.6 Z" fill="var(--lg-sym)" />
      <path d="M37 19.4 H42.4 L49.6 27.2 H41.4 Z" fill="var(--lg-sym-lo)" />
      {/* بدنه */}
      <path d="M14.4 27.2 H22.6 L32 48.6 Z" fill="var(--lg-sym-lo)" />
      <path d="M22.6 27.2 H41.4 L32 48.6 Z" fill="var(--lg-sym)" />
      <path d="M41.4 27.2 H49.6 L32 48.6 Z" fill="var(--lg-sym-lo)" />
      {/* خط‌های تراش */}
      <path
        d="M14.4 27.2 H49.6 M27 19.4 L22.6 27.2 M37 19.4 L41.4 27.2 M22.6 27.2 L32 48.6 M41.4 27.2 L32 48.6"
        fill="none"
        stroke="var(--lg-gloss)"
        strokeWidth="1.15"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <Sparkle x={43.6} y={17.4} r={3.4} />
      <circle cx="19.6" cy="23.4" r="1.1" fill="var(--lg-gloss)" opacity="0.85" />
    </g>
  );
}

/* جاودانان — مُهر کیهانیِ مینیمال: حلقهٔ نازک، دو کمان شکسته و کلیدِ خورشیدی */
function EternalsGlyph() {
  return (
    <g fill="none" stroke="var(--g-sym)" strokeLinecap="round">
      <circle cx="32" cy="31.2" r="17" strokeWidth="1.5" opacity="0.9" />
      <circle cx="32" cy="31.2" r="12" strokeWidth="2.2" strokeDasharray="25.13 12.57" transform="rotate(30 32 31.2)" />
      <rect x="21.6" y="29.4" width="16.8" height="3.6" rx="1.8" fill="var(--g-sym)" stroke="none" />
      <circle cx="38.4" cy="31.2" r="4.2" fill="var(--g-sym)" stroke="none" />
      <circle cx="38.4" cy="31.2" r="1.7" fill="var(--ll-primary-press)" stroke="none" />
      <circle cx="22.2" cy="31.2" r="1.9" fill="var(--g-sym)" stroke="none" />
      <Sparkle x={32} y={16.4} r={2.2} o={0.9} />
      <circle cx="32" cy="46.2" r="1" fill="var(--g-sym)" stroke="none" />
    </g>
  );
}

const GLYPHS: Record<LeagueId, () => ReactNode> = {
  rookie: RookieGlyph,
  bronze: BronzeGlyph,
  silver: SilverGlyph,
  gold: GoldGlyph,
  platinum: PlatinumGlyph,
  emerald: EmeraldGlyph,
  ruby: RubyGlyph,
  diamond: DiamondGlyph,
  eternals: EternalsGlyph,
};

export function LeagueEmblem({
  league,
  size = 64,
  className,
}: {
  league: LeagueId;
  size?: number;
  className?: string;
}) {
  const uid = `lg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const ids: EmblemIds = { rim: `${uid}-rim`, face: `${uid}-face`, sym: `${uid}-sym` };
  const glyphVars = {
    "--g-rim": `url(#${ids.rim})`,
    "--g-face": `url(#${ids.face})`,
    "--g-sym": `url(#${ids.sym})`,
  } as CSSProperties;
  const Glyph = GLYPHS[league] ?? RookieGlyph;

  return (
    <svg
      className={`${l.emblem} ${league === "eternals" ? l.emblemEternal : ""} ${className ?? ""}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      data-league={league}
      style={glyphVars}
    >
      <defs>
        <linearGradient id={ids.rim} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--lg-rim-hi)" />
          <stop offset="0.46" stopColor="var(--lg-rim)" />
          <stop offset="1" stopColor="var(--lg-rim-lo)" />
        </linearGradient>
        <radialGradient id={ids.face} cx="0.36" cy="0.24" r="0.92">
          <stop offset="0" stopColor="var(--lg-face-hi)" />
          <stop offset="1" stopColor="var(--lg-face-lo)" />
        </radialGradient>
        <linearGradient id={ids.sym} x1="16" y1="10" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--lg-sym-hi)" />
          <stop offset="0.5" stopColor="var(--lg-sym)" />
          <stop offset="1" stopColor="var(--lg-sym-lo)" />
        </linearGradient>
      </defs>
      <Medallion />
      <Glyph />
    </svg>
  );
}

