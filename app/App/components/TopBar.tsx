"use client";

import Image from "next/image";
import type { CSSProperties, Ref } from "react";
import { assetPath } from "@/lib/asset-path";
import { fa } from "../lib/curriculum";
import { POWER_MAX, xpLevel, type HomeState } from "../lib/home-state";
import type { Theme } from "../lib/theme";
import shell from "../shell.module.css";
import { UiIcon } from "./UiIcon";

type Props = {
  state: HomeState;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenScore: () => void;
  scoreOpen: boolean;
  /** XP تازه اضافه شده — حلقهٔ سطح بالا می‌پرد */
  bumpLevel: boolean;
  avatarRef?: Ref<HTMLButtonElement>;
};

/* باتری قدرت: قاب خالی + بار داخلش که با کم شدن قدرت رنگ عوض می‌کند */
function PowerBattery({ ratio }: { ratio: number }) {
  const r = Math.max(0, Math.min(1, ratio));
  const fill =
    r > 0.5 ? "var(--ll-green)" : r > 0.25 ? "var(--ll-sunny)" : "var(--ll-coral)";
  return (
    <svg viewBox="0 0 28 16" width="25" height="15" aria-hidden="true">
      <rect x="1" y="1.5" width="22.5" height="13" rx="4" fill="none" stroke="var(--ll-text-2)" strokeWidth="2" />
      <rect x="25.4" y="5.4" width="2.4" height="5.2" rx="1.2" fill="var(--ll-text-2)" />
      {r > 0 && <rect x="3.6" y="4" width={17.3 * r} height="8" rx="2" fill={fill} />}
    </svg>
  );
}

/* نوار بالا: پروفایل (بدون نام)، سپس از راست به چپ امتیاز انگلیسی،
   زنجیره، قدرت (باتری) و جم؛ دکمهٔ تم در انتها. */
export function TopBar({
  state,
  theme,
  onToggleTheme,
  onOpenScore,
  scoreOpen,
  bumpLevel,
  avatarRef,
}: Props) {
  const level = xpLevel(state.xp);
  const themeLabel = theme === "dark" ? "رفتن به تم روشن" : "رفتن به تم تاریک";

  return (
    <header className={shell.topbar}>
      <button
        ref={avatarRef}
        className={`${shell.avatar} ${bumpLevel ? shell.avatarBump : ""}`}
        type="button"
        aria-label={`پروفایل، سطح ${fa(level.level)}`}
      >
        <span
          className={shell.avatarRing}
          style={{ "--xp": Math.round(level.progress * 100) } as CSSProperties}
        >
          <Image
            src={assetPath("/images/avatars/avatar-03.webp")}
            width={46}
            height={46}
            alt=""
            priority
            draggable={false}
          />
        </span>
        <span className={shell.levelChip} aria-hidden="true">
          {fa(level.level)}
        </span>
      </button>

      <div className={shell.stats}>
        <button
          className={`${shell.pill} ${shell.pillScore}`}
          type="button"
          aria-label={`امتیاز انگلیسی: ${fa(state.score)} — دربارهٔ امتیاز`}
          aria-haspopup="dialog"
          aria-expanded={scoreOpen}
          onClick={onOpenScore}
        >
          <UiIcon name="flagUs" />
          <span>{fa(state.score)}</span>
        </button>

        <span
          className={`${shell.pill} ${shell.pillFlame}`}
          title="روز پیوسته"
          aria-label={`${fa(state.streak)} روز پیوسته`}
        >
          <UiIcon name="flame" />
          <span>{fa(state.streak)}</span>
        </span>

        <span
          className={`${shell.pill} ${shell.pillPower}`}
          title="قدرت"
          aria-label={`قدرت: ${fa(state.power)} از ${fa(POWER_MAX)}`}
        >
          <PowerBattery ratio={state.power / POWER_MAX} />
          <span>{fa(state.power)}</span>
        </span>

        <span
          className={`${shell.pill} ${shell.pillGem}`}
          title="جم"
          aria-label={`${fa(state.gems)} جم`}
        >
          <UiIcon name="gem" />
          <span>{fa(state.gems)}</span>
        </span>
      </div>

      <button
        className={shell.themeBtn}
        type="button"
        data-mode={theme}
        aria-label={themeLabel}
        title={themeLabel}
        onClick={onToggleTheme}
      >
        <svg aria-hidden="true">
          <use href={theme === "dark" ? "#i-sun" : "#i-moon"} />
        </svg>
      </button>
    </header>
  );
}
