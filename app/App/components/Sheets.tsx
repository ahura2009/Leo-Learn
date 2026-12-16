"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { fa, KIND_LABEL, SEASONS, seasonForScore, type Episode } from "../lib/curriculum";
import { CAFE_EVENT, type EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import shell from "../shell.module.css";
import { toneClass } from "./tone";
import { UiIcon } from "./UiIcon";

/* ---------- شیت «بیشتر» ---------- */

type MoreOption = { id: "club" | "accents" | "pron"; label: string; tone: "orange" | "sky"; icon?: string };

/* باشگاه و تلفظ آیکون خطی دارند و لهجه‌ها پرچم آمریکا و بریتانیا. */
const MORE_OPTIONS: MoreOption[] = [
  { id: "club", label: "باشگاه", tone: "orange", icon: "i-club" },
  { id: "accents", label: "لهجه‌ها", tone: "sky" },
  { id: "pron", label: "تلفظ", tone: "sky", icon: "i-pron" },
];

export function MoreSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`${shell.sheet} ${open ? shell.sheetOpen : ""}`}
      role="menu"
      aria-label="بیشتر"
      aria-hidden={!open}
    >
      <span className={shell.grabber} aria-hidden="true" />
      <div className={shell.sheetGrid}>
        {MORE_OPTIONS.map((option) => (
          <button
            key={option.id}
            className={shell.opt}
            type="button"
            role="menuitem"
            data-tone={option.tone}
            tabIndex={open ? 0 : -1}
            onClick={onClose}
          >
            <span className={shell.optIc}>
              {option.icon ? (
                <svg aria-hidden="true">
                  <use href={`#${option.icon}`} />
                </svg>
              ) : (
                <span className={shell.flags} aria-hidden="true">
                  <UiIcon name="flagUs" />
                  <UiIcon name="flagUk" />
                </span>
              )}
            </span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- شیت «دربارهٔ امتیاز» — تنها جایی که سطح CEFR نمایش داده می‌شود ---------- */

export function ScoreSheet({ open, score }: { open: boolean; score: number }) {
  const season = seasonForScore(score);

  return (
    <>
      <div
        className={`${shell.sheet} ${shell.scoreSheet} ${open ? shell.sheetOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="score-title"
        aria-hidden={!open}
      >
        <span className={shell.grabber} aria-hidden="true" />

        <div className={shell.scoreHead}>
          <span className={shell.scoreFlag}>
            <UiIcon name="flagUs" />
          </span>
          <div>
            <h2 id="score-title" className={shell.scoreTitle}>
              دربارهٔ امتیاز
            </h2>
            <p className={shell.scoreLead}>
              امتیاز تو <b>{fa(score)}</b> است، پس در فصل {fa(season.id)} هستی.
            </p>
          </div>
        </div>

        <p className={shell.scoreNote}>
          امتیاز انگلیسی سطح دقیق تو را نشان می‌دهد و هر فصل محدودهٔ خودش را دارد. سطح انگلیسی فقط برای
          مقایسه آمده است.
        </p>

        <div className={shell.seasonTable} role="table" aria-label="فصل‌ها و محدودهٔ امتیاز">
          <div className={`${shell.seasonRow} ${shell.seasonHead}`} role="row">
            <span role="columnheader">فصل</span>
            <span role="columnheader">قسمت‌ها</span>
            <span role="columnheader">محدودهٔ امتیاز</span>
            <span role="columnheader">سطح</span>
          </div>
          {SEASONS.map((item) => {
            const isCurrent = item.id === season.id;
            return (
              <div
                key={item.id}
                className={`${shell.seasonRow} ${isCurrent ? shell.seasonCurrent : ""}`}
                role="row"
                aria-current={isCurrent ? "true" : undefined}
              >
                <span role="cell" className={shell.seasonName}>
                  فصل {fa(item.id)}
                  {isCurrent && <i className={shell.hereDot} aria-hidden="true" />}
                </span>
                <span role="cell">{fa(item.episodes)}</span>
                <span role="cell" className={shell.seasonRange}>
                  {fa(item.minScore)} تا {fa(item.maxScore)}
                </span>
                <span role="cell" className={shell.seasonLevel} dir="ltr">
                  {item.level}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* ---------- شیت درس / رویداد ---------- */

const ORDINALS = ["اول", "دوم", "سوم", "چهارم", "پنجم"];

type LessonSheetProps = {
  open: boolean;
  episode: Episode | null;
  status: EpisodeStatus | null;
  progress: number;
  seasonId: number;
  eventDay: number;
  eventTotal: number;
  eventTodayDone: boolean;
  onClose: () => void;
  onStart: () => void;
};

export function LessonSheet({
  open,
  episode,
  status,
  progress,
  seasonId,
  eventDay,
  eventTotal,
  eventTodayDone,
  onClose,
  onStart,
}: LessonSheetProps) {
  const visible = open && !!episode;
  if (!episode) return null;

  const special = !!episode.special;
  const isCurrent = status === "current";
  const isAvailable = status === "available";
  const p = Math.round(Math.max(0, Math.min(1, progress)) * 100);
  const dayWord = ORDINALS[Math.min(ORDINALS.length - 1, Math.max(0, eventDay - 1))];

  const kicker = special
    ? `رویداد ویژه · روز ${fa(eventDay)} از ${fa(eventTotal)}`
    : `فصل ${fa(seasonId)} · قسمت ${fa(episode.number)}`;

  const cta = special
    ? eventTodayDone
      ? "چالش امروز انجام شد"
      : "شروع چالش امروز"
    : isCurrent
      ? "ادامهٔ درس"
      : "شروع درس";
  const ctaDisabled = special && eventTodayDone;

  return (
    <>
      <div
        className={`${shell.sheet} ${visible ? shell.sheetOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-title"
        aria-hidden={!visible}
      >
        <span className={shell.grabber} aria-hidden="true" />

        <div className={`${home.lessonHead} ${toneClass[episode.tone]}`}>
          <span className={home.lessonIcon} aria-hidden="true">
            <svg>
              <use href={`#k-${episode.kind}`} />
            </svg>
          </span>
          <div>
            <p className={home.lessonKicker}>{kicker}</p>
            <h2 id="lesson-title" className={home.lessonTitle}>
              {episode.title}
            </h2>
          </div>
        </div>

        <div className={home.lessonMeta}>
          <span className={home.chip}>
            <svg aria-hidden="true">
              <use href="#i-clock" />
            </svg>
            {fa(episode.minutes)} دقیقه
          </span>
          <span className={home.chip}>{KIND_LABEL[episode.kind]}</span>
          <span className={`${home.chip} ${home.chipReward}`}>+{fa(episode.xp)} XP</span>
        </div>

        {special && (
          <p className={home.lessonLead}>
            امروز {dayWord}ین روز از {CAFE_EVENT.title} است: سفارش دادن در کافه. پنج روز، پنج موقعیت؛ هر
            روز یک دیالوگ کوتاه.
          </p>
        )}
        {isAvailable && (
          <p className={home.lessonLead}>
            می‌توانی جلوتر بپری و این قسمت را از همین حالا شروع کنی.
          </p>
        )}

        {isCurrent && (
          <div className={home.lessonProgress}>
            <div className={home.lessonProgressRow}>
              <span>پیشرفت درس</span>
              <b>{fa(p)}٪</b>
            </div>
            <div
              className={home.lessonProgressBar}
              role="progressbar"
              aria-label="پیشرفت درس فعلی"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={p}
            >
              <span className={home.lessonProgressFill} style={{ width: `${p}%` }} />
            </div>
          </div>
        )}

        <button
          className={`ll-btn ll-btn--primary ${home.lessonCta}`}
          type="button"
          disabled={ctaDisabled}
          tabIndex={visible ? 0 : -1}
          onClick={onStart}
        >
          {cta}
        </button>
      </div>
    </>
  );
}

/* ---------- جشن صندوق پاداش ---------- */

export function RewardDialog({
  open,
  gems,
  xp,
  onClose,
}: {
  open: boolean;
  gems: number;
  xp: number;
  onClose: () => void;
}) {
  return (
    <>
      <button
        className={`${home.rewardOverlay} ${open ? home.rewardOverlayOpen : ""}`}
        type="button"
        aria-label="بستن"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <div
        className={`${home.reward} ${open ? home.rewardOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reward-title"
        aria-hidden={!open}
      >
        <div className={home.rewardArt}>
          <Image
            src={assetPath("/images/Leo/leo-colleague-360.webp")}
            width={118}
            height={118}
            alt=""
            draggable={false}
          />
        </div>
        <h2 id="reward-title" className={home.rewardTitle}>
          عالی بود!
        </h2>
        <p className={home.rewardLead}>صندوق امروزت را باز کردی.</p>
        <div className={home.rewardItems}>
          <span className={home.rewardItem}>
            <UiIcon name="gem" className={home.rewardGem} />
            <span>+{fa(gems)} جم</span>
          </span>
          <span className={home.rewardItem}>
            <UiIcon name="bolt" className={home.rewardXp} />
            <span dir="ltr">+{fa(xp)} XP</span>
          </span>
        </div>
        <button
          className={`ll-btn ll-btn--primary ${home.rewardBtn}`}
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
        >
          عالی!
        </button>
      </div>
    </>
  );
}
