"use client";

import type { Ref } from "react";
import { fa } from "../lib/curriculum";
import { CHEST_REWARD, type ChestState } from "../lib/home-state";
import home from "../home.module.css";
import { UiIcon } from "./UiIcon";

const COPY: Record<ChestState, { desc: string; cta: string }> = {
  locked: { desc: "یک درس کامل کن تا صندوق امروز باز شود.", cta: "قفل است" },
  ready: { desc: "آماده است! بازش کن و جایزه‌ات را بگیر.", cta: "باز کن" },
  opened: { desc: "باز شد و جایزه‌ات را گرفتی. فردا دوباره سر بزن.", cta: "باز شد" },
};

type Props = {
  chest: ChestState;
  shaking: boolean;
  onOpen: () => void;
  artRef?: Ref<HTMLDivElement>;
};

/* صندوق پاداش روزانه. با تمام کردن یک درس «آماده» می‌شود و با لمس
   «باز کن» تکان می‌خورد، باز می‌شود و جایزه‌اش به حساب اضافه می‌شود. */
export function RewardChest({ chest, shaking, onOpen, artRef }: Props) {
  const copy = COPY[chest];

  return (
    <section
      className={`${home.panel} ${home.chest} ${shaking ? home.chestShake : ""}`}
      data-state={chest}
      aria-labelledby="chest-title"
    >
      <div className={home.chestArt} aria-hidden="true" ref={artRef}>
        <UiIcon name="chest" />
      </div>

      <div className={home.chestBody}>
        <p className={home.panelKicker}>پاداش امروز</p>
        <h2 id="chest-title" className={home.chestTitle}>
          صندوق روزانه
        </h2>
        <p className={home.chestDesc}>{copy.desc}</p>
      </div>

      <div className={home.chestFoot}>
        <span className={home.chestReward} aria-label={`جایزه: ${fa(CHEST_REWARD.gems)} جم و ${fa(CHEST_REWARD.xp)} XP`}>
          <UiIcon name="gem" className={home.chestRewardGem} />
          <b>+{fa(CHEST_REWARD.gems)}</b> جم
          <UiIcon name="bolt" className={home.chestRewardXp} />
          <b>+{fa(CHEST_REWARD.xp)}</b> XP
        </span>

        <button
          className={home.chestBtn}
          type="button"
          disabled={chest !== "ready"}
          onClick={onOpen}
        >
          {chest === "locked" && (
            <svg aria-hidden="true">
              <use href="#i-lock" />
            </svg>
          )}
          {chest === "opened" && (
            <svg aria-hidden="true">
              <use href="#i-check" />
            </svg>
          )}
          {copy.cta}
        </button>
      </div>
    </section>
  );
}
