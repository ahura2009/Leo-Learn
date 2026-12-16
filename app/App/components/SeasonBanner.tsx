"use client";

import { fa, type Episode, type Season } from "../lib/curriculum";
import home from "../home.module.css";
import { toneClass } from "./tone";

type Props = {
  season: Season;
  /** قسمت فعلی؛ اگر نقشه تمام شده باشد null است */
  episode: Episode | null;
  /** چند قسمت از نقشه تمام شده */
  done: number;
  /** تعداد کل قسمت‌های نقشه */
  total: number;
};

/* بنر بالای مسیر: فصل و قسمت فعلی. رنگش رنگ قسمت فعلی است و با
   عوض شدن قسمت، محتوا نرم بالا می‌آید. */
export function SeasonBanner({ season, episode, done, total }: Props) {
  const tone = episode ? episode.tone : "green";
  const kicker = episode
    ? `فصل ${fa(season.id)} · قسمت ${fa(episode.number)}`
    : `فصل ${fa(season.id)} · تکمیل شد`;
  const title = episode ? episode.title : "نقشهٔ این فصل را تمام کردی!";
  const key = episode ? episode.number : "done";
  const pct = Math.min(100, (done / total) * 100);

  return (
    <section
      className={`${home.banner} ${toneClass[tone]}`}
      aria-labelledby="episode-title"
      aria-live="polite"
    >
      <div key={key} className={home.bannerBody}>
        <p className={home.kicker}>{kicker}</p>
        <h1 id="episode-title" className={home.bannerTitle}>
          {title}
        </h1>
      </div>
      <div className={home.bannerFoot}>
        <div
          className={home.miniTrack}
          role="progressbar"
          aria-label="پیشرفت نقشه"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
        >
          <span className={home.miniFill} style={{ width: `${pct}%` }} />
        </div>
        <span className={home.miniLabel}>
          {fa(done)} از {fa(total)} قسمت
        </span>
      </div>
    </section>
  );
}
