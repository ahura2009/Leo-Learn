"use client";

import type { CSSProperties } from "react";
import shell from "../shell.module.css";
import { UiIcon, type IconName } from "./UiIcon";

export type TabId = "home" | "scenarios" | "league" | "feed" | "store";

export const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: "home", label: "خانه", icon: "home" },
  { id: "scenarios", label: "سناریوها", icon: "scenarios" },
  { id: "league", label: "لیگ", icon: "league" },
  { id: "feed", label: "فید", icon: "feed" },
  { id: "store", label: "فروشگاه", icon: "gem" },
];

type Props = {
  active: TabId;
  menuOpen: boolean;
  onSelect: (tab: TabId) => void;
  onMore: () => void;
};

/* نوار پایین با شش مقصد (پنج تب + «بیشتر»). قرص فعال با تغییر تب
   می‌لغزد و آیکون تب تازه بالا می‌پرد. */
export function BottomNav({ active, menuOpen, onSelect, onMore }: Props) {
  const activeIndex = menuOpen ? TABS.length : Math.max(0, TABS.findIndex((t) => t.id === active));

  return (
    <nav className={shell.dock} aria-label="ناوبری اصلی">
      <div className={shell.tabs}>
        <span
          className={shell.indicator}
          style={{ "--i": activeIndex } as CSSProperties}
          aria-hidden="true"
        />
        {TABS.map((tab) => {
          const isActive = active === tab.id && !menuOpen;
          return (
            <button
              key={tab.id}
              className={`${shell.tab} ${isActive ? shell.tabActive : ""}`}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelect(tab.id)}
            >
              <span className={shell.ic}>
                <UiIcon name={tab.icon} />
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button
          className={`${shell.tab} ${menuOpen ? shell.tabActive : ""}`}
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={onMore}
        >
          <span className={shell.ic}>
            <UiIcon name="more" />
          </span>
          <span>بیشتر</span>
        </button>
      </div>
    </nav>
  );
}
