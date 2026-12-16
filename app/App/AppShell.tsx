"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { fa, SEASON_ONE_EPISODES, seasonForScore, type Episode } from "./lib/curriculum";
import {
  CAFE_EVENT,
  CHEST_REWARD,
  currentEpisode,
  episodesDoneCount,
  eventDaysDone,
  homeReducer,
  initialHomeState,
  statusesFor,
} from "./lib/home-state";
import { applyTheme, readTheme, serverTheme, subscribeTheme } from "./lib/theme";
import home from "./home.module.css";
import shell from "./shell.module.css";
import { BadgesRow } from "./components/BadgesRow";
import { BottomNav, TABS, type TabId } from "./components/BottomNav";
import { DailyQuests } from "./components/DailyQuests";
import { FxLayer, type BurstFx, type FlyFx } from "./components/FxLayer";
import { IconSprite } from "./components/IconSprite";
import { LearningPath } from "./components/LearningPath";
import { RewardChest } from "./components/RewardChest";
import { SeasonBanner } from "./components/SeasonBanner";
import { LessonSheet, MoreSheet, RewardDialog, ScoreSheet } from "./components/Sheets";
import { TopBar } from "./components/TopBar";
import { UiIcon, type IconName } from "./components/UiIcon";
import { WeeklyEvent } from "./components/WeeklyEvent";

type SheetId = "more" | "score" | null;
type ChestPhase = "idle" | "shaking" | "reward";
type Point = { x: number; y: number };

const EPISODES_BY_NUMBER = new Map<number, Episode>(SEASON_ONE_EPISODES.map((e) => [e.number, e]));
const CAFE_EPISODE = EPISODES_BY_NUMBER.get(CAFE_EVENT.episodeNumber)!;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* شل اپ موبایل: نوار بالا، صفحهٔ خانه (مسیر یادگیری + بازی‌وارسازی) یا
   صفحهٔ «به‌زودی» تب‌های دیگر، نوار پایین و شیت‌ها؛ به‌همراه جلوه‌های جشن. */
