"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "../components/Avatar";
import { useApp } from "../components/AppProvider";
import { useAuth } from "../components/AuthProvider";
import { useRequireProfile } from "../hooks/useRequireProfile";
import { displayPhone } from "../lib/auth/phone";
import { messageFor } from "../lib/auth/types";
import { speak, useTtsSupported } from "../lib/tts";
import {
  LEVELS,
  WEEKDAYS,
  goalLabel,
  levelLabel,
  type Level,
} from "../lib/types";
import ui from "../components/Ui.module.css";
import styles from "./settings.module.css";

/* تنظیمات — حساب، یادگیری، اعلان‌ها، نمایش، زبان، صدا، داده و پشتیبانی.
   هر چیزی که store پشتیبانی می‌کند مستقیم روی پروفایل ذخیره می‌شود؛
   بقیهٔ کلیدها محلی و در همین مرورگر می‌مانند. */

const TIMES = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "12:00",
  "14:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

const DAILY_MINUTES = [5, 10, 15, 20, 30];

const SPEEDS = [
  { value: 0.75, label: "آهسته" },
  { value: 0.92, label: "عادی" },
  { value: 1.1, label: "سریع" },
];

const TEXT_SIZES = [
  { value: "normal", label: "عادی", px: "16px" },
  { value: "large", label: "بزرگ", px: "17.5px" },
  { value: "larger", label: "بزرگ‌تر", px: "19px" },
] as const;

type TextSize = (typeof TEXT_SIZES)[number]["value"];

type LocalPrefs = {
  notifyPractice: boolean;
  notifyReview: boolean;
  notifyNews: boolean;
  speed: number;
  textSize: TextSize;
};

const DEFAULT_PREFS: LocalPrefs = {
  notifyPractice: true,
  notifyReview: true,
  notifyNews: false,
  speed: 0.92,
  textSize: "normal",
};

const PREFS_KEY = "leo-learn:settings";

function readPrefs(): LocalPrefs | null {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalPrefs>;
    return { ...DEFAULT_PREFS, ...parsed };
  } catch {
    return null;
  }
}

function writePrefs(prefs: LocalPrefs) {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* فضا پر یا دسترسی بسته — تنظیمات بی‌صدا ادامه می‌دهد */
  }
}

