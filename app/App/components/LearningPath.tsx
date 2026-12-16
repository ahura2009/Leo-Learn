"use client";

import type { CSSProperties } from "react";
import { fa, SEASON_ONE_EPISODES, SEASONS, type Episode, type Season } from "../lib/curriculum";
import { episodesDoneCount, type EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import { LessonNode } from "./LessonNode";

/* ابعاد ردیف‌ها — باید با --rowH و مرکز دایره در home.module.css یکی باشد
   مرکز دایره: عنوان ۲۶px + نصف ناحیهٔ ۸۸پیکسلی دایره = ۷۰ */
const ROW_H = 156;
const CY = 70;
const VBW = 390;

type Props = {
  season: Season;
  done: number[];
  statuses: Record<number, EpisodeStatus>;
  progress: number;
  score: number;
  eventTodayDone: boolean;
  justDone: number | null;
  onOpenEpisode: (episode: Episode) => void;
  onOpenScore: () => void;
  registerNode: (number: number, el: HTMLButtonElement | null) => void;
};

/* مسیر یادگیری: سر فصل، ده قسمت روی یک خط منحنی، و دروازهٔ فصل بعد. */
export function LearningPath({
  season,
  done,
  statuses,
  progress,
  score,
  eventTodayDone,
  justDone,
  onOpenEpisode,
  onOpenScore,
  registerNode,
}: Props) {
  const episodes = SEASON_ONE_EPISODES;
  const rows = episodes.length;
  const doneCount = episodesDoneCount(done);

  /* مرکز هر گره در دستگاه مختصات SVG: عرض ۳۹۰ و هم‌عرض شدن با درصد CSS */
  const points = episodes.map((ep, i) => ({
    x: (0.5 + ep.offset) * VBW,
    y: i * ROW_H + CY,
  }));

  const nextSeason = SEASONS.find((s) => s.id === season.id + 1);
  const unlockPct = nextSeason ? Math.min(100, (score / nextSeason.minScore) * 100) : 100;
  const seasonPct = Math.min(100, (doneCount / season.episodes) * 100);

  return (
    <div className={home.path}>
      <div className={home.seasonHead}>
        <div className={home.seasonTop}>
          <div>
            <span className={home.seasonChip}>فصل {fa(season.id)}</span>
            <h2 className={home.seasonName}>{season.name}</h2>
          </div>
          <div className={home.seasonStat}>
            <b>{fa(doneCount)}</b>
            <span>از {fa(season.episodes)} قسمت</span>
          </div>
        </div>
        <div
          className={home.seasonBar}
          role="progressbar"
          aria-label={`پیشرفت فصل ${fa(season.id)}`}
          aria-valuemin={0}
          aria-valuemax={season.episodes}
          aria-valuenow={doneCount}
        >
          <span className={home.seasonFill} style={{ width: `${seasonPct}%` }} />
        </div>
      </div>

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

        <ol className={home.rows} aria-label={`قسمت‌های فصل ${fa(season.id)}`}>
          {episodes.map((ep) => (
            <LessonNode
              key={ep.number}
              episode={ep}
              status={statuses[ep.number]}
              progress={progress}
              joinedToday={eventTodayDone}
              justDone={justDone === ep.number}
              nodeRef={(el) => registerNode(ep.number, el)}
              onOpen={onOpenEpisode}
            />
          ))}
        </ol>
      </div>

      <div className={home.pathNote}>
        <span className={home.pathNoteIc} aria-hidden="true">
          <svg>
            <use href="#i-hourglass" />
          </svg>
        </span>
        <div>
          <b>ادامهٔ فصل {fa(season.id)}</b>
          <span>قسمت‌های ۱۱ تا ۱۰۰ به‌زودی اضافه می‌شوند</span>
        </div>
      </div>

      {nextSeason && (
        <div className={home.gate}>
          <div className={home.gateHead}>
            <span className={home.gateLock} aria-hidden="true">
              <svg>
                <use href="#i-lock" />
              </svg>
            </span>
            <div className={home.gateTitle}>
              <b>
                فصل {fa(nextSeason.id)} · {nextSeason.name}
              </b>
              <span>
                {fa(nextSeason.episodes)} قسمت · قفل
              </span>
            </div>
          </div>
          <div className={home.gateScore}>
            <div className={home.gateScoreRow}>
              <span>امتیاز انگلیسی</span>
              <b>
                {fa(score)} از {fa(nextSeason.minScore)}
              </b>
            </div>
            <div
              className={home.gateBar}
              role="progressbar"
              aria-label={`امتیاز لازم برای باز شدن فصل ${fa(nextSeason.id)}`}
              aria-valuemin={0}
              aria-valuemax={nextSeason.minScore}
              aria-valuenow={score}
            >
              <span className={home.gateFill} style={{ width: `${unlockPct}%` }} />
            </div>
          </div>
          <p className={home.gateHint}>
            برای باز شدن فصل {fa(nextSeason.id)}، امتیاز انگلیسی‌ات باید به {fa(nextSeason.minScore)}{" "}
            برسد.
          </p>
          <button className={home.gateLink} type="button" onClick={onOpenScore}>
            امتیاز چطور حساب می‌شود؟
            <svg aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
