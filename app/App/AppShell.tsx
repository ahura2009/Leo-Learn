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
  currentEpisode,
  homeReducer,
  initialHomeState,
  statusesFor,
  unitOfEpisode,
} from "./lib/home-state";
import { leagueAward } from "./lib/league-store";
import { usePasswordPrompt } from "./lib/auth/usePasswordPrompt";
import { applyTheme, readTheme, serverTheme, subscribeTheme } from "./lib/theme";
import home from "./home.module.css";
import shell from "./shell.module.css";
import { BottomNav, TABS, type TabId } from "./components/BottomNav";
import { FxLayer, type BurstFx, type FlyFx } from "./components/FxLayer";
import { IconSprite } from "./components/IconSprite";
import { LeagueScreen } from "./components/LeagueScreen";
import { LearningPath } from "./components/LearningPath";
import { ProfileSheet } from "./components/ProfileSheet";
import { SeasonBar } from "./components/SeasonBar";
import { StoreScreen } from "./components/StoreScreen";
import { LessonSheet, MoreSheet, ScoreSheet } from "./components/Sheets";
import { TopBar } from "./components/TopBar";
import { UiIcon, type IconName } from "./components/UiIcon";

type SheetId = "more" | "score" | "profile" | null;
type Point = { x: number; y: number };

const EPISODES_BY_NUMBER = new Map<number, Episode>(SEASON_ONE_EPISODES.map((e) => [e.number, e]));
const SPECIAL_EPISODE = SEASON_ONE_EPISODES.find((e) => e.special);

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* شل اپ موبایل: نوار بالا، مسیر یادگیری (یا صفحهٔ «به‌زودی» تب‌های دیگر)،
   نوار پایین و شیت‌ها؛ به‌همراه جلوه‌های جشن هنگام تمام شدن درس. */
