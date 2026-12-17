"use client";

import type { CSSProperties } from "react";
import { fa, SEASON_ONE_EPISODES, type Episode } from "../lib/curriculum";
import { episodesDoneCount, type EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import { LessonNode } from "./LessonNode";

/* ارتفاع هر ردیف — باید با --rowH در home.module.css یکی باشد */
const ROW_H = 120;

type Props = {
  done: number[];
  statuses: Record<number, EpisodeStatus>;
  progress: number;
  specialDone: boolean;
  justDone: number | null;
  onOpenEpisode: (episode: Episode) => void;
  registerNode: (number: number, el: HTMLButtonElement | null) => void;
};

/* مسیر یادگیری: همهٔ دایره‌ها در یک ستون عمودی، پشت سر هم، و با یک نوار
   عمودی به هم وصل. بخش سبزِ نوار تا آخرین قسمت تمام‌شده می‌رسد. */
export function LearningPath({
  done,
  statuses,
  progress,
  specialDone,
  justDone,
  onOpenEpisode,
  registerNode,
}: Props) {
  const doneCount = episodesDoneCount(done);
  /* ارتفاع بخش سبز نوار از مرکز دایرهٔ اول تا مرکز آخرین دایرهٔ تمام‌شده */
  const railDone = doneCount > 1 ? (doneCount - 1) * ROW_H : 0;

  return (
    <div className={home.path}>
      <div className={home.pathTrack} style={{ "--rows": SEASON_ONE_EPISODES.length } as CSSProperties}>
        <span className={home.rail} aria-hidden="true" />
        <span className={home.railDone} style={{ height: railDone }} aria-hidden="true" />

        <ol className={home.rows} aria-label={`قسمت‌های فصل ${fa(1)}`}>
          {SEASON_ONE_EPISODES.map((ep) => (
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
