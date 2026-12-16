"use client";

import type { CSSProperties } from "react";
import shell from "../shell.module.css";
import { UiIcon, type IconName } from "./UiIcon";

export type TabId = "home" | "league" | "club" | "store";

/* تب‌های نوار پایین (فقط آیکون): خانه، لیگ، باشگاه، فروشگاه */
export const TABS: { id: TabId; label: string; icon?: IconName; glyph?: string }[] = [
  { id: "home", label: "خانه", icon: "home" },
  { id: "league", label: "لیگ", icon: "league" },
  { id: "club", label: "باشگاه", glyph: "i-club" },
  { id: "store", label: "فروشگاه", icon: "gem" },
];

type Props = {
  active: TabId;
  menuOpen: boolean;
  onSelect: (tab: TabId) => void;
  onMore: () => void;
};

/* نوار پایین با پنج مقصد (چهار تب + «بیشتر»). فقط آیکون؛ نام هر تب
   برای صفحه‌خوان با aria-label می‌آید. قرص فعال با تغییر تب می‌لغزد و
   آیکون تب تازه بالا می‌پرد. */
export function BottomNav({ active, menuOpen, onSelect, onMore }: Props) {
  const count = TABS.length + 1;
  const activeIndex = menuOpen ? TABS.length : Math.max(0, TABS.findIndex((t) => t.id === active));

  return (
    <nav className={shell.dock} aria-label="ناوبری اصلی">
      <div className={shell.tabs}>
        <span
          className={shell.indicator}
          style={{ "--i": activeIndex, "--n": count } as CSSProperties}
          aria-hidden="true"
        />
        {TABS.map((tab) => {
          const isActive = active === tab.id && !menuOpen;
          return (
            <button
              key={tab.id}
              className={`${shell.tab} ${isActive ? shell.tabActive : ""}`}
              type="button"
              aria-label={tab.label}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelect(tab.id)}
            >
              <span className={shell.ic} aria-hidden="true">
                {tab.icon ? (
                  <UiIcon name={tab.icon} />
                ) : (
                  <svg>
                    <use href={`#${tab.glyph}`} />
                  </svg>
                )}
              </span>
            </button>
          );
        })}

        <button
          className={`${shell.tab} ${menuOpen ? shell.tabActive : ""}`}
          type="button"
          aria-label="بیشتر"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={onMore}
        >
          <span className={shell.ic} aria-hidden="true">
            <UiIcon name="more" />
          </span>
        </button>
      </div>
    </nav>
  );
}
