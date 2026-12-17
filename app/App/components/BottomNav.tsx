"use client";

import type { CSSProperties } from "react";
import shell from "../shell.module.css";
import { UiIcon, type IconName } from "./UiIcon";

export type TabId = "home" | "league" | "club" | "store";

/* تب‌های نوار پایین (فقط آیکون)، از راست به چپ: لیگ، خانه، فروشگاه، باشگاه.
   ترتیب آرایه همان ترتیب دیده‌شدن در RTL است؛ «بیشتر» بعد از این‌ها
   می‌آید و در سمت چپ می‌نشیند. */
export const TABS: { id: TabId; label: string; icon?: IconName; glyph?: string }[] = [
  { id: "league", label: "لیگ", icon: "league" },
  { id: "home", label: "خانه", icon: "home" },
  { id: "store", label: "فروشگاه", icon: "gem" },
  { id: "club", label: "باشگاه", glyph: "i-club" },
];

type Props = {
  active: TabId;
  menuOpen: boolean;
  onSelect: (tab: TabId) => void;
  onMore: () => void;
};

/* نوار پایین با پنج مقصد (چهار تب + «بیشتر»). فقط آیکون؛ نام هر تب
   برای صفحه‌خوان با aria-label می‌آید. نشانگرِ بخش فعال یک برآمدگی
   دایره‌ای است که از لبهٔ بالای نوار بیرون می‌زند: با تغییر تب می‌لغزد،
   آیکونِ همان بخش بزرگ می‌شود و تب تازه بالا می‌پرد. */
export function BottomNav({ active, menuOpen, onSelect, onMore }: Props) {
  const count = TABS.length + 1;
  const activeIndex = menuOpen ? TABS.length : Math.max(0, TABS.findIndex((t) => t.id === active));

  return (
    <nav className={shell.dock} aria-label="ناوبری اصلی">
      <div className={shell.tabs}>
        <span
          className={shell.bump}
          style={{ "--i": activeIndex, "--n": count } as CSSProperties}
          aria-hidden="true"
        >
          {/* کمانِ دایره‌ای: دایره‌ای به قطر ۶۴ که ۳۰٪ آن (۱۹٫۲px) بالای نوار بیرون زده؛
              دو گوشهٔ مقعر ۸px آن را نرم به لبهٔ نوار وصل می‌کند */}
          <svg width="68.34" height="20.2" viewBox="0 0 68.34 20.2" focusable="false">
            <path
              className={shell.bumpFill}
              d="M0 19.2 A8 8 0 0 0 6.83 15.36 A32 32 0 0 1 61.51 15.36 A8 8 0 0 0 68.34 19.2 L68.34 20.2 L0 20.2 Z"
            />
            <path
              className={shell.bumpLine}
              d="M0 19.2 A8 8 0 0 0 6.83 15.36 A32 32 0 0 1 61.51 15.36 A8 8 0 0 0 68.34 19.2"
            />
          </svg>
        </span>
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
