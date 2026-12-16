"use client";

import type { CSSProperties } from "react";
import { fa } from "../lib/curriculum";
import { badgesFor, type HomeState } from "../lib/home-state";
import home from "../home.module.css";
import { toneClass } from "./tone";
import { UiIcon } from "./UiIcon";

/* ردیف افقی نشان‌ها: گرفته‌شده‌ها رنگی و برجسته‌اند، بقیه خاکستری با قفل
   و نوار پیشرفت تا هدف. */
export function BadgesRow({ state }: { state: HomeState }) {
  const badges = badgesFor(state);
  const earned = badges.filter((b) => b.earned).length;

  return (
    <section className={home.badgeBlock} aria-labelledby="badges-title">
      <div className={home.badgeHead}>
        <h2 id="badges-title">نشان‌ها</h2>
        <span>
          {fa(earned)} از {fa(badges.length)} گرفته شد
        </span>
      </div>

      <ul className={home.badgeRow}>
        {badges.map((badge) => {
          const pct = Math.min(100, (badge.progress / badge.goal) * 100);
          return (
            <li
              key={badge.id}
              className={`${home.badge} ${toneClass[badge.tone]}`}
              data-earned={badge.earned}
              title={badge.description}
            >
              <span className={home.medal} aria-hidden="true">
                <UiIcon name={badge.icon} />
                {!badge.earned && (
                  <span className={home.medalLock}>
                    <svg>
                      <use href="#i-lock" />
                    </svg>
                  </span>
                )}
              </span>
              <span className={home.badgeTitle}>{badge.title}</span>
              <span className={home.badgeMeta}>
                {badge.earned ? "گرفته شد" : `${fa(badge.progress)} از ${fa(badge.goal)}`}
              </span>
              <span className={home.badgeBar} aria-hidden="true">
                <span className={home.badgeFill} style={{ width: `${pct}%` } as CSSProperties} />
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
