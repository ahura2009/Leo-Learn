/* موتور لیگ لئو لرن — همه‌چیز خالص و بدون وابستگی به مرورگر تا هم در
   صفحهٔ لیگ استفاده شود و هم با تست‌های Node سنجیده شود.

   مفاهیم:
   - نُه لیگ از «تازه‌کار» تا «جاودانان».
   - هر دوره یک هفتهٔ کامل است: از دوشنبه ۰۰:۰۰ UTC تا دوشنبهٔ بعد.
   - هر لیگ ۳۰ نفره است: کاربر واقعی + ۲۹ رقیب تمرینی که XP هفتگی‌شان با
     seed ثابت (شناسهٔ دوره + لیگ) ساخته می‌شود و در طول هفته بالا می‌رود.
   - پنج نفر اول ارتقا، پنج نفر آخر سقوط (تازه‌کار سقوط ندارد؛ جاودانان
     ارتقا ندارد و پنج نفر اولش «قهرمانان هفته»اند).
   - اعضای جاودانان یک «قدرت ویژه» انتخاب می‌کنند که اثر واقعی دارد.
   - هر XP با یک رویداد در دفتر ثبت می‌شود و پیش از پذیرش اعتبارسنجی
     می‌شود (مبلغ درست، فاصلهٔ زمانی، سقف روزانه، تعداد تکرار). */

import { fa, SEASON_ONE_EPISODES } from "./curriculum.ts";

/* ---------- لیگ‌ها ---------- */

export type LeagueId =
  | "rookie"
  | "bronze"
  | "silver"
  | "gold"
  | "platinum"
  | "emerald"
  | "ruby"
  | "diamond"
  | "eternals";

export type LeagueDef = {
  id: LeagueId;
  /** شمارهٔ لیگ از ۱ تا ۹ */
  tier: number;
  /** نام فارسی */
  name: string;
  /** نام لاتین روی نشان و زیر عنوان */
  latin: string;
  tagline: string;
  /** چند نفر اول ارتقا می‌گیرند (۰ یعنی لیگ آخر) */
  promote: number;
  /** چند نفر آخر سقوط می‌کنند (۰ یعنی لیگ اول) */
  demote: number;
  /** تعداد اعضای جدول، با خود کاربر */
  cohort: number;
  /** بازهٔ XP هفتگی رقبای تمرینی: [کمترین، بیشترین] */
  xpRange: [number, number];
};

export const COHORT_SIZE = 30;
export const PROMOTE_COUNT = 10;
export const DEMOTE_COUNT = 5;
export const CHAMPION_ZONE = 10;

function league(
  id: LeagueId,
  tier: number,
  name: string,
  latin: string,
  tagline: string,
  xpRange: [number, number],
  extra?: Partial<Pick<LeagueDef, "promote" | "demote" | "cohort">>,
): LeagueDef {
  return {
    id,
    tier,
    name,
    latin,
    tagline,
    promote: PROMOTE_COUNT,
    demote: DEMOTE_COUNT,
    cohort: COHORT_SIZE,
    xpRange,
    ...extra,
  };
}

export const LEAGUES: LeagueDef[] = [
  league("rookie", 1, "تازه‌کار", "Rookie", "اولین قدم‌ها روی مسیر", [10, 120]),
  league("bronze", 2, "برنز", "Bronze", "گرم شده‌ای؛ ادامه بده", [50, 220]),
  league("silver", 3, "نقره", "Silver", "حالا جدی گرفته‌ای", [100, 320]),
  league("gold", 4, "طلا", "Gold", "برق طلایی رقابت", [180, 480]),
  league("platinum", 5, "پلاتینیوم", "Platinum", "سطح حرفه‌ای‌ها", [300, 700]),
  league("emerald", 6, "زمرد", "Emerald", "درخشان و کمیاب", [450, 950]),
  league("ruby", 7, "یاقوت", "Ruby", "آتشین و بی‌رقیب", [650, 1300]),
  league("diamond", 8, "الماس", "Diamond", "فشرده زیر فشار", [850, 1800]),
  league("eternals", 9, "جاودانان", "Eternals", "بالاتر از زمان", [1200, 2600], { promote: 0 }),
];

