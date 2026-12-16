"use client";

import { fa, SEASON_ONE_EPISODES, type Episode } from "../lib/curriculum";
import type { EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import { LessonNode } from "./LessonNode";

type Props = {
  done: number[];
  statuses: Record<number, EpisodeStatus>;
  progress: number;
  specialDone: boolean;
  justDone: number | null;
  onOpenEpisode: (episode: Episode) => void;
  registerNode: (number: number, el: HTMLButtonElement | null) => void;
};

/* مسیر یادگیری: ده قسمت با جای متناوب چپ و راست، بدون خط اتصال. */
export function LearningPath({
  done,
  statuses,
  progress,
  specialDone,
  justDone,
  onOpenEpisode,
  registerNode,
}: Props) {
  return (
    <div className={home.path}>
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
  );
}
