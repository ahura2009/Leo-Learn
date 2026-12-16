/* وضعیت بازی‌وارسازی صفحهٔ خانه: امتیاز، XP، مأموریت‌های روزانه، صندوق
   پاداش، رویداد هفته و نشان‌ها. همهٔ توابع خالص‌اند تا صفحه فقط نمایش بدهد. */

import {
  SEASON_ONE_EPISODES,
  type Episode,
  type EpisodeTone,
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

/** تعداد روزهای انجام‌شدهٔ نقشه (ترتیبی + رویداد) — برای نشان فصل. */
export function mapDoneCount(state: HomeState): number {
  return episodesDoneCount(state.done) + (state.eventTodayDone ? 1 : 0);
}

/* ---------- سطح ---------- */

export const XP_PER_LEVEL = 250;

export function xpLevel(xp: number) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const into = xp % XP_PER_LEVEL;
  return { level, into, progress: into / XP_PER_LEVEL, remaining: XP_PER_LEVEL - into };
}

/* ---------- مأموریت‌های روزانه ---------- */

export type QuestId = "lesson" | "review" | "listen";

export type QuestDef = {
  id: QuestId;
  title: string;
  /** شناسهٔ آیکون در IconSprite */
  icon: string;
  tone: EpisodeTone;
  target: number;
  rewardXp: number;
};

export const DAILY_QUESTS: QuestDef[] = [
  { id: "lesson", title: "یک درس کامل کن", icon: "i-play", tone: "green", target: 1, rewardXp: 10 },
  { id: "review", title: "۶ جمله را مرور کن", icon: "i-review", tone: "sky", target: 6, rewardXp: 15 },
  { id: "listen", title: "۵ دقیقه گوش بده", icon: "i-headphones", tone: "orange", target: 5, rewardXp: 10 },
];

/* ---------- صندوق پاداش ---------- */

export const CHEST_REWARD = { gems: 60, xp: 20 };

/* ---------- رویداد هفته ---------- */

export const CAFE_EVENT = {
  title: "هفتهٔ کافه",
  lead: "پنج روز، پنج موقعیت در کافه؛ هر روز یک دیالوگ کوتاه.",
  totalDays: 5,
  /** قسمت ویژه‌ای که چالش امروز به آن وصل است */
  episodeNumber: 9,
};

/* ---------- وضعیت صفحه ---------- */

export type ChestState = "locked" | "ready" | "opened";

export type HomeState = {
  name: string;
  /** امتیاز انگلیسی (۰ تا ۵۰۰) */
  score: number;
  /** روزهای پیوسته */
  streak: number;
  xp: number;
  gems: number;
  /** شمارهٔ قسمت‌های ترتیبیِ تمام‌شده */
  done: number[];
  /** پیشرفت قسمت فعلی، بین ۰ و ۱ */
  currentProgress: number;
  /** پیشرفت هر مأموریت تا سقف هدفش */
  quests: Record<QuestId, number>;
  chest: ChestState;
  /** روزهای انجام‌شدهٔ رویداد کافه پیش از امروز */
  eventDoneDays: number;
  /** چالش امروز رویداد ثبت شده است */
  eventTodayDone: boolean;
  /** واژه‌های یادگرفته‌شده — برای نشان‌ها */
  words: number;
};

/* دادهٔ نمونه تا پیشرفت واقعی کاربر به اپ وصل شود. */
export const initialHomeState: HomeState = {
  name: "آهورا",
  score: 12,
  streak: 4,
  xp: 1140,
  gems: 250,
  done: [1, 2, 3],
  currentProgress: 0.6,
  quests: { lesson: 0, review: 4, listen: 3 },
  chest: "locked",
  eventDoneDays: 2,
  eventTodayDone: false,
  words: 12,
};