export function leagueById(id: LeagueId): LeagueDef {
  return LEAGUES.find((l) => l.id === id) ?? LEAGUES[0];
}

export function nextLeague(id: LeagueId): LeagueDef | null {
  const i = LEAGUES.findIndex((l) => l.id === id);
  return i >= 0 && i < LEAGUES.length - 1 ? LEAGUES[i + 1] : null;
}

export function prevLeague(id: LeagueId): LeagueDef | null {
  const i = LEAGUES.findIndex((l) => l.id === id);
  return i > 0 ? LEAGUES[i - 1] : null;
}

/* ---------- قدرت‌های ویژهٔ جاودانان ---------- */

export type PowerId = "shield" | "boost" | "gift";

export type PowerDef = {
  id: PowerId;
  title: string;
  /** شناسهٔ آیکون در IconSprite */
  icon: string;
  summary: string;
  detail: string;
};

export const POWERS: PowerDef[] = [
  {
    id: "shield",
    title: "سپر جاودان",
    icon: "i-shield",
    summary: "مصونیت از سقوط",
    detail: "اگر در پایان دوره در منطقهٔ سقوط جاودانان باشی، به جای برگشتن به الماس، یک هفتهٔ دیگر در جاودانان می‌مانی.",
  },
  {
    id: "boost",
    title: "ضریب طلایی",
    icon: "i-sparkle",
    summary: "۱۰٪ XP بیشتر روی هر درس",
    detail: "هر XP که از درس‌ها می‌گیری، ۱۰٪ بیشتر در جدول این هفته حساب می‌شود.",
  },
  {
    id: "gift",
    title: "هدیهٔ هفتگی",
    icon: "i-gift",
    summary: "شروع هر هفته با ۱۰۰ XP",
    detail: "در شروع هر دورهٔ تازهٔ جاودانان، ۱۰۰ XP هدیه می‌گیری تا از روز اول جلو باشی.",
  },
];

export const POWER_IDS: PowerId[] = ["shield", "boost", "gift"];
export const GIFT_XP = 100;
export const BOOST_RATE = 0.1;

export function powerById(id: PowerId): PowerDef {
  return POWERS.find((p) => p.id === id) ?? POWERS[0];
}

/* ---------- دوره‌های هفتگی ---------- */

export const DAY_MS = 24 * 60 * 60 * 1000;
export const WEEK_MS = 7 * DAY_MS;

