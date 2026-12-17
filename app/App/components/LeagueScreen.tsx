"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore, useState, type ReactNode } from "react";
import { assetPath } from "@/lib/asset-path";
import { fa } from "../lib/curriculum";
import {
  activePowerOf,
  CHAMPION_ZONE,
  formatPeriodRange,
  LEAGUES,
  POWERS,
  remainingLabel,
  standingFor,
  zoneOf,
  type LeagueState,
  type PeriodResult,
  type PowerId,
  type StandingSummary,
} from "../lib/league";
import {
  getLeagueServerSnapshot,
  getLeagueSnapshot,
  leagueChoosePower,
  leagueDismissResult,
  leagueTick,
  subscribeLeague,
} from "../lib/league-store";
import l from "../league.module.css";
import { LeagueEmblem } from "./LeagueEmblem";

const OUTCOME_LABEL: Record<PeriodResult["outcome"], string> = {
  promoted: "ارتقا",
  demoted: "سقوط",
  stayed: "ماندگار",
  champion: "قهرمان",
  protected: "سپر",
};

function avatarClass(hue: number) {
  return l[`av${((hue % 8) + 8) % 8}`];
}

/* ---------- صفحهٔ لیگ ---------- */

export function LeagueScreen() {
  const state = useSyncExternalStore(subscribeLeague, getLeagueSnapshot, getLeagueServerSnapshot);
  const [now, setNow] = useState<number | null>(null);

  /* ساعت لیگ: هر ۱۵ ثانیه دوره‌ها را بررسی و شمارش معکوس را تازه می‌کند */
  useEffect(() => {
    const update = () => {
      const t = Date.now();
      leagueTick(t);
      setNow(t);
    };
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  if (now === null) {
    return (
      <div className={l.league} data-league="rookie" aria-busy="true">
        <div className={l.loading}>در حال آماده‌سازی لیگ…</div>
      </div>
    );
  }

  const view = standingFor(state, now);
  const league = view.league;
  const activePower = activePowerOf(state);

  return (
    <div className={l.league} data-league={league.id}>
      {state.pending && <ResultBanner result={state.pending} />}

      <LeagueTop view={view} now={now} />

      <LeagueLadder currentId={league.id} />

      <Leaderboard view={view} state={state} />

      {league.id === "eternals" ? (
        <PowersPanel state={state} activePower={activePower} />
      ) : (
        <EternalsTease />
      )}

      {state.history.length > 0 && <HistoryList history={state.history} />}

      <p className={l.localNote}>
        جدول این دستگاه محلی است و رقبا تمرینی‌اند؛ پیشرفت لیگت در همین مرورگر ذخیره می‌شود.
      </p>
    </div>
  );
}

/* ---------- پیام پایان دوره ---------- */

function resultCopy(result: PeriodResult) {
  switch (result.outcome) {
    case "promoted":
      return {
        title: "ارتقا گرفتی!",
        note: "جزو پنج نفر اول هفته بودی. دور تازه در لیگ بالاتر شروع شد.",
      };
    case "demoted":
      return {
        title: "به لیگ پایین‌تر برگشتی",
        note: "این هفته جزو پنج نفر آخر بودی. از همین هفته دوباره بالا برو.",
      };
    case "champion":
      return { title: "قهرمان هفتهٔ جاودانان!", note: "جزو پنج نفر اول جاودانان ماندی." };
    case "protected":
      return {
        title: "سپر جاودان فعال شد!",
        note: "در منطقهٔ سقوط بودی، ولی قدرت «سپر جاودان» نگهت داشت.",
      };
    default:
      return {
        title: "در لیگ ماندی",
        note: "این هفته در میانهٔ جدول بودی. برای ارتقا باید به پنج نفر اول برسی.",
      };
  }
}

function ResultBanner({ result }: { result: PeriodResult }) {
  const league = LEAGUES.find((x) => x.id === result.leagueId)!;
  const next = LEAGUES.find((x) => x.id === result.nextLeagueId)!;
  const copy = resultCopy(result);
  const promoted = result.outcome === "promoted";
  const demoted = result.outcome === "demoted";
  const title = promoted
    ? `به لیگ ${next.name} ارتقا گرفتی!`
    : demoted
      ? `به لیگ ${next.name} برگشتی`
      : copy.title;

  return (
    <section className={l.result} data-outcome={result.outcome} role="status">
      <div className={l.resultHead}>
        <LeagueEmblem league={result.nextLeagueId} size={58} />
        <div className={l.resultText}>
          <p className={l.resultKicker}>{formatPeriodRange({ id: result.periodId, start: result.start, end: result.end })}</p>
          <h2 className={l.resultTitle}>{title}</h2>
          <p className={l.resultMeta}>
            {promoted || demoted ? `از لیگ ${league.name} به لیگ ${next.name}` : `در لیگ ${league.name}`}
            {" · "}رتبهٔ {fa(result.rank)} از {fa(result.cohort)} · {fa(result.xp)} XP
          </p>
        </div>
        <button className={l.resultClose} type="button" aria-label="بستن پیام" onClick={leagueDismissResult}>
          <svg aria-hidden="true">
            <use href="#i-close" />
          </svg>
        </button>
      </div>
      <p className={l.resultNote}>{copy.note}</p>
    </section>
  );
}

/* ---------- بالای صفحه: نشان بزرگ لیگ فعلی ---------- */

function LeagueTop({ view, now }: { view: StandingSummary; now: number }) {
  const { league, period, me, weeklyXp } = view;
  return (
    <header className={l.top}>
      <div className={l.topHalo}>
        <LeagueEmblem league={league.id} size={116} className={l.topEmblem} />
      </div>
      <h1 id="league-title" className={l.topName}>
        {league.name}
      </h1>
      <p className={l.topSub}>
        <span dir="ltr">{league.latin}</span>
        <i aria-hidden="true">·</i>
        <span>لیگ {fa(league.tier)} از {fa(LEAGUES.length)}</span>
      </p>
      <p className={l.topMeta}>
        <span>رتبهٔ {fa(me.rank)} از {fa(league.cohort)}</span>
        <i aria-hidden="true">·</i>
        <span>{fa(weeklyXp)} XP این هفته</span>
        <i aria-hidden="true">·</i>
        <span>{remainingLabel(period.end - now)} تا پایان</span>
      </p>
    </header>
  );
}

/* ---------- نردبان نُه لیگ ---------- */

function LeagueLadder({ currentId }: { currentId: string }) {
  return (
    <ol className={l.ladder} aria-label="مسیر لیگ‌ها">
      {LEAGUES.map((def) => {
        const cur = def.id === currentId;
        const past = def.tier < LEAGUES.find((x) => x.id === currentId)!.tier;
        return (
          <li
            key={def.id}
            className={l.ladderStep}
            data-state={cur ? "now" : past ? "past" : "next"}
            aria-label={def.name}
            aria-current={cur ? "true" : undefined}
          >
            <LeagueEmblem league={def.id} size={cur ? 52 : 27} />
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- جدول رتبه‌بندی ---------- */

function ZoneDivider({ kind, league }: { kind: "promote" | "champion" | "demote"; league: StandingSummary["league"] }) {
  const next = league.id === "eternals" ? null : LEAGUES[league.tier]; // لیگ بعدی
  const prev = league.tier > 1 ? LEAGUES[league.tier - 2] : null;
  const text =
    kind === "promote"
      ? `منطقهٔ ارتقا — ${fa(league.promote)} نفر اول به لیگ ${next?.name ?? ""} می‌روند`
      : kind === "champion"
        ? `قهرمانان هفته — ${fa(CHAMPION_ZONE)} نفر اول در جاودانان می‌مانند`
        : league.demote === 0
          ? ""
          : `منطقهٔ سقوط — ${fa(league.demote)} نفر آخر به لیگ ${prev?.name ?? ""} برمی‌گردند`;
  if (!text) return null;
  return (
    <li className={l.zoneDivider} data-kind={kind}>
      <svg aria-hidden="true">
        <use href={kind === "demote" ? "#i-down" : "#i-up"} />
      </svg>
      <span>{text}</span>
    </li>
  );
}

function Leaderboard({ view, state }: { view: StandingSummary; state: LeagueState }) {
  const { league, rows } = view;
  const demoteStartRank = league.demote > 0 ? league.cohort - league.demote + 1 : -1;

  return (
    <section className={l.board} aria-labelledby="board-title">
      <header className={l.boardHead}>
        <div>
          <h2 id="board-title" className={l.boardTitle}>
            جدول این هفته
          </h2>
          <p className={l.boardSub}>
            لیگ {league.name} · {fa(league.cohort)} نفر
          </p>
        </div>
        <span className={l.boardRule}>
          <i aria-hidden="true" />
          زنده
        </span>
      </header>

      <ol className={l.rows}>
        {league.id === "eternals" ? (
          <ZoneDivider kind="champion" league={league} />
        ) : (
          <ZoneDivider kind="promote" league={league} />
        )}
        {rows.map((row) => {
          const isYou = row.isYou;
          const isEternal = league.id === "eternals";
          return (
            <Frag key={row.id} before={row.rank === demoteStartRank ? <ZoneDivider kind="demote" league={league} /> : null}>
              <li
                className={l.row}
                data-you={isYou}
                data-zone={zoneOf(league, row.rank)}
                aria-label={
                  isYou
                    ? `رتبهٔ ${fa(row.rank)}، ${state.name}، ${fa(row.xp)} XP، این تویی`
                    : `رتبهٔ ${fa(row.rank)}، ${row.name}، ${fa(row.xp)} XP`
                }
              >
                <span className={l.rank}>{fa(row.rank)}</span>
                {isYou ? (
                  <span className={`${l.avatar} ${l.avatarYou}`} aria-hidden="true">
                    <Image
                      src={assetPath("/images/avatars/avatar-03.webp")}
                      width={32}
                      height={32}
                      alt=""
                      draggable={false}
                    />
                  </span>
                ) : (
                  <span className={`${l.avatar} ${avatarClass(row.hue)}`} aria-hidden="true">
                    {row.name.trim().charAt(0)}
                  </span>
                )}
                <span className={l.name}>
                  <span className={l.nameText}>{isYou ? state.name : row.name}</span>
                  {isYou && isEternal && <LeagueEmblem league="eternals" size={20} />}
                  {isYou && <span className={l.youChip}>تو</span>}
                </span>
                <span className={l.xp}>
                  {fa(row.xp)}
                  <i>XP</i>
                </span>
              </li>
            </Frag>
          );
        })}
      </ol>
    </section>
  );
}

/* قطعه‌ای که می‌تواند یک جداکننده پیش از خودش داشته باشد بدون افزودن wrapper */
function Frag({ before, children }: { before: ReactNode; children: ReactNode }) {
  return (
    <>
      {before}
      {children}
    </>
  );
}

/* ---------- قدرت‌های جاودانان ---------- */

function PowersPanel({ state, activePower }: { state: LeagueState; activePower: PowerId | null }) {
  const lockedThisWeek = state.power !== null && state.powerPeriod === state.periodId;
  const [hint, setHint] = useState<string | null>(null);

  const choose = (id: PowerId) => {
    const res = leagueChoosePower(id);
    if (!res.ok) {
      setHint(res.reason === "locked-this-week" ? "این هفته قدرتش را انتخاب کرده‌ای؛ هفتهٔ بعد می‌توانی عوضش کنی." : "انتخاب ممکن نشد.");
      return;
    }
    setHint(null);
  };

  return (
    <section className={l.powers} aria-labelledby="powers-title">
      <p className={l.kicker}>ویژهٔ جاودانان</p>
      <h2 id="powers-title" className={l.sectionTitle}>
        قدرت ویژه‌ات را انتخاب کن
      </h2>
      <p className={l.sectionLead}>
        فقط یک قدرت؛ تا پایان همین هفته قفل می‌شود و کنار نامت در پروفایل دیده می‌شود.
      </p>

      <ul className={l.powerList}>
        {POWERS.map((power) => {
          const active = activePower === power.id;
          const disabled = lockedThisWeek && !active;
          return (
            <li key={power.id} className={l.powerCard} data-active={active}>
              <span className={l.powerIcon} aria-hidden="true">
                <svg>
                  <use href={`#${power.icon}`} />
                </svg>
              </span>
              <div className={l.powerBody}>
                <b className={l.powerTitle}>{power.title}</b>
                <span className={l.powerSummary}>{power.summary}</span>
                <p className={l.powerDetail}>{power.detail}</p>
              </div>
              {active ? (
                <span className={l.powerOn}>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  فعال
                </span>
              ) : (
                <button
                  className={l.powerBtn}
                  type="button"
                  disabled={disabled}
                  onClick={() => choose(power.id)}
                  aria-label={`انتخاب ${power.title}`}
                >
                  {disabled ? "قفل این هفته" : "انتخاب"}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {hint && (
        <p className={l.powerHint} role="status">
          {hint}
        </p>
      )}
    </section>
  );
}

function EternalsTease() {
  return (
    <section className={l.tease} data-league="eternals" aria-labelledby="tease-title">
      <LeagueEmblem league="eternals" size={58} />
      <div className={l.teaseBody}>
        <p className={l.kicker}>جایگاه ویژهٔ جاودانان</p>
        <h2 id="tease-title" className={l.teaseTitle}>
          در بالاترین لیگ، یک قدرت ویژه انتخاب می‌کنی
        </h2>
        <p className={l.teaseLead}>
          سپر جاودان، ضریب طلایی یا هدیهٔ هفتگی؛ فقط یکی. با رسیدن به لیگ جاودانان باز می‌شود.
        </p>
      </div>
    </section>
  );
}

/* ---------- سابقهٔ هفته‌ها ---------- */

function HistoryList({ history }: { history: PeriodResult[] }) {
  const items = [...history].reverse();
  return (
    <section className={l.history} aria-labelledby="history-title">
      <h2 id="history-title" className={l.sectionTitle}>
        سابقهٔ هفته‌ها
      </h2>
      <ul className={l.histList}>
        {items.map((h) => (
          <li key={h.periodId} className={l.histRow}>
            <LeagueEmblem league={h.nextLeagueId} size={28} />
            <div className={l.histText}>
              <b>{formatPeriodRange({ id: h.periodId, start: h.start, end: h.end })}</b>
              <span>
                رتبهٔ {fa(h.rank)} از {fa(h.cohort)} · {fa(h.xp)} XP
              </span>
            </div>
            <span className={l.histOutcome} data-outcome={h.outcome}>
              {OUTCOME_LABEL[h.outcome]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
