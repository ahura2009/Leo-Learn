"use client";

import type { LeagueId } from "../lib/league";
import l from "../league.module.css";

/* نشان هر لیگ از IconSprite (#lg-rookie ... #lg-eternals). رنگ‌ها از
   متغیرهای دادهٔ data-league می‌آیند، پس نشان در هر زمینه‌ای هم‌رنگ لیگ است. */
export function LeagueEmblem({
  league,
  size = 64,
  className,
}: {
  league: LeagueId;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={`${l.emblem} ${league === "eternals" ? l.emblemEternal : ""} ${className ?? ""}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      data-league={league}
    >
      <use href={`#lg-${league}`} />
    </svg>
  );
}