export type Period = { id: string; start: number; end: number };

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function periodIdFromStart(start: number): string {
  const d = new Date(start);
  return `wk-${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

/** دورهٔ هفتگی شامل لحظهٔ ts؛ هفته از دوشنبه ۰۰:۰۰ UTC شروع می‌شود. */
export function periodFor(ts: number): Period {
  const day = DAY_MS;
  const offset = (new Date(ts).getUTCDay() + 6) % 7; // دوشنبه = ۰ ... یکشنبه = ۶
  const start = Math.floor((ts - offset * day) / day) * day;
  return { id: periodIdFromStart(start), start, end: start + WEEK_MS };
}

export function periodFromId(id: string): Period | null {
  const m = /^wk-(\d{4})-(\d{2})-(\d{2})$/.exec(id);
  if (!m) return null;
  const start = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (!Number.isFinite(start) || periodIdFromStart(start) !== id) return null;
  return { id, start, end: start + WEEK_MS };
}

/** پیشرفت هفته از ۰ تا ۱ */
export function periodElapsed(period: Period, now: number): number {
  return Math.max(0, Math.min(1, (now - period.start) / (period.end - period.start)));
}

const faDate = new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "long", timeZone: "UTC" });

/** بازهٔ دوره به تاریخ فارسی: «۲۳ آذر تا ۲۹ آذر» */
export function formatPeriodRange(period: Period): string {
  return `${faDate.format(new Date(period.start))} تا ${faDate.format(new Date(period.end - DAY_MS))}`;
}

/** زمان باقی‌مانده به حروف فارسی */
export function remainingLabel(msLeft: number): string {
  const ms = Math.max(0, msLeft);
  const totalMin = Math.floor(ms / 60000);
  const days = Math.floor(totalMin / (60 * 24));
  const hours = Math.floor((totalMin % (60 * 24)) / 60);
  const mins = totalMin % 60;
  if (days >= 1) return `${fa(days)} روز و ${fa(hours)} ساعت`;
  if (hours >= 1) return `${fa(hours)} ساعت و ${fa(mins)} دقیقه`;
  return `${fa(Math.max(1, mins))} دقیقه`;
}

/* ---------- رقبای تمرینی و جدول رتبه‌بندی ---------- */

const RIVAL_NAMES: [string, string][] = [
  ["سارا", "م"],
  ["امیر", "ر"],
  ["نگار", "ک"],
  ["آرش", "ت"],
  ["مهسا", "ب"],
  ["رضا", "ن"],
  ["الناز", "ص"],
  ["کیان", "ش"],
  ["پریسا", "ح"],
  ["سینا", "ا"],
  ["ترانه", "ج"],
  ["بهنام", "د"],
  ["نازنین", "ع"],
  ["فرهاد", "ق"],
  ["شیرین", "ل"],
  ["پویا", "و"],
  ["آیدا", "ه"],
  ["مسعود", "ی"],
  ["یاسمن", "ف"],
  ["سامان", "گ"],
  ["رویا", "چ"],
  ["حسین", "ز"],
  ["کیمیا", "ط"],
  ["دانیال", "خ"],
  ["غزل", "ذ"],
  ["مهدی", "ض"],
  ["بهاره", "ظ"],
  ["فرزاد", "ث"],
  ["ملیکا", "ژ"],
  ["اسحاق", "س"],
  ["هستی", "پ"],
  ["اسماعیل", "ع"],
  ["ثنا", "ک"],
  ["یوسف", "ر"],
  ["درسا", "م"],
  ["پارسا", "ن"],
];

/** تعداد رنگ آواتار رقیب‌ها (کلاس av0..av7 در CSS) */
export const AVATAR_HUES = 8;

function hash32(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Plan = { name: string; hue: number; target: number; daily: number[] };

/** برنامهٔ ثابت یک رقیب برای یک دوره و لیگ: هدف هفتگی و تقسیم روزانه */
function planFor(periodId: string, leagueId: LeagueId, index: number, display: [string, string]): Plan {
  const rng = mulberry32(hash32(`${periodId}|${leagueId}|r${index}`));
  const def = leagueById(leagueId);
  const [lo, hi] = def.xpRange;
  const skew = Math.pow(rng(), 0.9);
  const target = Math.round((lo + (hi - lo) * skew) / 5) * 5;
  const weights = Array.from({ length: 7 }, () => 0.45 + rng() * 1.15);
  const sum = weights.reduce((a, b) => a + b, 0);
  const daily = weights.map((w) => w / sum);
  const hue = Math.floor(rng() * AVATAR_HUES);
  return { name: `${display[0]} ${display[1]}.`, hue, target, daily };
}

function rivalsFor(period: Period, leagueId: LeagueId): Plan[] {
  const def = leagueById(leagueId);
  const count = def.cohort - 1;
  const rng = mulberry32(hash32(`${period.id}|${leagueId}|names`));
  const pool = [...RIVAL_NAMES];
  /* بُر زدن ثابت: هر دوره ترتیب تازه‌ای از اسم‌ها */
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return Array.from({ length: count }, (_, i) => planFor(period.id, leagueId, i, pool[i % pool.length]));
}

/** XP رقیب پس از گذشت elapsedDays از شروع دوره — صعودی و قطعی */
function xpAt(plan: Plan, elapsedDays: number): number {
  let acc = 0;
  for (let d = 0; d < 7; d++) {
    const frac = Math.max(0, Math.min(1, elapsedDays - d));
    acc += plan.daily[d] * frac;
  }
  return Math.floor(plan.target * acc);
}

export type LeaderRow = {
  id: string;
  name: string;
  /** رنگ آواتار ۰..۷؛ برای کاربر ۱- */
  hue: number;
  xp: number;
  isYou: boolean;
  rank: number;
};

export type Zone = "promote" | "champion" | "safe" | "demote";

export function zoneOf(league: LeagueDef, rank: number): Zone {
  if (league.id === "eternals") {
    if (rank <= CHAMPION_ZONE) return "champion";
    if (rank > league.cohort - league.demote) return "demote";
    return "safe";
  }
  if (rank <= league.promote) return "promote";
  if (league.demote > 0 && rank > league.cohort - league.demote) return "demote";
  return "safe";
}

/** جدول رتبه‌بندی کامل یک لیگ در لحظهٔ now */
export function buildLeaderboard(
  period: Period,
  leagueId: LeagueId,
  user: { name: string; xp: number },
  now: number,
): LeaderRow[] {
  const def = leagueById(leagueId);
  const t = Math.max(period.start, Math.min(period.end, now));
  const elapsedDays = (t - period.start) / DAY_MS;
  const rows: Omit<LeaderRow, "rank">[] = rivalsFor(period, leagueId).map((plan, i) => ({
    id: `r${i}`,
    name: plan.name,
    hue: plan.hue,
    xp: xpAt(plan, elapsedDays),
    isYou: false,
  }));
  rows.push({
    id: "you",
    name: user.name,
    hue: -1,
    xp: Math.max(0, Math.floor(user.xp)),
    isYou: true,
  });
  /* مرتب‌سازی: XP بیشتر اول؛ در تساوی کاربر جلوتر */
  rows.sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (a.isYou !== b.isYou) return a.isYou ? -1 : 1;
    return a.id.localeCompare(b.id);
  });
  return rows.map((row, i) => ({ ...row, rank: i + 1 }));
}

/* ---------- وضعیت و دفتر XP ---------- */

export type XpSource = "lesson" | "special" | "boost" | "gift";

export type XpEvent = {
  id: number;
  at: number;
  periodId: string;
  amount: number;
  source: XpSource;
  lesson?: number;
};

export type PeriodOutcome = "promoted" | "demoted" | "stayed" | "champion" | "protected";

export type PeriodResult = {
  periodId: string;
  start: number;
  end: number;
  leagueId: LeagueId;
  nextLeagueId: LeagueId;
  rank: number;
  xp: number;
  cohort: number;
  outcome: PeriodOutcome;
  /** در همان دورهٔ جاودانان مانده */
  stayedInEternals: boolean;
  /** هفتهٔ بعد جاودانان را نگه داشته */
  movedUp: boolean;
};

export type LeagueState = {
  version: 1;
  name: string;
  joinedAt: number;
  leagueId: LeagueId;
  periodId: string;
  ledger: XpEvent[];
  /** قدرت انتخاب‌شده (فقط در جاودانان فعال است) */
  power: PowerId | null;
  /** دوره‌ای که قدرت در آن انتخاب شده؛ تا پایان همان دوره قابل تغییر نیست */
  powerPeriod: string | null;
  history: PeriodResult[];
  /** نتیجهٔ دورهٔ تمام‌شده که هنوز به کاربر نشان داده نشده */
  pending: PeriodResult | null;
  seq: number;
};

export function createLeagueState(name: string, now: number): LeagueState {
  const p = periodFor(now);
  return {
    version: 1,
    name,
    joinedAt: now,
    leagueId: "rookie",
    periodId: p.id,
    ledger: [],
    power: null,
    powerPeriod: null,
    history: [],
    pending: null,
    seq: 0,
  };
}

export function weeklyXpOf(state: LeagueState): number {
  return state.ledger
    .filter((e) => e.periodId === state.periodId)
    .reduce((sum, e) => sum + e.amount, 0);
}

/** قدرتی که همین حالا اثر دارد: فقط اگر عضو جاودانان باشی */
export function activePowerOf(state: LeagueState): PowerId | null {
  return state.leagueId === "eternals" ? state.power : null;
}

/* ---------- قوانین اعتبارسنجی XP (ضدتقلب محلی) ---------- */

export const DAILY_XP_CAP = 400;
export const MIN_AWARD_GAP_MS = 1500;
export const MAX_REPEAT_PER_LESSON_PER_DAY = 5;

function utcDayStart(ts: number): number {
  return Math.floor(ts / DAY_MS) * DAY_MS;
}

/** فقط رویدادهای چهار دورهٔ آخر نگه داشته می‌شوند */
function pruneLedger(ledger: XpEvent[], currentPeriodId: string): XpEvent[] {
  const cur = periodFromId(currentPeriodId);
  if (!cur) return ledger;
  const cutoff = cur.start - 3 * WEEK_MS;
  const pruned = ledger.filter((e) => e.at >= cutoff);
  return pruned.length === ledger.length ? ledger : pruned;
}

/* ---------- تسویهٔ دوره‌ها ---------- */

function evaluatePeriod(state: LeagueState, period: Period): PeriodResult {
  const def = leagueById(state.leagueId);
  const xp = weeklyXpOf(state);
  const rows = buildLeaderboard(period, def.id, { name: state.name, xp }, period.end);
  const me = rows.find((r) => r.isYou)!;
  const rank = me.rank;
  const zone = zoneOf(def, rank);
  const power = activePowerOf(state);

  let outcome: PeriodOutcome;
  let nextId: LeagueId = def.id;

  if (def.id === "eternals") {
    if (zone === "champion") {
      outcome = "champion";
    } else if (zone === "demote") {
      if (power === "shield") {
        outcome = "protected";
      } else {
        outcome = "demoted";
        nextId = "diamond";
      }
    } else {
      outcome = "stayed";
    }
  } else if (zone === "promote") {
    outcome = "promoted";
    nextId = nextLeague(def.id)!.id;
  } else if (zone === "demote") {
    /* در پایین‌ترین لیگ جایی برای سقوط نیست؛ همان‌جا می‌مانی */
    const below = prevLeague(def.id);
    if (below) {
      outcome = "demoted";
      nextId = below.id;
    } else {
      outcome = "stayed";
    }
  } else {
    outcome = "stayed";
  }

  return {
    periodId: period.id,
    start: period.start,
    end: period.end,
    leagueId: def.id,
    nextLeagueId: nextId,
    rank,
    xp,
    cohort: def.cohort,
    outcome,
    stayedInEternals: def.id === "eternals" && nextId === "eternals",
    movedUp: nextId !== def.id,
  };
}

function applyPeriodStart(state: LeagueState, period: Period): LeagueState {
  if (state.leagueId === "eternals" && state.power === "gift") {
    const seq = state.seq + 1;
    const event: XpEvent = {
      id: seq,
      at: period.start,
      periodId: period.id,
      amount: GIFT_XP,
      source: "gift",
    };
    return { ...state, seq, ledger: [...state.ledger, event] };
  }
  return state;
}

/** اگر یک یا چند دوره از periodId گذشته باشد، همه را به ترتیب تسویه می‌کند */
export function settleLeague(state: LeagueState, now: number): LeagueState {
  let s = state;
  let period = periodFromId(s.periodId) ?? periodFor(now);
  let guard = 0;
  while (now >= period.end && guard++ < 120) {
    const result = evaluatePeriod(s, period);
    const history = [...s.history, result].slice(-16);
    s = { ...s, leagueId: result.nextLeagueId, history, pending: result };
    const next = periodFor(period.end);
    s = { ...s, periodId: next.id };
    s = applyPeriodStart(s, next);
    period = next;
  }
  return s;
}

export function dismissPending(state: LeagueState): LeagueState {
  return state.pending ? { ...state, pending: null } : state;
}

/* ---------- ثبت XP ---------- */

export type AwardInput = {
  amount: number;
  source: "lesson" | "special";
  lessonNumber: number;
  at: number;
};

export type AwardRejection =
  | "unknown-lesson"
  | "source-mismatch"
  | "amount"
  | "clock"
  | "too-fast"
  | "repeat-limit"
  | "daily-cap";

export type AwardOutcome = {
  state: LeagueState;
  /** XP واقعاً ثبت‌شده (شامل جایزهٔ ضریب طلایی)؛ صفر یعنی رد شد */
  granted: number;
  rejected: AwardRejection | null;
};

export function awardXp(state: LeagueState, input: AwardInput): AwardOutcome {
  const s = settleLeague(state, input.at);
  const reject = (reason: AwardRejection): AwardOutcome => ({ state: s, granted: 0, rejected: reason });

  const episode = SEASON_ONE_EPISODES.find((e) => e.number === input.lessonNumber);
  if (!episode) return reject("unknown-lesson");
  if (input.source === "special" ? !episode.special : !!episode.special) return reject("source-mismatch");
  /* مبلغ درخواستی باید دقیقاً همان جایزهٔ همان درس باشد؛ کم و زیادش دست‌کاری است */
  if (!Number.isInteger(input.amount) || input.amount !== episode.xp) return reject("amount");

  const lastAt = s.ledger.reduce((max, e) => Math.max(max, e.at), 0);
  if (input.at < lastAt) return reject("clock");
  if (lastAt > 0 && input.at - lastAt < MIN_AWARD_GAP_MS) return reject("too-fast");

  const dayStart = utcDayStart(input.at);
  const dayEvents = s.ledger.filter((e) => e.at >= dayStart && e.at < dayStart + DAY_MS);
  const repeats = dayEvents.filter(
    (e) => e.lesson === episode.number && (e.source === "lesson" || e.source === "special"),
  ).length;
  if (repeats >= MAX_REPEAT_PER_LESSON_PER_DAY) return reject("repeat-limit");

  const dayTotal = dayEvents.reduce((sum, e) => sum + e.amount, 0);
  const remaining = DAILY_XP_CAP - dayTotal;
  if (remaining < input.amount) return reject("daily-cap");

  let bonus = 0;
  if (activePowerOf(s) === "boost") bonus = Math.round(input.amount * BOOST_RATE);
  bonus = Math.min(bonus, remaining - input.amount);

  let seq = s.seq;
  const events: XpEvent[] = [
    { id: ++seq, at: input.at, periodId: s.periodId, amount: input.amount, source: input.source, lesson: episode.number },
  ];
  if (bonus > 0) {
    events.push({ id: ++seq, at: input.at, periodId: s.periodId, amount: bonus, source: "boost", lesson: episode.number });
  }

  const ledger = pruneLedger([...s.ledger, ...events], s.periodId);
  return {
    state: { ...s, seq, ledger },
    granted: input.amount + bonus,
    rejected: null,
  };
}

/* ---------- انتخاب قدرت ویژه ---------- */

export type PowerRejectReason = "not-eternals" | "locked-this-week" | "unknown-power";

export type PowerSelectOutcome = {
  state: LeagueState;
  ok: boolean;
  reason: PowerRejectReason | null;
};

export function selectPower(state: LeagueState, powerId: PowerId, at: number): PowerSelectOutcome {
  const s = settleLeague(state, at);
  if (!POWER_IDS.includes(powerId)) return { state: s, ok: false, reason: "unknown-power" };
  if (s.leagueId !== "eternals") return { state: s, ok: false, reason: "not-eternals" };
  if (s.power === powerId) return { state: s, ok: true, reason: null };
  if (s.powerPeriod === s.periodId && s.power !== null) {
    return { state: s, ok: false, reason: "locked-this-week" };
  }
  return { state: { ...s, power: powerId, powerPeriod: s.periodId }, ok: true, reason: null };
}

/* ---------- انتخابگرهای نمایش ---------- */

export type StandingSummary = {
  period: Period;
  league: LeagueDef;
  weeklyXp: number;
  rows: LeaderRow[];
  me: LeaderRow;
  zone: Zone;
  next: LeagueDef | null;
  prev: LeagueDef | null;
  /** فاصله تا منطقهٔ ارتقا (۰ یعنی داخل آن)؛ در جاودانان بی‌معنی است */
  ranksToPromotion: number;
  /** فاصله تا منطقهٔ سقوط (۰ یعنی داخل آن یا لیگ بدون سقوط) */
  ranksToDemotion: number;
  /** اختلاف XP با نفر بعدی بالای جدول (اگر باشد) */
  xpToNextAbove: number | null;
};

export function standingFor(state: LeagueState, now: number): StandingSummary {
  const period = periodFor(now);
  const def = leagueById(state.leagueId);
  const weeklyXp = weeklyXpOf(state);
  const rows = buildLeaderboard(period, def.id, { name: state.name, xp: weeklyXp }, now);
  const me = rows.find((r) => r.isYou)!;
  const zone = zoneOf(def, me.rank);
  const above = rows.find((r) => r.rank === me.rank - 1) ?? null;
  return {
    period,
    league: def,
    weeklyXp,
    rows,
    me,
    zone,
    next: nextLeague(def.id),
    prev: prevLeague(def.id),
    ranksToPromotion: def.promote > 0 ? Math.max(0, me.rank - def.promote) : 0,
    ranksToDemotion: def.demote > 0 ? Math.max(0, def.cohort - def.demote + 1 - me.rank) : 0,
    xpToNextAbove: above ? Math.max(0, above.xp - me.xp) : null,
  };
}

/* ---------- اعتبارسنجی دادهٔ ذخیره‌شده ---------- */

const IDS = new Set(LEAGUES.map((l) => l.id));

export function parseLeagueState(raw: unknown): LeagueState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (r.version !== 1) return null;
  if (typeof r.name !== "string" || !r.name.trim()) return null;
  if (typeof r.joinedAt !== "number" || !Number.isFinite(r.joinedAt)) return null;
  if (typeof r.leagueId !== "string" || !IDS.has(r.leagueId as LeagueId)) return null;
  if (typeof r.periodId !== "string" || !periodFromId(r.periodId)) return null;
  if (!Array.isArray(r.ledger)) return null;
  const ledger: XpEvent[] = [];
  for (const item of r.ledger) {
    if (!item || typeof item !== "object") return null;
    const e = item as Record<string, unknown>;
    if (
      typeof e.id !== "number" ||
      typeof e.at !== "number" ||
      typeof e.periodId !== "string" ||
      typeof e.amount !== "number" ||
      !Number.isFinite(e.amount) ||
      e.amount <= 0 ||
      e.amount > 1000 ||
      !["lesson", "special", "boost", "gift"].includes(String(e.source))
    ) {
      return null;
    }
    ledger.push({
      id: e.id,
      at: e.at,
      periodId: e.periodId,
      amount: e.amount,
      source: e.source as XpSource,
      ...(typeof e.lesson === "number" ? { lesson: e.lesson } : {}),
    });
  }
  const power = r.power === null || r.power === undefined ? null : (r.power as PowerId);
  if (power !== null && !POWER_IDS.includes(power)) return null;
  const powerPeriod = typeof r.powerPeriod === "string" ? r.powerPeriod : null;
  if (typeof r.seq !== "number" || !Number.isFinite(r.seq)) return null;
  const history = Array.isArray(r.history) ? (r.history as PeriodResult[]).filter((h) => h && typeof h.periodId === "string") : [];
  const pending =
    r.pending && typeof r.pending === "object" && typeof (r.pending as PeriodResult).periodId === "string"
      ? (r.pending as PeriodResult)
      : null;

  return {
    version: 1,
    name: r.name.trim().slice(0, 40),
    joinedAt: r.joinedAt,
    leagueId: r.leagueId as LeagueId,
    periodId: r.periodId,
    ledger,
    power,
    powerPeriod,
    history,
    pending,
    seq: r.seq,
  };
}