export function AppShell() {
  const [state, dispatch] = useReducer(homeReducer, initialHomeState);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [sheet, setSheet] = useState<SheetId>(null);
  const [lesson, setLesson] = useState<{ open: boolean; episode: Episode | null }>({
    open: false,
    episode: null,
  });
  const [justDone, setJustDone] = useState<number | null>(null);
  const [flies, setFlies] = useState<FlyFx[]>([]);
  const [bursts, setBursts] = useState<BurstFx[]>([]);
  const [bumpLevel, setBumpLevel] = useState(false);
  const [busy, setBusy] = useState(false);

  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);

  /* ده ثانیه بعد از ورودِ کاربر تازه‌ثبت‌نام‌شده به خانهٔ اپ، صفحهٔ ساخت رمز باز می‌شود */
  usePasswordPrompt();

  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLElement>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);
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

  /* وقتی XP می‌رسد حلقهٔ سطح دور آواتار بالا می‌پرد */
  const pulseLevel = useCallback(() => {
    setBumpLevel(true);
    later(() => setBumpLevel(false), 650);
  }, [later]);

  const celebrateNode = useCallback(
    (number: number, xpGain: number) => {
      const center = nodeCenter(number);
      if (center) {
        addBurst(center);
        const target = centerOf(avatarRef.current);
        if (target && xpGain > 0) addFly(center, target, `+${fa(xpGain)} XP`);
      }
      setJustDone(number);
      later(() => setJustDone(null), 1300);
      if (xpGain > 0) later(pulseLevel, 760);
    },
    [addBurst, addFly, centerOf, later, nodeCenter, pulseLevel],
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

  const completeEpisode = useCallback(
    (number: number) => {
      const before = stateRef.current;
      if (before.done.includes(number)) {
        setBusy(false);
        return;
      }
      const after = homeReducer(before, { type: "completeEpisode", number });
      const base = after.xp - before.xp;
      /* همان XP در دفتر لیگ ثبت می‌شود؛ قدرت «ضریب طلایی» جاودانان ممکن است اضافه‌اش کند */
      const leagueGain = leagueAward(base, "lesson", number);
      const gain = Math.max(base, leagueGain);
      dispatch({ type: "completeEpisode", number });
      celebrateNode(number, gain);
      later(() => setBusy(false), 1050);
    },
    [celebrateNode, later],
  );

  const completeSpecial = useCallback(() => {
    const before = stateRef.current;
    if (before.specialDone || !SPECIAL_EPISODE) {
      setBusy(false);
      return;
    }
    const after = homeReducer(before, { type: "completeSpecial" });
    const base = after.xp - before.xp;
    const leagueGain = leagueAward(base, "special", SPECIAL_EPISODE.number);
    const gain = Math.max(base, leagueGain);
    dispatch({ type: "completeSpecial" });
    celebrateNode(SPECIAL_EPISODE.number, gain);
    later(() => setBusy(false), 1050);
  }, [celebrateNode, later]);

  const startLesson = useCallback(() => {
    const episode = lesson.episode;
    if (!episode || busy) return;
    const status = statuses[episode.number];
    setLesson((l) => ({ ...l, open: false }));

    if (episode.special) {
      setBusy(true);
      later(completeSpecial, 80);
      return;
    }
    if (status === "current") {
      /* حلقهٔ پیشرفت تا ۱۰۰٪ پر می‌شود، بعد درس تمام می‌شود */
      setBusy(true);
      dispatch({ type: "fillLesson" });
      later(() => completeEpisode(episode.number), 780);
    } else if (status === "available") {
      /* پرش به قسمت بازِ بعدی */
      setBusy(true);
      later(() => completeEpisode(episode.number), 80);
    }
  }, [busy, completeEpisode, completeSpecial, later, lesson.episode, statuses]);

  /* کلید Escape هر چه باز است را می‌بندد */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (lesson.open) setLesson((l) => ({ ...l, open: false }));
      else if (sheet) setSheet(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lesson.open, sheet]);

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
  /* قسمت و درسِ روی نوار بالای مسیر: قسمت فعلی، یا آخرین قسمت وقتی همه تمام شده‌اند */
  const headerEpisode = current ?? [...SEASON_ONE_EPISODES].reverse().find((e) => !e.special) ?? SEASON_ONE_EPISODES[0];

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
          bumpLevel={bumpLevel}
          avatarRef={avatarRef}
          onOpenProfile={() => setSheet((s) => (s === "profile" ? null : "profile"))}
        />

        {activeTab === "home" ? (
          /* صفحهٔ خانه: نوار فصل، جعبهٔ عکس و جعبهٔ متن ثابت‌اند؛ فقط
             ناحیهٔ دایره‌ها اسکرول می‌شود و با پیشرفت تغییر می‌کند. */
          <main key="home" className={home.homeMain}>
            <h1 className={home.srOnly}>
              مسیر یادگیری — فصل {fa(season.id)}: قسمت {fa(headerEpisode.number)}
            </h1>
            <SeasonBar
              seasonId={season.id}
              episodeNumber={headerEpisode.number}
              unitNumber={unitOfEpisode(headerEpisode.number)}
            />

            <div className={home.pane}>
              <div className={home.photoBox} aria-hidden="true" />
              <div className={home.textBox}>درس ۱: اولین روز در بیرمنگام</div>
            </div>

            <div
              className={home.pathScroll}
              ref={(el) => {
                scrollRef.current = el;
              }}
            >
              <LearningPath
                done={state.done}
                statuses={statuses}
                progress={state.currentProgress}
                specialDone={state.specialDone}
                justDone={justDone}
                onOpenEpisode={openEpisode}
                registerNode={registerNode}
              />
            </div>
          </main>
        ) : (
          <main
            key={activeTab}
            className={home.screen}
            ref={(el) => {
              scrollRef.current = el;
            }}
          >
            <div className={home.pane}>
              {activeTab === "league" ? (
                <LeagueScreen />
              ) : activeTab === "store" ? (
                <StoreScreen />
              ) : (
                <ComingSoon tab={news} onHome={() => selectTab("home")} />
              )}
            </div>
          </main>
        )}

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
        <ProfileSheet
          open={sheet === "profile"}
          onClose={() => setSheet(null)}
          onGoLeague={() => selectTab("league")}
        />
        <ScoreSheet open={sheet === "score"} score={state.score} />
        <LessonSheet
          open={lesson.open}
          episode={lesson.episode}
          status={lessonStatus}
          progress={state.currentProgress}
          seasonId={season.id}
          specialDone={state.specialDone}
          onStart={startLesson}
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
  tab: { label: string; icon?: IconName; glyph?: string };
  onHome: () => void;
}) {
  return (
    <div className={home.soon}>
      <span className={home.soonIc}>
        {tab.icon ? (
          <UiIcon name={tab.icon} />
        ) : (
          <svg aria-hidden="true">
            <use href={`#${tab.glyph}`} />
          </svg>
        )}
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
