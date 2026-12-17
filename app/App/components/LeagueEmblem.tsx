"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import type { LeagueId } from "../lib/league";
import l from "../league.module.css";

/* نشان هر لیگ: تصویر سه‌بعدی کارتونیِ اختصاصی همان لیگ از
   public/images/leagues/<id>.webp (پس‌زمینهٔ شفاف، ۵۱۲×۵۱۲). همهٔ بخش‌های
   اپ نشان را از همین کامپوننت می‌گیرند تا اندازه و ظاهر یکسان بماند. */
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
    <Image
      className={`${l.emblem} ${league === "eternals" ? l.emblemEternal : ""} ${className ?? ""}`}
      src={assetPath(`/images/leagues/${league}.webp`)}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      data-league={league}
      draggable={false}
    />
  );
}
