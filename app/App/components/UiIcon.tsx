"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset-path";

/* آیکون‌های رنگی که از برگهٔ آیکون‌ها برش خورده‌اند
   (public/images/app-icons). عرض و ارتفاع هر کدام همان نسبت تصویر اصلی است. */
type IconSpec = { w: number; h: number; file?: string };

const ICON = {
  home: { w: 128, h: 104 },
  scenarios: { w: 128, h: 101 },
  league: { w: 128, h: 112 },
  feed: { w: 128, h: 120 },
  gem: { w: 119, h: 128 },
  more: { w: 128, h: 127 },
  flagUs: { w: 128, h: 90, file: "flag-us" },
  flagUk: { w: 128, h: 92, file: "flag-uk" },
  flame: { w: 110, h: 128 },
  bolt: { w: 103, h: 128 },
  stats: { w: 127, h: 128 },
  chest: { w: 128, h: 101, file: "scenarios" },
} as const satisfies Record<string, IconSpec>;

export type IconName = keyof typeof ICON;

export function UiIcon({
  name,
  className,
  eager,
}: {
  name: IconName;
  className?: string;
  eager?: boolean;
}) {
  const { w, h, file } = ICON[name] as IconSpec;
  return (
    <Image
      className={className}
      src={assetPath(`/images/app-icons/${file ?? name}.png`)}
      width={w}
      height={h}
      alt=""
      priority={eager}
      draggable={false}
    />
  );
}
