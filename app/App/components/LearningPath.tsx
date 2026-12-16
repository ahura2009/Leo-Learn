"use client";

import type { CSSProperties } from "react";
import { fa, SEASON_ONE_EPISODES, type Episode } from "../lib/curriculum";
import type { EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import { LessonNode } from "./LessonNode";

/* ابعاد ردیف‌ها — باید با --rowH و مرکز دایره در home.module.css یکی باشد
   مرکز دایره: عنوان ۲۶px + نصف ناحیهٔ ۸۸پیکسلی دایره = ۷۰ */
const ROW_H = 156;
const CY = 70;
const VBW = 390;

type Props = {
  done: number[];
  statuses: Record<number, EpisodeStatus>;
  progress: number;
  specialDone: boolean;
  justDone: number | null;
  onOpenEpisode: (episode: Episode) => void;
  registerNode: (number: number, el: HTMLButtonElement | null) => void;
};

/* مسیر یادگیری: ده قسمت روی یک خط منحنی. */
export function LearningPath({
  done,
  statuses,
  progress,
  specialDone,
  justDone,
  onOpenEpisode,
  registerNode,
}: Props) {
  const episodes = SEASON_ONE_EPISODES;
  const rows = episodes.length;

  /* مرکز هر گره در دستگاه مختصات SVG: عرض ۳۹۰ و هم‌عرض شدن با درصد CSS */
  const points = episodes.map((ep, i) => ({
    x: (0.5 + ep.offset) * VBW,
    y: i * ROW_H + CY,
  }));

  return (
    <div className={home.path}>
      <div className={home.track} style={{ "--rows": rows } as CSSProperties}>
        <svg
          className={home.lines}
          viewBox={`0 0 ${VBW} ${rows * ROW_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {points.slice(1).map((b, i) => {
            const a = points[i];
            const dy = b.y - a.y;
            const d = `M ${a.x} ${a.y} C ${a.x} ${a.y + dy * 0.48}, ${b.x} ${b.y - dy * 0.48}, ${b.x} ${b.y}`;
            const targetDone = statuses[episodes[i + 1].number] === "completed";
            return <path key={i} d={d} className={targetDone ? home.lineDone : home.line} />;
          })}
        </svg>

        <ol className={home.rows} aria-label={`قسمت‌های فصل ${fa(1)}`}>
          {episodes.map((ep) => (
            <LessonNode
              key={ep.number}
              episode={ep}
              status={statuses[ep.number]}
              progress={progress}
              specialDone={specialDone}
              justDone={justDone === ep.number}
              nodeRef={(el) => registerNode(ep.number, el)}
              onOpen={onOpenEpisode}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