export default function SettingsPage() {
  const router = useRouter();
  const { ready, profile, user } = useRequireProfile();
  const { progress, saveProfile, resetAll } = useApp();
  const { signOut } = useAuth();
  const voiceReady = useTtsSupported();

  const [prefs, setPrefs] = useState<LocalPrefs>(DEFAULT_PREFS);
  const [prefsLoaded, setPrefsLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = readPrefs();
    if (stored) setPrefs(stored);
    setPrefsLoaded(true);
  }, []);

  useEffect(() => {
    if (!prefsLoaded) return;
    writePrefs(prefs);
  }, [prefs, prefsLoaded]);

  /* اندازهٔ متن روی همان متغیری می‌نشیند که شل اپ می‌خواند. */
  useEffect(() => {
    const size = TEXT_SIZES.find((option) => option.value === prefs.textSize);
    document.documentElement.style.setProperty(
      "--app-text",
      size ? size.px : "16px",
    );
  }, [prefs.textSize]);

  useEffect(
    () => () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    },
    [],
  );

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const flashSaved = () => {
    setSaved(true);
    if (savedTimer.current) clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setSaved(false), 2200);
  };

  const save = async (patch: Parameters<typeof saveProfile>[0]) => {
    setError(null);
    try {
      await saveProfile(patch);
      flashSaved();
    } catch (caught) {
      setError(messageFor(caught));
    }
  };

  const setPref = <K extends keyof LocalPrefs>(
    key: K,
    value: LocalPrefs[K],
  ) => {
    setPrefs((current) => ({ ...current, [key]: value }));
  };

  const toggleDay = (day: number) => {
    const next = profile.scheduleDays.includes(day)
      ? profile.scheduleDays.filter((value) => value !== day)
      : [...profile.scheduleDays, day].sort((a, b) => a - b);
    void save({ scheduleDays: next });
  };

  const handleExport = () => {
    const payload = {
      app: "leo-learn",
      exportedAt: new Date().toISOString(),
      profile,
      progress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "leo-learn-backup.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetAll();
    setConfirmReset(false);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    setError(null);
    try {
      await signOut();
      router.replace("/App/sign-in");
    } catch (caught) {
      setError(messageFor(caught));
      setSigningOut(false);
    }
  };

  const joined = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(profile.createdAt));

  const wordCount = Object.keys(progress.words).length;
  const lessonCount = Object.values(progress.scenarios).filter(
    (scenario) => scenario.completedAt,
  ).length;
  const practicedDays = progress.days.length;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <span className={ui.eyebrow}>تنظیمات</span>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>تنظیمات</h1>
          {saved ? (
            <span className={styles.saved} role="status">
              ذخیره شد
            </span>
          ) : null}
        </div>
      </header>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {/* ---------- حساب ---------- */}
      <section className={styles.section} aria-labelledby="settings-account">
        <div className={styles.sectionHead}>
          <h2 id="settings-account" className={styles.sectionTitle}>
            حساب
          </h2>
          <Link href="/App/profile" className={styles.sectionLink}>
            ویرایش پروفایل
            <Icon name="chevron" size={14} />
          </Link>
        </div>

        <div className={styles.identity}>
          <Avatar id={profile.avatar} name={profile.name} size={64} />
          <div className={styles.identityText}>
            <span className={styles.identityName}>{profile.name}</span>
            {user ? (
              <span className={styles.identityPhone} dir="ltr">
                {displayPhone(user.phone)}
              </span>
            ) : null}
          </div>
        </div>

        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt>سطح</dt>
            <dd>
              {profile.level} · {levelLabel[profile.level]}
            </dd>
          </div>
          <div className={styles.fact}>
            <dt>هدف اصلی</dt>
            <dd>{goalLabel[profile.goal]}</dd>
          </div>
          <div className={styles.fact}>
            <dt>هدف‌های انتخابی</dt>
            <dd>
              {profile.goals.length > 0
                ? profile.goals.map((goal) => goalLabel[goal]).join("، ")
                : goalLabel[profile.goal]}
            </dd>
          </div>
          <div className={styles.fact}>
            <dt>عضویت</dt>
            <dd>{joined}</dd>
          </div>
        </dl>
      </section>

      {/* ---------- یادگیری ---------- */}
      <section className={styles.section} aria-labelledby="settings-learning">
        <div className={styles.sectionHead}>
          <h2 id="settings-learning" className={styles.sectionTitle}>
            یادگیری
          </h2>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>سطح فعلی</span>
            <span className={styles.fieldValue}>{levelLabel[profile.level]}</span>
          </div>
          <div className={styles.chips}>
            {LEVELS.map((level: Level) => {
              const active = profile.level === level;
              return (
                <button
                  key={level}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  aria-label={levelLabel[level]}
                  onClick={() => void save({ level })}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>هدف روزانه</span>
            <span className={styles.fieldValue}>
              {profile.dailyMinutes} دقیقه
            </span>
          </div>
          <div className={styles.chips}>
            {DAILY_MINUTES.map((minutes) => {
              const active = profile.dailyMinutes === minutes;
              return (
                <button
                  key={minutes}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => void save({ dailyMinutes: minutes })}
                >
                  {minutes} دقیقه
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>ساعت یادآور</span>
            <span className={styles.fieldValue}>
              {profile.scheduleTime || "تعیین نشده"}
            </span>
          </div>
          <select
            className={styles.select}
            value={profile.scheduleTime}
            onChange={(event) =>
              void save({ scheduleTime: event.target.value })
            }
            aria-label="ساعت یادآور تمرین"
          >
            <option value="">بدون یادآور</option>
            {TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>روزهای تمرین</span>
            <span className={styles.fieldValue}>
              {profile.scheduleDays.length} روز در هفته
            </span>
          </div>
          <div className={styles.chips}>
            {WEEKDAYS.map((day, index) => {
              const active = profile.scheduleDays.includes(index);
              return (
                <button
                  key={day}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => toggleDay(index)}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- اعلان‌ها ---------- */}
      <section
        className={styles.section}
        aria-labelledby="settings-notifications"
      >
        <div className={styles.sectionHead}>
          <h2 id="settings-notifications" className={styles.sectionTitle}>
            اعلان‌ها
          </h2>
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.fieldLabel}>یادآور تمرین روزانه</span>
            <span className={styles.toggleSub}>
              در روزهای تمرین، سر ساعت یادآور اعلام شود
            </span>
          </span>
          <Switch
            label="یادآور تمرین روزانه"
            checked={prefs.notifyPractice}
            onChange={() =>
              setPref("notifyPractice", !prefs.notifyPractice)
            }
          />
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.fieldLabel}>مرور آیتم‌های درس</span>
            <span className={styles.toggleSub}>
              وقتی نوبت مرور یک مرحلهٔ اشتباه می‌رسد
            </span>
          </span>
          <Switch
            label="مرور آیتم‌های درس"
            checked={prefs.notifyReview}
            onChange={() => setPref("notifyReview", !prefs.notifyReview)}
          />
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.fieldLabel}>درس‌های تازه</span>
            <span className={styles.toggleSub}>
              خبر اضافه شدن سناریو و موضوع گرامر جدید
            </span>
          </span>
          <Switch
            label="درس‌های تازه"
            checked={prefs.notifyNews}
            onChange={() => setPref("notifyNews", !prefs.notifyNews)}
          />
        </div>
      </section>

      {/* ---------- نمایش ---------- */}
      <section className={styles.section} aria-labelledby="settings-appearance">
        <div className={styles.sectionHead}>
          <h2 id="settings-appearance" className={styles.sectionTitle}>
            نمایش
          </h2>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>پوسته</span>
            <span className={styles.fieldValue}>سرمه‌ای</span>
          </div>
          <div className={styles.chips}>
            <button
              type="button"
              className={`${styles.chip} ${styles.chipActive}`}
              aria-pressed="true"
            >
              تیره
            </button>
            <button
              type="button"
              className={styles.chip}
              disabled
              aria-pressed="false"
            >
              روشن
              <span className={styles.soon}>به‌زودی</span>
            </button>
            <button
              type="button"
              className={styles.chip}
              disabled
              aria-pressed="false"
            >
              سیستم
              <span className={styles.soon}>به‌زودی</span>
            </button>
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>اندازهٔ متن</span>
            <span className={styles.fieldValue}>
              {
                TEXT_SIZES.find((option) => option.value === prefs.textSize)
                  ?.label
              }
            </span>
          </div>
          <div className={styles.chips}>
            {TEXT_SIZES.map((option) => {
              const active = prefs.textSize === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => setPref("textSize", option.value)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- زبان و صدا ---------- */}
      <section className={styles.section} aria-labelledby="settings-language">
        <div className={styles.sectionHead}>
          <h2 id="settings-language" className={styles.sectionTitle}>
            زبان و صدا
          </h2>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>زبان برنامه</span>
            <span className={styles.fieldValue}>فارسی</span>
          </div>
          <div className={styles.chips}>
            <button
              type="button"
              className={`${styles.chip} ${styles.chipActive}`}
              aria-pressed="true"
            >
              فارسی
            </button>
            <button
              type="button"
              className={styles.chip}
              disabled
              aria-pressed="false"
            >
              English
              <span className={styles.soon}>به‌زودی</span>
            </button>
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <span className={styles.fieldLabel}>سرعت نمونهٔ صدا</span>
            <span className={styles.fieldValue}>
              {SPEEDS.find((speed) => speed.value === prefs.speed)?.label}
            </span>
          </div>
          <div className={styles.chips}>
            {SPEEDS.map((speed) => {
              const active = prefs.speed === speed.value;
              return (
                <button
                  key={speed.value}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => setPref("speed", speed.value)}
                >
                  {speed.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.toggleRow}>
          <span className={styles.toggleText}>
            <span className={styles.fieldLabel}>شنیدن نمونه</span>
            <span className={styles.toggleSub}>
              {voiceReady
                ? "یک جملهٔ انگلیسی با سرعت انتخاب‌شده پخش می‌شود"
                : "این مرورگر پخش صدا ندارد"}
            </span>
          </span>
          <button
            type="button"
            className={styles.playButton}
            disabled={!voiceReady}
            onClick={() =>
              speak(
                "Hi, I'm Leo. Let's practise English together.",
                prefs.speed,
              )
            }
          >
            <Icon name="play" size={15} />
            پخش
          </button>
        </div>
      </section>

      {/* ---------- داده ---------- */}
      <section className={styles.section} aria-labelledby="settings-data">
        <div className={styles.sectionHead}>
          <h2 id="settings-data" className={styles.sectionTitle}>
            داده
          </h2>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{practicedDays}</span>
            <span className={styles.statLabel}>روز تمرین</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{lessonCount}</span>
            <span className={styles.statLabel}>درس کامل‌شده</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{wordCount}</span>
            <span className={styles.statLabel}>واژهٔ ثبت‌شده</span>
          </div>
        </div>

        <div className={styles.actionRow}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleExport}
          >
            <Icon name="download" size={16} />
            خروجی گرفتن از پیشرفت
          </button>
          {confirmReset ? (
            <span className={styles.confirmGroup}>
              <button
                type="button"
                className={`${styles.actionButton} ${styles.danger}`}
                onClick={handleReset}
              >
                بله، پاک کن
              </button>
              <button
                type="button"
                className={styles.actionButton}
                onClick={() => setConfirmReset(false)}
              >
                انصراف
              </button>
            </span>
          ) : (
            <button
              type="button"
              className={`${styles.actionButton} ${styles.danger}`}
              onClick={() => setConfirmReset(true)}
            >
              <Icon name="trash" size={16} />
              پاک کردن پیشرفت
            </button>
          )}
        </div>
      </section>

      {/* ---------- پشتیبانی ---------- */}
      <section className={styles.section} aria-labelledby="settings-support">
        <div className={styles.sectionHead}>
          <h2 id="settings-support" className={styles.sectionTitle}>
            پشتیبانی
          </h2>
        </div>

        <Link href="/App/settings/support" className={styles.navRow}>
          <span className={styles.navIcon}>
            <Icon name="help" size={17} />
          </span>
          <span className={styles.navBody}>
            <span className={styles.fieldLabel}>پشتیبانی</span>
            <span className={styles.navSub}>
              سؤال، مشکل فنی یا گزارش محتوا
            </span>
          </span>
          <span className={styles.navChevron}>
            <Icon name="chevron" size={16} />
          </span>
        </Link>
      </section>

      <button
        type="button"
        className={styles.signOut}
        onClick={() => void handleSignOut()}
        disabled={signingOut}
      >
        <Icon name="logout" size={16} />
        {signingOut ? "در حال خروج…" : "خروج از حساب"}
      </button>
    </div>
  );
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`${styles.switch} ${checked ? styles.switchOn : ""}`}
      onClick={onChange}
    >
      <span className={styles.knob} />
    </button>
  );
}

function Icon({ name, size = 17 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "help") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.6" />
        <path d="M12 17.2h.01" />
      </svg>
    );
  }
  if (name === "chevron") {
    return (
      <svg {...common} strokeWidth={2.2}>
        <path d="M15 18l-6-6 6-6" />
      </svg>
    );
  }
  if (name === "download") {
    return (
      <svg {...common}>
        <path d="M12 4v11" />
        <path d="M7.5 10.5 12 15l4.5-4.5" />
        <path d="M5 19.5h14" />
      </svg>
    );
  }
  if (name === "trash") {
    return (
      <svg {...common}>
        <path d="M4.5 7h15" />
        <path d="M9.5 7V5.4c0-.5.4-.9.9-.9h3.2c.5 0 .9.4.9.9V7" />
        <path d="M6.5 7l.9 11.6c.1.8.7 1.4 1.5 1.4h6.2c.8 0 1.4-.6 1.5-1.4L17.5 7" />
        <path d="M10.5 10.8v5.4M13.5 10.8v5.4" />
      </svg>
    );
  }
  if (name === "play") {
    return (
      <svg {...common}>
        <path d="M8 5.5v13l10-6.5-10-6.5z" />
      </svg>
    );
  }
  if (name === "logout") {
    return (
      <svg {...common}>
        <path d="M14.5 8V5.8c0-.7-.6-1.3-1.3-1.3H5.8c-.7 0-1.3.6-1.3 1.3v12.4c0 .7.6 1.3 1.3 1.3h7.4c.7 0 1.3-.6 1.3-1.3V16" />
        <path d="M10.5 12h9" />
        <path d="M16.5 8.5 20 12l-3.5 3.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
