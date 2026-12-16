/* وضعیت تعاملی صفحهٔ خانه: امتیاز، XP، جم و قسمت‌های تمام‌شدهٔ مسیر.
   همهٔ توابع خالص‌اند تا صفحه فقط نمایش بدهد. */

import {
  SEASON_ONE_EPISODES,
  type Episode,
} from "./curriculum";

/* ---------- وضعیت قسمت‌ها ---------- */

export type EpisodeStatus = "completed" | "current" | "available" | "locked" | "special";

/** قسمت‌های ترتیبی نقشه (همه به‌جز رویداد ویژه) */
export const SEQUENTIAL_EPISODES = SEASON_ONE_EPISODES.filter((e) => !e.special);

/** قسمت فعلی: اولین قسمت ترتیبی که هنوز تمام نشده. */
export function currentEpisode(done: number[]): Episode | null {
  return SEQUENTIAL_EPISODES.find((e) => !done.includes(e.number)) ?? null;
}

/** قسمت «آماده»: قسمت بعدیِ باز، که می‌توان به آن پرید (jump). */
export function availableEpisode(done: number[]): Episode | null {
  const current = currentEpisode(done);
  if (!current) return null;
  return SEQUENTIAL_EPISODES.find((e) => e.number > current.number && !done.includes(e.number)) ?? null;
}

/** وضعیت همهٔ قسمت‌های نقشه بر اساس قسمت‌های تمام‌شده. */
export function statusesFor(done: number[]): Record<number, EpisodeStatus> {
  const set = new Set(done);
  const current = currentEpisode(done);
  const available = availableEpisode(done);
  const out: Record<number, EpisodeStatus> = {};
  for (const ep of SEASON_ONE_EPISODES) {
    if (ep.special) out[ep.number] = "special";
    else if (set.has(ep.number)) out[ep.number] = "completed";
    else if (current && ep.number === current.number) out[ep.number] = "current";
    else if (available && ep.number === available.number) out[ep.number] = "available";
    else out[ep.number] = "locked";
  }
  return out;
}

/** تعداد قسمت‌های ترتیبی تمام‌شده. */
export function episodesDoneCount(done: number[]): number {
  return SEQUENTIAL_EPISODES.filter((e) => done.includes(e.number)).length;
}

/* ---------- سطح ---------- */

export const XP_PER_LEVEL = 250;

export function xpLevel(xp: number) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const into = xp % XP_PER_LEVEL;
  return { level, into, progress: into / XP_PER_LEVEL, remaining: XP_PER_LEVEL - into };
}

/* ---------- وضعیت صفحه ---------- */

/** سقف قدرت (انرژی) — نقش باتری را دارد، نه XP */
export const POWER_MAX = 100;

/** تعداد قسمت‌های هر درس؛ هر درس یک واحد مسیر است */
export const EPISODES_PER_UNIT = 5;

/** شمارهٔ درس (واحد) هر قسمت روی مسیر */
export function unitOfEpisode(episodeNumber: number): number {
  return Math.ceil(episodeNumber / EPISODES_PER_UNIT);
}

export type HomeState = {
  /** امتیاز انگلیسی (۰ تا ۵۰۰) */
  score: number;
  /** روزهای پیوسته */
  streak: number;
  /** قدرت (انرژی) — مثل باتری، بین ۰ و POWER_MAX */
  power: number;
  xp: number;
  gems: number;
  /** شمارهٔ قسمت‌های ترتیبیِ تمام‌شده */
  done: number[];
  /** پیشرفت قسمت فعلی، بین ۰ و ۱ */
  currentProgress: number;
  /** درس ویژه («در کافه: سفارش») انجام شده است */
  specialDone: boolean;
};

/* دادهٔ نمونه تا پیشرفت واقعی کاربر به اپ وصل شود. */
export const initialHomeState: HomeState = {
  score: 12,
  streak: 4,
  power: 65,
  xp: 1140,
  gems: 250,
  done: [1, 2, 3],
  currentProgress: 0.6,
  specialDone: false,
};

export type HomeAction =
  | { type: "fillLesson" }
  | { type: "completeEpisode"; number: number }
  | { type: "completeSpecial" };

export function homeReducer(state: HomeState, action: HomeAction): HomeState {
  switch (action.type) {
    case "fillLesson": {
      if (!currentEpisode(state.done)) return state;
      return { ...state, currentProgress: 1 };
    }
    case "completeEpisode": {
      if (state.done.includes(action.number)) return state;
      const episode = SEASON_ONE_EPISODES.find((e) => e.number === action.number);
      if (!episode || episode.special) return state;

      const current = currentEpisode(state.done);
      const isCurrent = current?.number === episode.number;

      return {
        ...state,
        done: [...state.done, episode.number].sort((a, b) => a - b),
        currentProgress: isCurrent ? 0 : state.currentProgress,
        xp: state.xp + episode.xp,
      };
    }
    case "completeSpecial": {
      if (state.specialDone) return state;
      const episode = SEASON_ONE_EPISODES.find((e) => e.special);
      if (!episode) return state;
      return { ...state, specialDone: true, xp: state.xp + episode.xp };
    }
    default:
      return state;
  }
}