export type HomeAction =
  | { type: "fillLesson" }
  | { type: "completeEpisode"; number: number }
  | { type: "openChest" }
  | { type: "joinEventToday" };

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

      let xp = state.xp + episode.xp;

      /* مأموریت درس با تمام شدن اولین قسمت کامل می‌شود؛ جایزه‌اش همان لحظه اضافه می‌شود */
      const quest = DAILY_QUESTS.find((q) => q.id === "lesson");
      const before = state.quests.lesson;
      const after = quest ? Math.min(quest.target, before + 1) : before;
      if (quest && before < quest.target && after >= quest.target) xp += quest.rewardXp;

      const current = currentEpisode(state.done);
      const isCurrent = current?.number === episode.number;

      return {
        ...state,
        done: [...state.done, episode.number].sort((a, b) => a - b),
        currentProgress: isCurrent ? 0 : state.currentProgress,
        xp,
        quests: { ...state.quests, lesson: after },
        chest: state.chest === "locked" ? "ready" : state.chest,
      };
    }
    case "openChest": {
      if (state.chest !== "ready") return state;
      return {
        ...state,
        chest: "opened",
        gems: state.gems + CHEST_REWARD.gems,
        xp: state.xp + CHEST_REWARD.xp,
      };
    }
    case "joinEventToday": {
      if (state.eventTodayDone) return state;
      return { ...state, eventTodayDone: true };
    }
    default:
      return state;
  }
}

/* ---------- انتخابگرها ---------- */

export function eventDaysDone(state: HomeState): number {
  return Math.min(CAFE_EVENT.totalDays, state.eventDoneDays + (state.eventTodayDone ? 1 : 0));
}

export function questsDoneCount(state: HomeState): number {
  return DAILY_QUESTS.filter((q) => state.quests[q.id] >= q.target).length;
}

/* ---------- نشان‌ها ---------- */

export type BadgeId =
  | "first-step"
  | "streak-3"
  | "cafe-hero"
  | "xp-1000"
  | "words-25"
  | "season-1";

export type BadgeDef = {
  id: BadgeId;
  title: string;
  description: string;
  /** شناسهٔ آیکون تصویری در UiIcon */
  icon: "home" | "flame" | "feed" | "bolt" | "stats" | "league";
  tone: EpisodeTone;
  goal: number;
};

export const BADGES: BadgeDef[] = [
  { id: "first-step", title: "اولین قدم", description: "اولین درس را تمام کن", icon: "home", tone: "green", goal: 1 },
  { id: "streak-3", title: "شعلهٔ سه‌روزه", description: "۳ روز پشت سر هم تمرین کن", icon: "flame", tone: "orange", goal: 3 },
  { id: "cafe-hero", title: "قهرمان کافه", description: "۳ روز از هفتهٔ کافه را انجام بده", icon: "feed", tone: "coral", goal: 3 },
  { id: "xp-1000", title: "هزار امتیاز", description: "۱٬۰۰۰ XP جمع کن", icon: "bolt", tone: "sunny", goal: 1000 },
  { id: "words-25", title: "واژه‌نامه", description: "۲۵ واژه یاد بگیر", icon: "stats", tone: "sky", goal: 25 },
  { id: "season-1", title: "فاتح نقشه", description: "ده قسمت نقشهٔ فصل ۱ را تمام کن", icon: "league", tone: "sunny", goal: 10 },
];

export type BadgeProgress = BadgeDef & { progress: number; earned: boolean };

export function badgesFor(state: HomeState): BadgeProgress[] {
  const values: Record<BadgeId, number> = {
    "first-step": Math.min(episodesDoneCount(state.done), 1),
    "streak-3": Math.min(state.streak, 3),
    "cafe-hero": Math.min(eventDaysDone(state), 3),
    "xp-1000": Math.min(state.xp, 1000),
    "words-25": Math.min(state.words, 25),
    "season-1": Math.min(mapDoneCount(state), 10),
  };
  return BADGES.map((badge) => {
    const progress = values[badge.id];
    return { ...badge, progress, earned: progress >= badge.goal };
  });
}
