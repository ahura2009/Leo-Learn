"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { assetPath } from "@/lib/asset-path";
import {
  KIND_LABEL,
  SEASONS,
  SEASON_ONE_EPISODES,
  fa,
  seasonForScore,
  type EpisodeTone,
} from "./lib/curriculum";
import styles from "./mobile.module.css";
import home from "./home.module.css";

type Theme = "dark" | "light";

/* تم پیش‌فرض تیره است. انتخاب کاربر در localStorage می‌ماند و اسکریپت
   آغازین در layout همان را پیش از اولین رنگ‌آمیزی روی <html> می‌گذارد. */
const THEME_KEY = "leo-learn:theme";
const THEME_COLORS: Record<Theme, string> = { dark: "#171717", light: "#f7f7f7" };
const THEME_EVENT = "leo-learn:theme-change";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* ذخیره‌سازی در دسترس نبود؛ تم همین نشست اعمال می‌شود */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/* تم فعلی همان data-theme روی <html> است که اسکریپت آغازین گذاشته؛
   React آن را از بیرون می‌خواند و با رویداد تغییر تم به‌روز می‌شود. */
function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}
function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
const serverTheme = (): Theme => "dark";

/* شل اپ موبایل: نوار بالا (پروفایل، امتیاز انگلیسی، زنجیره، جم، تم)،
   صفحهٔ خانه (بنر فصل/قسمت و مسیر قسمت‌ها) و نوار پایین
   (خانه، سناریوها، لیگ، فید، فروشگاه و بیشتر). */

type TabId = "home" | "scenarios" | "league" | "feed" | "store";
type MoreId = "club" | "accents" | "pron";
type SheetId = "more" | "score" | null;

/* آیکون‌های نوارها از برگهٔ آیکون‌ها برش خورده‌اند (public/images/app-icons).
   عرض و ارتفاع هر کدام همان نسبت تصویر اصلی است. */
type IconSpec = { w: number; h: number; file?: string };

const ICON: Record<string, IconSpec> = {
  home: { w: 128, h: 104 },
  scenarios: { w: 128, h: 101 },
  league: { w: 128, h: 112 },
  feed: { w: 128, h: 120 },
  gem: { w: 119, h: 128 },
  more: { w: 128, h: 127 },
  flagUs: { w: 128, h: 90, file: "flag-us" },
  flagUk: { w: 128, h: 92, file: "flag-uk" },
  flame: { w: 110, h: 128 },
};

type IconName = keyof typeof ICON;

function UiIcon({ name, className }: { name: IconName; className?: string }) {
  const { w, h, file } = ICON[name];
  return (
    <Image
      className={className}
      src={assetPath(`/images/app-icons/${file ?? name}.png`)}
      width={w}
      height={h}
      alt=""
      priority
    />
  );
}

/* دادهٔ نمونه تا پیشرفت واقعی کاربر به اپ وصل شود. */
const LEARNER = { score: 12, streak: 4, gems: 250, completedEpisodes: 3 };

const toneClass: Record<EpisodeTone, string> = {
  green: home.toneGreen,
  sky: home.toneSky,
  sunny: home.toneSunny,
  coral: home.toneCoral,
  orange: home.toneOrange,
  greenDeep: home.toneGreenDeep,
  skyDeep: home.toneSkyDeep,
  coralDeep: home.toneCoralDeep,
  sunnyDeep: home.toneSunnyDeep,
  orangeDeep: home.toneOrangeDeep,
};

const tabs: { id: TabId; label: string; icon: IconName }[] = [
  { id: "home", label: "خانه", icon: "home" },
  { id: "scenarios", label: "سناریوها", icon: "scenarios" },
  { id: "league", label: "لیگ", icon: "league" },
  { id: "feed", label: "فید", icon: "feed" },
  { id: "store", label: "فروشگاه", icon: "gem" },
];

/* گزینه‌های شیت «بیشتر»: باشگاه و تلفظ آیکون خطی دارند و لهجه‌ها
   پرچم آمریکا و بریتانیا از برگهٔ آیکون‌ها. */