export function AppShell() {
  const [state, dispatch] = useReducer(homeReducer, initialHomeState);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [sheet, setSheet] = useState<SheetId>(null);
  const [lesson, setLesson] = useState<{ open: boolean; episode: Episode | null }>({
    open: false,
    episode: null,
  });
  const [chestPhase, setChestPhase] = useState<ChestPhase>("idle");
  const [justDone, setJustDone] = useState<number | null>(null);
  const [flies, setFlies] = useState<FlyFx[]>([]);
  const [bursts, setBursts] = useState<BurstFx[]>([]);
  const [bumpXp, setBumpXp] = useState(false);
  const [bumpGems, setBumpGems] = useState(false);
  const [busy, setBusy] = useState(false);

  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);

  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLElement>(null);
  const xpRef = useRef<HTMLSpanElement>(null);
  const gemRef = useRef<HTMLSpanElement>(null);
  const chestArtRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<number, HTMLButtonElement>());
  const timers = useRef<number[]>([]);
  const fxSeq = useRef(0);

  /* آخرین وضعیت برای کارهایی که با تأخیر (پس از انیمیشن) اجرا می‌شوند */
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current = timers.current.filter((t) => t !== id);
      fn();
    }, ms);
    timers.current.push(id);
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const statuses = useMemo(() => statusesFor(state.done), [state.done]);
  const current = currentEpisode(state.done);
  const season = seasonForScore(state.score);
  const doneCount = episodesDoneCount(state.done);
  const mapTotal = SEASON_ONE_EPISODES.length;
  const lessonStatus = lesson.episode ? statuses[lesson.episode.number] : null;

  /* ---------- اندازه‌گیری و جلوه‌ها ---------- */

  const centerOf = useCallback((el: Element | null): Point | null => {
    const shellEl = shellRef.current;
    if (!shellEl || !el) return null;
    const s = shellEl.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
  }, []);

  const nodeCenter = useCallback(
    (number: number) => centerOf(nodeRefs.current.get(number) ?? null),
    [centerOf],
  );

  const addBurst = useCallback(
    (at: Point, count = 14) => {
      if (prefersReducedMotion()) return;
      const id = ++fxSeq.current;
      setBursts((list) => [...list, { id, x: at.x, y: at.y, count }]);
      later(() => setBursts((list) => list.filter((b) => b.id !== id)), 1400);
    },
    [later],
  );

  const addFly = useCallback(
    (from: Point, to: Point, text: string) => {
      if (prefersReducedMotion()) return;
      const id = ++fxSeq.current;
      setFlies((list) => [
        ...list,
        {
          id,
          fromX: from.x - 34,
          fromY: from.y - 15,
          dx: to.x - from.x,
          dy: to.y - from.y,
          text,
        },
      ]);
      later(() => setFlies((list) => list.filter((f) => f.id !== id)), 1150);
    },
    [later],
  );

  const pulseXp = useCallback(() => {
    setBumpXp(true);
    later(() => setBumpXp(false), 650);
  }, [later]);

  const pulseGems = useCallback(() => {
    setBumpGems(true);
    later(() => setBumpGems(false), 650);
  }, [later]);

  const celebrateNode = useCallback(
    (number: number, xpGain: number) => {
      const center = nodeCenter(number);
      if (center) {
        addBurst(center);
        const target = centerOf(xpRef.current);
        if (target && xpGain > 0) addFly(center, target, `+${fa(xpGain)} XP`);
      }
      setJustDone(number);
      later(() => setJustDone(null), 1300);
      if (xpGain > 0) later(pulseXp, 760);
    },
    [addBurst, addFly, centerOf, later, nodeCenter, pulseXp],
  );

  /* ---------- حرکت‌ها ---------- */

  const openEpisode = useCallback(
    (episode: Episode) => {
      if (statuses[episode.number] === "locked") return;
      setSheet(null);
      setLesson({ open: true, episode });
    },
    [statuses],
  );

  const closeLesson = useCallback(() => setLesson((l) => ({ ...l, open: false })), []);

  const finishEpisode = useCallback(
    (number: number) => {
      const before = stateRef.current;
      if (before.done.includes(number)) {
        setBusy(false);
        return;
      }
      const after = homeReducer(before, { type: "completeEpisode", number });
      const gain = after.xp - before.xp;
      dispatch({ type: "completeEpisode", number });
      celebrateNode(number, gain);
      later(() => setBusy(false), 1050);
    },
    [celebrateNode, later],
  );

  const joinEvent = useCallback(
    (number: number) => {
      if (stateRef.current.eventTodayDone) return;
      dispatch({ type: "joinEventToday" });
      const center = nodeCenter(number);
      const shellEl = shellRef.current;
      /* کاغذرنگی فقط وقتی گره در دید است */
      if (center && shellEl && center.y > 60 && center.y < shellEl.clientHeight - 90) {
        addBurst(center, 12);
      }
      setJustDone(number);
      later(() => setJustDone(null), 1300);
    },
    [addBurst, later, nodeCenter],
  );

  const startLesson = useCallback(() => {
    const episode = lesson.episode;
    if (!episode || busy) return;
    const status = statuses[episode.number];
    setLesson((l) => ({ ...l, open: false }));

    if (episode.special) {
      joinEvent(episode.number);
      return;
    }
    if (status === "current") {
      /* حلقهٔ پیشرفت تا ۱۰۰٪ پر می‌شود، بعد درس تمام می‌شود */
      setBusy(true);
      dispatch({ type: "fillLesson" });
      later(() => finishEpisode(episode.number), 780);
    } else if (status === "available") {
      /* پرش به قسمت بازِ بعدی */
      setBusy(true);
      later(() => finishEpisode(episode.number), 80);
    }
  }, [busy, finishEpisode, joinEvent, later, lesson.episode, statuses]);

  const openLessonByNumber = useCallback(
    (number: number) => {
      const episode = EPISODES_BY_NUMBER.get(number);
      if (episode) openEpisode(episode);
    },
    [openEpisode],
  );

  const openChest = useCallback(() => {
    if (stateRef.current.chest !== "ready" || chestPhase !== "idle") return;
    const artCenter = centerOf(chestArtRef.current);
    const gemTarget = centerOf(gemRef.current);
    const xpTarget = centerOf(xpRef.current);

    setChestPhase("shaking");
    later(() => {
      if (stateRef.current.chest !== "ready") {
        setChestPhase("idle");
        return;
      }
      dispatch({ type: "openChest" });
      setChestPhase("reward");
      if (artCenter) {
        addBurst(artCenter, 18);
        if (gemTarget) addFly({ x: artCenter.x - 18, y: artCenter.y + 16 }, gemTarget, `+${fa(CHEST_REWARD.gems)} جم`);
        if (xpTarget) addFly({ x: artCenter.x + 18, y: artCenter.y + 2 }, xpTarget, `+${fa(CHEST_REWARD.xp)} XP`);
      }
      later(() => {
        pulseGems();
        pulseXp();
      }, 760);
    }, 430);
  }, [addBurst, addFly, centerOf, chestPhase, later, pulseGems, pulseXp]);

  const closeReward = useCallback(() => setChestPhase("idle"), []);

  /* کلید Escape هر چه باز است را می‌بندد */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (chestPhase === "reward") setChestPhase("idle");
      else if (lesson.open) setLesson((l) => ({ ...l, open: false }));
      else if (sheet) setSheet(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chestPhase, lesson.open, sheet]);

  const selectTab = (tab: TabId) => {
    setSheet(null);
    setActiveTab(tab);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const registerNode = useCallback((number: number, el: HTMLButtonElement | null) => {
    if (el) nodeRefs.current.set(number, el);
    else nodeRefs.current.delete(number);
  }, []);

  const overlayOpen = sheet !== null || lesson.open;
  const news = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const eventDone = eventDaysDone(state);
  const eventDay = state.eventTodayDone
    ? eventDone
    : Math.min(CAFE_EVENT.totalDays, state.eventDoneDays + 1);

  return (
    <div className={shell.app}>
      <IconSprite />

      <div className={shell.shell} ref={shellRef}>
        <TopBar
          state={state}
          theme={theme}
          onToggleTheme={() => applyTheme(theme === "dark" ? "light" : "dark")}
          onOpenScore={() => setSheet((s) => (s === "score" ? null : "score"))}
          scoreOpen={sheet === "score"}
          bumpXp={bumpXp}
          bumpGems={bumpGems}
          xpRef={xpRef}
          gemRef={gemRef}
        />

        <main className={home.screen} ref={scrollRef}>
          <div key={activeTab} className={home.pane}>
            {activeTab === "home" ? (
              <>
                <SeasonBanner
                  season={season}
                  episode={current}
                  done={Math.min(mapTotal, doneCount + (state.eventTodayDone ? 1 : 0))}
                  total={mapTotal}
                />

                <LearningPath
                  season={season}
                  done={state.done}
                  statuses={statuses}
                  progress={state.currentProgress}
                  score={state.score}
                  eventTodayDone={state.eventTodayDone}
                  justDone={justDone}
                  onOpenEpisode={openEpisode}
                  onOpenScore={() => setSheet("score")}
                  registerNode={registerNode}
                />

                <div className={home.sections}>
                  <DailyQuests state={state} />
                  <RewardChest
                    chest={state.chest}
                    shaking={chestPhase === "shaking"}
                    onOpen={openChest}
                    artRef={chestArtRef}
                  />
                  <WeeklyEvent
                    doneDays={eventDone}
                    todayDone={state.eventTodayDone}
                    onStartToday={() => openLessonByNumber(CAFE_EVENT.episodeNumber)}
                  />
                  <BadgesRow state={state} />
                </div>
              </>
            ) : (
              <ComingSoon tab={news} onHome={() => selectTab("home")} />
            )}
          </div>
        </main>

        <button
          className={`${shell.overlay} ${overlayOpen ? shell.overlayOpen : ""}`}
          type="button"
          aria-label="بستن"
          tabIndex={overlayOpen ? 0 : -1}
          onClick={() => {
            setSheet(null);
            closeLesson();
          }}
        />

        <MoreSheet open={sheet === "more"} onClose={() => setSheet(null)} />
        <ScoreSheet open={sheet === "score"} score={state.score} />
        <LessonSheet
          open={lesson.open}
          episode={lesson.episode}
          status={lessonStatus}
          progress={state.currentProgress}
          seasonId={season.id}
          eventDay={eventDay}
          eventTotal={CAFE_EVENT.totalDays}
          eventTodayDone={state.eventTodayDone}
          onClose={closeLesson}
          onStart={startLesson}
        />
        <RewardDialog
          open={chestPhase === "reward"}
          gems={CHEST_REWARD.gems}
          xp={CHEST_REWARD.xp}
          onClose={closeReward}
        />

        <FxLayer flies={flies} bursts={bursts} />

        <BottomNav
          active={activeTab}
          menuOpen={sheet === "more"}
          onSelect={selectTab}
          onMore={() => setSheet((s) => (s === "more" ? null : "more"))}
        />
      </div>
    </div>
  );
}

/* صفحهٔ موقت تب‌هایی که هنوز ساخته نشده‌اند */
function ComingSoon({
  tab,
  onHome,
}: {
  tab: { label: string; icon: IconName };
  onHome: () => void;
}) {
  return (
    <div className={home.soon}>
      <span className={home.soonIc}>
        <UiIcon name={tab.icon} />
      </span>
      <h1 className={home.soonTitle}>{tab.label}</h1>
      <p className={home.soonLead}>
        این بخش هنوز ساخته نشده است و به‌زودی از همین‌جا در دسترس خواهد بود.
      </p>
      <button className={home.soonBtn} type="button" onClick={onHome}>
        برگشت به خانه
      </button>
    </div>
  );
}
