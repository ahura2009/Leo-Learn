"use client";

import Image from "next/image";
import type { CSSProperties, Ref } from "react";
import { assetPath } from "@/lib/asset-path";
import { fa, faGroup } from "../lib/curriculum";
import { xpLevel, type HomeState } from "../lib/home-state";
import type { Theme } from "../lib/theme";
import shell from "../shell.module.css";
import { UiIcon } from "./UiIcon";

type Props = {
  state: HomeState;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenScore: () => void;
  scoreOpen: boolean;
  /** جم یا XP تازه اضافه شده — عدد بالا می‌پرد */
  bumpXp: boolean;
  bumpGems: boolean;
  xpRef?: Ref<HTMLSpanElement>;
  gemRef?: Ref<HTMLSpanElement>;
};

/* نوار بالا: پروفایل با حلقهٔ سطح، نام و نوار XP، دکمهٔ تم و ردیف آمار
   (زنجیره، XP، جم، امتیاز انگلیسی که شیت «دربارهٔ امتیاز» را باز می‌کند). */
export function TopBar({
  state,
  theme,
  onToggleTheme,
  onOpenScore,
  scoreOpen,
  bumpXp,
  bumpGems,
  xpRef,
  gemRef,
}: Props) {
  const level = xpLevel(state.xp);
  const themeLabel = theme === "dark" ? "رفتن به تم روشن" : "رفتن به تم تاریک";

  return (
    <header className={shell.topbar}>
      <button
        className={shell.avatar}
        type="button"
        aria-label={`پروفایل ${state.name}، سطح ${fa(level.level)}`}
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

      <div className={shell.who}>
        <div className={shell.whoTop}>
          <span className={shell.name}>{state.name}</span>
          <span className={shell.levelTag}>سطح {fa(level.level)}</span>
        </div>
        <div
          className={shell.xpTrack}
          role="progressbar"
          aria-label={`پیشرفت سطح ${fa(level.level)}`}
          aria-valuemin={0}
          aria-valuemax={250}
          aria-valuenow={level.into}
        >
          <span className={shell.xpFill} style={{ width: `${level.progress * 100}%` }} />
        </div>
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

      <div className={shell.stats}>
        <span
          className={`${shell.pill} ${shell.pillFlame}`}
          title="روز پیوسته"
          aria-label={`${fa(state.streak)} روز پیوسته`}
        >
          <UiIcon name="flame" />
          <span>{fa(state.streak)}</span>
        </span>

        <span
          ref={xpRef}
          className={`${shell.pill} ${shell.pillXp} ${bumpXp ? shell.pillBump : ""}`}
          title="امتیاز تجربهٔ امروز و همیشگی"
          aria-label={`${faGroup(state.xp)} XP`}
        >
          <UiIcon name="bolt" />
          <span dir="ltr">{faGroup(state.xp)}</span>
          <i className={shell.pillUnit}>XP</i>
        </span>

        <span
          ref={gemRef}
          className={`${shell.pill} ${shell.pillGem} ${bumpGems ? shell.pillBump : ""}`}
          title="جم"
          aria-label={`${fa(state.gems)} جم`}
        >
          <UiIcon name="gem" />
          <span>{fa(state.gems)}</span>
        </span>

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
      </div>
    </header>
  );
}