const moreOptions: { id: MoreId; label: string; tone: "orange" | "sky"; icon?: string }[] = [
  { id: "club", label: "باشگاه", tone: "orange", icon: "i-club" },
  { id: "accents", label: "لهجه‌ها", tone: "sky" },
  { id: "pron", label: "تلفظ", tone: "sky", icon: "i-pron" },
];

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [sheet, setSheet] = useState<SheetId>(null);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);

  /* کلید Escape شیت باز را می‌بندد */
  useEffect(() => {
    if (!sheet) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheet(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet]);

  const toggleTheme = () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  };

  const themeLabel = theme === "dark" ? "رفتن به تم روشن" : "رفتن به تم تاریک";

  const season = seasonForScore(LEARNER.score);
  const currentIndex = SEASON_ONE_EPISODES.findIndex(
    (episode) => episode.number === LEARNER.completedEpisodes + 1,
  );
  const currentEpisode =
    SEASON_ONE_EPISODES[currentIndex >= 0 ? currentIndex : 0];
  const menuOpen = sheet === "more";
  const scoreOpen = sheet === "score";

  return (
    <div className={styles.app}>
      <IconSprite />

      <div className={styles.shell}>
        <header className={styles.topbar}>
          <button className={styles.avatar} type="button" aria-label="پروفایل">
            <span className={styles.avatarRing}>
              <Image
                src={assetPath("/images/avatars/avatar-03.webp")}
                width={50}
                height={50}
                alt=""
                priority
              />
            </span>
          </button>

          <div className={styles.stats}>
            <button
              className={`${styles.stat} ${styles.statScore}`}
              type="button"
              aria-label={`امتیاز انگلیسی: ${fa(LEARNER.score)} — دربارهٔ امتیاز`}
              aria-haspopup="dialog"
              aria-expanded={scoreOpen}
              onClick={() => setSheet((open) => (open === "score" ? null : "score"))}
            >
              <UiIcon name="flagUs" />
              <b>{fa(LEARNER.score)}</b>
            </button>

            <span
              className={`${styles.stat} ${styles.statStreak}`}
              title="روز پیوسته"
              aria-label={`${fa(LEARNER.streak)} روز پیوسته`}
            >
              <UiIcon name="flame" />
              <b>{fa(LEARNER.streak)}</b>
            </span>

            <span
              className={`${styles.stat} ${styles.statGem}`}
              title="جم"
              aria-label={`${fa(LEARNER.gems)} جم`}
            >
              <UiIcon name="gem" />
              <b>{fa(LEARNER.gems)}</b>
            </span>
          </div>

          <button
            className={styles.themeBtn}
            type="button"
            data-mode={theme}
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            <svg aria-hidden="true"><use href={theme === "dark" ? "#i-sun" : "#i-moon"} /></svg>
          </button>
        </header>

        <main className={home.screen}>
          {/* بنر بالای مسیر: رنگش رنگ قسمت فعلی است */}
          <section
            className={`${home.banner} ${toneClass[currentEpisode.tone]}`}
            aria-labelledby="episode-title"
          >
            <p className={home.kicker}>
              فصل {fa(season.id)} · قسمت {fa(currentEpisode.number)}
            </p>
            <h1 id="episode-title" className={home.bannerTitle}>
              {currentEpisode.title}
            </h1>
          </section>

          <ol className={home.path} aria-label={`قسمت‌های فصل ${fa(season.id)}`}>
            {SEASON_ONE_EPISODES.map((episode) => {
              const status =
                episode.number <= LEARNER.completedEpisodes
                  ? "done"
                  : episode.number === LEARNER.completedEpisodes + 1
                    ? "current"
                    : "locked";
              const statusText =
                status === "done" ? "، تمام‌شده" : status === "current" ? "، قسمت فعلی" : "، قفل";
              return (
                <li
                  key={episode.number}
                  className={`${home.ep} ${toneClass[episode.tone]}`}
                  data-status={status}
                  style={{ "--dx": `${episode.dx}px` } as CSSProperties}
                >
                  <span className={home.epTitle}>{episode.title}</span>

                  <button
                    className={home.node}
                    type="button"
                    disabled={status === "locked"}
                    aria-label={`قسمت ${fa(episode.number)}: ${episode.title} — ${KIND_LABEL[episode.kind]}${statusText}`}
                  >
                    <svg className={home.nodeIcon} aria-hidden="true">
                      <use href={`#k-${episode.kind}`} />
                    </svg>
                    {status === "done" && (
                      <span className={home.done} aria-hidden="true">
                        <svg><use href="#i-check" /></svg>
                      </span>
                    )}
                  </button>

                  {status === "current" && (
                    <span className={home.continue}>ادامه بده</span>
                  )}
                </li>
              );
            })}
          </ol>
        </main>

        <button
          className={`${styles.overlay} ${sheet ? styles.overlayOpen : ""}`}
          type="button"
          aria-label="بستن"
          tabIndex={sheet ? 0 : -1}
          onClick={() => setSheet(null)}
        />

        {/* شیت «بیشتر» */}
        <div
          className={`${styles.sheet} ${menuOpen ? styles.sheetOpen : ""}`}
          role="menu"
          aria-label="بیشتر"
          aria-hidden={!menuOpen}
        >
          <span className={styles.grabber} aria-hidden="true" />
          <div className={styles.sheetGrid}>
            {moreOptions.map((option) => (
              <button
                key={option.id}
                className={styles.opt}
                type="button"
                role="menuitem"
                data-tone={option.tone}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setSheet(null)}
              >
                <span className={styles.optIc}>
                  {option.icon ? (
                    <svg aria-hidden="true"><use href={`#${option.icon}`} /></svg>
                  ) : (
                    <span className={styles.flags} aria-hidden="true">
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

        {/* شیت «دربارهٔ امتیاز» — تنها جایی که سطح CEFR نمایش داده می‌شود */}
        <div
          className={`${home.scoreSheet} ${scoreOpen ? home.scoreSheetOpen : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="score-title"
          aria-hidden={!scoreOpen}
        >
          <span className={home.grabber} aria-hidden="true" />

          <div className={home.scoreHead}>
            <span className={home.scoreFlag}>
              <UiIcon name="flagUs" />
            </span>
            <div>
              <h2 id="score-title" className={home.scoreTitle}>دربارهٔ امتیاز</h2>
              <p className={home.scoreLead}>
                امتیاز تو <b>{fa(LEARNER.score)}</b> است، پس در فصل {fa(season.id)} هستی.
              </p>
            </div>
          </div>

          <p className={home.scoreNote}>
            امتیاز انگلیسی سطح دقیق تو را نشان می‌دهد و هر فصل محدودهٔ خودش را دارد.
            سطح انگلیسی فقط برای مقایسه آمده است.
          </p>

          <div className={home.seasonTable} role="table" aria-label="فصل‌ها و محدودهٔ امتیاز">
            <div className={`${home.seasonRow} ${home.seasonHead}`} role="row">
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
                  className={`${home.seasonRow} ${isCurrent ? home.seasonCurrent : ""}`}
                  role="row"
                  aria-current={isCurrent ? "true" : undefined}
                >
                  <span role="cell" className={home.seasonName}>
                    فصل {fa(item.id)}
                    {isCurrent && <i className={home.hereDot} aria-hidden="true" />}
                  </span>
                  <span role="cell">{fa(item.episodes)}</span>
                  <span role="cell" className={home.seasonRange}>
                    {fa(item.minScore)} تا {fa(item.maxScore)}
                  </span>
                  <span role="cell" className={home.seasonLevel} dir="ltr">
                    {item.level}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <nav className={styles.dock} aria-label="ناوبری اصلی">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSheet(null);
                }}
              >
                <span className={styles.ic}>
                  <UiIcon name={tab.icon} />
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}

          <button
            className={`${styles.tab} ${menuOpen ? styles.tabActive : ""}`}
            type="button"
            aria-label="بیشتر"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setSheet((open) => (open === "more" ? null : "more"))}
          >
            <span className={styles.ic}>
              <UiIcon name="more" />
            </span>
            <span>بیشتر</span>
          </button>
        </nav>
      </div>
    </div>
  );
}

/* آیکون‌های خطی (تم، نوع قسمت‌ها و باشگاه) یک‌بار در صفحه تعریف می‌شوند
   و با <use> استفاده می‌شوند. آیکون‌های رنگی نوارها تصویر برش‌خورده‌اند. */
function IconSprite() {
  return (
    <svg className={styles.sprite} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-sun" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
          </g>
        </symbol>
        <symbol id="i-moon" viewBox="0 0 24 24">
          <path d="M20.4 14.7A8.7 8.7 0 0 1 9.3 3.6a8.7 8.7 0 1 0 11.1 11.1z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="m5.2 12.6 4.3 4.3L18.8 7.6" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>

        {/* نوع قسمت‌ها */}
        <symbol id="k-listening" viewBox="0 0 24 24">
          <path d="M4.2 14.4v-2.6a7.8 7.8 0 0 1 15.6 0v2.6" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <rect x="2.5" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
          <rect x="16.4" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
        </symbol>
        <symbol id="k-vocabulary" viewBox="0 0 24 24">
          <rect x="4.2" y="3.6" width="15.6" height="16.8" rx="3.6" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M8.3 16.8 12 7.2l3.7 9.6M9.9 13.9h4.2" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="k-grammar" viewBox="0 0 24 24">
          <rect x="7" y="3.4" width="13.4" height="17.2" rx="2.8" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M4 8.2h4.6M4 12h4.6M4 15.8h4.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11.4 8.6h5.8M11.4 12h5.8M11.4 15.4h3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="k-conversation" viewBox="0 0 24 24">
          <path d="M3.2 8.2A4 4 0 0 1 7.2 4.2h5.4a4 4 0 0 1 4 4v2.4a4 4 0 0 1-4 4h-2.4l-3.4 3v-3.1a4 4 0 0 1-3.6-4z" fill="currentColor" />
          <path d="M18.2 10.4a3.3 3.3 0 0 1 3 3.3v1.7a3.3 3.3 0 0 1-3.3 3.3h-.1v2.2l-2.6-2.3" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="k-review" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.2 12a8.8 8.8 0 0 1 8.8-8.8 9.6 9.6 0 0 1 6.6 2.7L20.8 8" />
            <path d="M20.8 3.2v4.8H16" />
            <path d="M20.8 12a8.8 8.8 0 0 1-8.8 8.8 9.6 9.6 0 0 1-6.6-2.7L3.2 16" />
            <path d="M8 16H3.2v4.8" />
          </g>
        </symbol>
        <symbol id="k-test" viewBox="0 0 24 24">
          <path d="M6.2 21V4.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.2 5.2c2.5-1.5 4.8-1.5 7.1-.2 1.7.9 3.4 1 5.3.1v8.3c-1.9.9-3.6.8-5.3-.1-2.3-1.2-4.6-1.2-7.1.3z" fill="currentColor" />
        </symbol>

        {/* گزینه‌های شیت بیشتر */}
        <symbol id="i-club" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9.2" cy="8.6" r="3.1" />
            <path d="M3.6 19.6c.5-3.1 2.7-4.9 5.6-4.9s5.1 1.8 5.6 4.9" />
            <path d="M15.4 6a3 3 0 0 1 0 5.4" />
            <path d="M17.2 15.1c1.8.7 2.9 2.2 3.2 4.5" />
          </g>
        </symbol>
        <symbol id="i-pron" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.4h3.1l4.5-3.7v12.6l-4.5-3.7H4z" />
            <path d="M15 9a4.3 4.3 0 0 1 0 6" />
            <path d="M17.8 6.4a8.3 8.3 0 0 1 0 11.2" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
