"use client";

import type { CSSProperties } from "react";
import home from "../home.module.css";

export type FlyFx = {
  id: number;
  /** مکان شروع (بالا-چپ نشان) نسبت به گوشهٔ shell */
  fromX: number;
  fromY: number;
  /** جابه‌جایی تا مقصد */
  dx: number;
  dy: number;
  text: string;
};

export type BurstFx = {
  id: number;
  x: number;
  y: number;
  count?: number;
};

const CONFETTI = [
  "var(--ll-sunny)",
  "var(--ll-sky)",
  "var(--ll-coral)",
  "var(--ll-green)",
  "var(--ll-orange)",
  "var(--ll-primary-ink)",
];

/* لایهٔ جلوه‌های جشن: نشان XP که به سمت نوار بالا پرواز می‌کند و
   کاغذرنگی‌هایی که از محل گره بیرون می‌پزن. کاملاً aria-hidden است. */
export function FxLayer({ flies, bursts }: { flies: FlyFx[]; bursts: BurstFx[] }) {
  return (
    <div className={home.fxLayer} aria-hidden="true">
      {bursts.map((burst) => {
        const count = burst.count ?? 14;
        return (
          <span key={burst.id} className={home.burst} style={{ left: burst.x, top: burst.y }}>
            {Array.from({ length: count }, (_, i) => {
              const angle = (Math.PI * 2 * i) / count + (burst.id % 7) * 0.13;
              const radius = 46 + ((i * 37 + burst.id * 11) % 46);
              return (
                <i
                  key={i}
                  style={
                    {
                      "--px": `${Math.cos(angle) * radius}px`,
                      "--py": `${Math.sin(angle) * radius - 16}px`,
                      "--c": CONFETTI[i % CONFETTI.length],
                      "--d": `${(i % 4) * 35}ms`,
                    } as CSSProperties
                  }
                />
              );
            })}
          </span>
        );
      })}

      {flies.map((fly) => (
        <span
          key={fly.id}
          className={home.flyXp}
          style={
            {
              "--fx": `${fly.fromX}px`,
              "--fy": `${fly.fromY}px`,
              "--tx": `${fly.dx}px`,
              "--ty": `${fly.dy}px`,
            } as CSSProperties
          }
        >
          {fly.text}
        </span>
      ))}
    </div>
  );
}
