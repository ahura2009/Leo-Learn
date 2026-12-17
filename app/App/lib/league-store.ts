/* ذخیره‌سازی محلی لیگ در مرورگر (localStorage) با الگوی useSyncExternalStore.
   فقط سمت کلاینت خوانده می‌شود؛ برای رندر سروری یک وضعیت ثابت برمی‌گردد.
   همهٔ تغییرها از توابع خالص موتور league.ts می‌گذرند. */

import {
  awardXp,
  createLeagueState,
  dismissPending,
  parseLeagueState,
  selectPower,
  settleLeague,
  type LeagueState,
  type PowerId,
  type PowerRejectReason,
} from "./league";

export const LEAGUE_STORAGE_KEY = "leo-learn:league:v1";

const LISTENERS = new Set<() => void>();

/** وضعیت ثابتِ رندر سروری (قبل از hydration) */
const SERVER_STATE: LeagueState = createLeagueState("آهورا", 0);

let clientState: LeagueState | null = null;

function safeParse(raw: string | null): LeagueState | null {
  if (!raw) return null;
  try {
    return parseLeagueState(JSON.parse(raw));
  } catch {
    return null;
  }
}

function persist(state: LeagueState) {
  try {
    localStorage.setItem(LEAGUE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* حافظه در دسترس نیست؛ وضعیت همین نشست در حافظه می‌ماند */
  }
}

function ensure(): LeagueState {
  if (clientState) return clientState;
  let loaded: LeagueState | null = null;
  try {
    loaded = safeParse(localStorage.getItem(LEAGUE_STORAGE_KEY));
  } catch {
    loaded = null;
  }
  clientState = loaded ?? createLeagueState("آهورا", Date.now());
  if (!loaded) persist(clientState);
  return clientState;
}

function set(next: LeagueState) {
  clientState = next;
  persist(next);
  LISTENERS.forEach((fn) => fn());
}

export function getLeagueSnapshot(): LeagueState {
  if (typeof window === "undefined") return SERVER_STATE;
  return ensure();
}

export function getLeagueServerSnapshot(): LeagueState {
  return SERVER_STATE;
}

export function subscribeLeague(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  ensure();
  LISTENERS.add(onChange);
  return () => {
    LISTENERS.delete(onChange);
  };
}

/* هم‌گام‌سازی بین تب‌های باز همین مرورگر */
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== LEAGUE_STORAGE_KEY || !event.newValue) return;
    const next = safeParse(event.newValue);
    if (next) {
      clientState = next;
      LISTENERS.forEach((fn) => fn());
    }
  });
}

/* ---------- کنش‌ها ---------- */

/** ثبت XP یک درس در لیگ؛ مقدار برگشتی XP ثبت‌شده (با جایزهٔ قدرت) است */
export function leagueAward(amount: number, source: "lesson" | "special", lessonNumber: number): number {
  if (typeof window === "undefined") return 0;
  const current = ensure();
  const out = awardXp(current, { amount, source, lessonNumber, at: Date.now() });
  if (out.state !== current) set(out.state);
  return out.granted;
}

export function leagueChoosePower(powerId: PowerId): { ok: boolean; reason: PowerRejectReason | null } {
  if (typeof window === "undefined") return { ok: false, reason: "not-eternals" };
  const current = ensure();
  const out = selectPower(current, powerId, Date.now());
  if (out.state !== current) set(out.state);
  return { ok: out.ok, reason: out.reason };
}

/** ساعت لیگ: دوره‌های تمام‌شده را تسویه می‌کند */
export function leagueTick(now: number = Date.now()): void {
  if (typeof window === "undefined") return;
  const current = ensure();
  const next = settleLeague(current, now);
  if (next !== current) set(next);
}

export function leagueDismissResult(): void {
  if (typeof window === "undefined") return;
  const current = ensure();
  const next = dismissPending(current);
  if (next !== current) set(next);
}
