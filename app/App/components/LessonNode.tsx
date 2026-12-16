"use client";

import type { CSSProperties } from "react";
import { fa, KIND_LABEL, type Episode } from "../lib/curriculum";
import type { EpisodeStatus } from "../lib/home-state";
import home from "../home.module.css";
import { toneClass } from "./tone";

const RING_R = 49;
const RING_C = 2 * Math.PI * RING_R;

type Props = {
  episode: Episode;
  status: EpisodeStatus;
  /** پیشرفت قسمت فعلی، بین ۰ و ۱ */
  progress: number;
  /** درس ویژه انجام شده است */
  specialDone: boolean;
  /** همین حالا تمام شد — انیمیشن جشن روی گره */
  justDone: boolean;
  nodeRef?: (el: HTMLButtonElement | null) => void;
  onOpen: (episode: Episode) => void;
};

function ariaFor(episode: Episode, status: EpisodeStatus, progress: number, specialDone: boolean) {
  if (status === "special") {
    return `رویداد ویژه: ${episode.title}${specialDone ? "، انجام شد" : "، آماده برای شروع"}`;
  }
  const head = `قسمت ${fa(episode.number)}: ${episode.title} — ${KIND_LABEL[episode.kind]}`;
  switch (status) {
    case "completed":
      return `${head}، تمام‌شده`;
    case "current":
      return `${head}، درس فعلی، ${fa(Math.round(progress * 100))}٪ پیشرفت`;
    case "available":
      return `${head}، آماده برای شروع`;
    default:
      return `${head}، قفل`;
  }
}

/* یک ردیف از مسیر: عنوان قسمت بالای گره، گره با وضعیتش (تمام‌شده، فعلی
   با حلقهٔ پیشرفت، آماده، قفل یا رویداد ویژه) و برچسب «ادامه بده». */
export function LessonNode({ episode, status, progress, specialDone, justDone, nodeRef, onOpen }: Props) {
  const p = Math.max(0, Math.min(1, progress));
  const isSpecial = status === "special";

  return (
    <li
      className={`${home.row} ${toneClass[episode.tone]}`}
      data-status={status}
      data-just={justDone ? "true" : undefined}
      data-joined={isSpecial ? String(specialDone) : undefined}
      style={{ "--dx": episode.offset } as CSSProperties}
    >
      <div className={home.shift}>
        <div className={home.epHead}>
          {isSpecial && (
            <span className={home.specialTag}>
              <svg aria-hidden="true">
                <use href="#i-sparkle" />
              </svg>
              ویژه
            </span>
          )}
          <span className={home.epTitle}>{episode.title}</span>
        </div>

        <div className={home.nodeZone}>
          {status === "current" && (
            <>
              <span className={home.pulse} aria-hidden="true" />
              <svg className={home.ring} viewBox="0 0 108 108" aria-hidden="true">
                <circle className={home.ringTrack} cx="54" cy="54" r={RING_R} />
                <circle
                  className={home.ringFill}
                  cx="54"
                  cy="54"
                  r={RING_R}
                  strokeDasharray={RING_C}
                  strokeDashoffset={RING_C * (1 - p)}
                />
              </svg>
            </>
          )}

          <button
            ref={nodeRef}
            type="button"
            className={home.node}
            disabled={status === "locked"}
            onClick={() => onOpen(episode)}
            aria-label={ariaFor(episode, status, p, specialDone)}
          >
            {/* نوار براق مورب روی دکمه — از قالب آیکون‌های مرجع، بدون کپی */}
            <span className={home.gloss} aria-hidden="true" />
            <svg className={home.nodeIcon} aria-hidden="true">
              <use href={`#k-${episode.kind}`} />
            </svg>

            {status === "completed" && (
              <span className={home.done} aria-hidden="true">
                <svg>
                  <use href="#i-check" />
                </svg>
              </span>
            )}
            {status === "locked" && (
              <span className={home.lockBadge} aria-hidden="true">
                <svg>
                  <use href="#i-lock" />
                </svg>
              </span>
            )}
            {isSpecial &&
              (specialDone ? (
                <span className={home.done} aria-hidden="true">
                  <svg>
                    <use href="#i-check" />
                  </svg>
                </span>
              ) : (
                <span className={home.spark} aria-hidden="true">
                  <svg>
                    <use href="#i-sparkle" />
                  </svg>
                </span>
              ))}
          </button>

          {status === "current" && (
            <span className={home.cta} aria-hidden="true">
              ادامه بده
              <svg>
                <use href="#i-arrow" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </li>
  );
}
