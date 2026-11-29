"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { useRequireProfile } from "../hooks/useRequireProfile";
import { useApp } from "../components/AppProvider";
import { useAuth } from "../components/AuthProvider";
import { AuthBanner } from "../components/auth/AuthBanner";
import { Avatar } from "../components/Avatar";
import { AVATARS } from "../lib/avatars";
import { displayPhone } from "../lib/auth/phone";
import { messageFor } from "../lib/auth/types";
import { lastSevenDays, longestStreak } from "../lib/profile-stats";
import { currentStreak, todayKey } from "../lib/storage";
import {
  GOALS,
  LEVELS,
  MAX_GOALS,
  WEEKDAYS,
  goalLabel,
  levelLabel,
  type Goal,
  type Level,
} from "../lib/types";
import ui from "../components/Ui.module.css";
import styles from "./profile.module.css";

/* پروفایل — چیدمان ردیفی: هویت، تنظیمات، آمار، زنجیره، حساب.
   هر تنظیم یک ردیف است و همان لحظه باز می‌شود؛ ذخیره با نوار پایین. */

const BIO_MAX = 60;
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

type Draft = {
  name: string;
  bio: string;
  level: Level;
  goals: Goal[];
  scheduleDays: number[];
  scheduleTime: string;
  avatar: string;
  dailyMinutes: number;
};

type Picker = "details" | "level" | "goals" | "schedule" | "daily" | null;
type RowKey = Exclude<NonNullable<Picker>, "details">;

/* جای کارت شناور روی صفحه. یا از لبهٔ پایین دکمه آویزان است (top) یا
   وقتی پایین جا نیست، از لبهٔ بالایش (bottom) و رو به بالا باز می‌شود. */
type Spot = {
  top: number | null;
  bottom: number | null;
  right: number;
  width: number;
  maxHeight: number;
  above: boolean;
  lensX: number;
  lensY: number;
};

const sameList = (a: unknown[], b: unknown[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

export default function ProfilePage() {
  const router = useRouter();
  const { ready, profile, user } = useRequireProfile();
  const { progress, saveProfile, resetAll } = useApp();
  const { signOut } = useAuth();

  const [draft, setDraft] = useState<Draft | null>(null);
  const [saved, setSaved] = useState(false);
  const [picker, setPicker] = useState<Picker>(null);
  const [pendingGoals, setPendingGoals] = useState<Goal[]>([]);
  const [pendingDays, setPendingDays] = useState<number[]>([]);
  const [pendingTime, setPendingTime] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [spot, setSpot] = useState<Spot | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const editRef = useRef<HTMLButtonElement | null>(null);
  const rowRefs = useRef<Partial<Record<RowKey, HTMLButtonElement | null>>>({});

  /* Esc هر لایهٔ باز را می‌بندد — کارت ویرایش هم مثل بقیه. */
  useEffect(() => {
    if (!picker) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPicker(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [picker]);

  /* هر کارت از دکمهٔ خودش آویزان است، پس مختصاتش را همان لحظه از
     دکمهٔ بازکننده می‌گیریم؛ با اسکرول و تغییر اندازه هم چسبیده می‌ماند.
     اگر زیر دکمه جا نباشد، کارت رو به بالا باز می‌شود. */
  useEffect(() => {
    if (!picker) return;
    const anchor =
      picker === "details" ? heroRef.current : rowRefs.current[picker];
    if (!anchor) return;

    const measure = () => {
      const rect = anchor.getBoundingClientRect();
      const roomBelow = window.innerHeight - rect.bottom - 16;
      const roomAbove = rect.top - 16;
      /* کارت‌ها بلندتر از یک ردیف‌اند؛ اگر زیرِ دکمه جای کافی نباشد و
         بالای آن جای بیشتری باشد، رو به بالا باز می‌شود تا فوترش نبرد. */
      const above = roomBelow < 460 && roomAbove > roomBelow;
      const width = Math.round(
        Math.min(
          picker === "details" ? 420 : 460,
          rect.width - 8,
          window.innerWidth - 24,
        ),
      );
      const right = Math.round(
        Math.min(window.innerWidth - rect.right, window.innerWidth - width - 12),
      );
      setSpot({
        top: above ? null : Math.round(rect.bottom + 10),
        bottom: above ? Math.round(window.innerHeight - rect.top + 10) : null,
        right: Math.max(right, 12),
        width,
        maxHeight: Math.max(240, Math.min(above ? roomAbove : roomBelow, 560)),
        above,
        lensX: Math.round(rect.right - width / 2),
        lensY: Math.round(above ? rect.top : rect.bottom),
      });
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      /* اندازهٔ قبلی نمانَد تا بار بعد کارت سر جای درست باز شود. */
      setSpot(null);
      /* برگرداندن فوکوس به همان دکمه‌ای که کارت را باز کرد. */
      const back = picker === "details" ? editRef.current : anchor;
      back?.focus({ preventScroll: true });
    };
  }, [picker]);

  /* کارت تازه سوار شده؛ فوکوس را داخلش می‌بریم تا صفحه‌کلید هم جا نیفتد. */
  const focusedFor = useRef<Picker>(null);
  useEffect(() => {
    if (!picker || !spot) {
      if (!picker) focusedFor.current = null;
      return;
    }
    if (focusedFor.current === picker) return;
    focusedFor.current = picker;
    cardRef.current?.focus({ preventScroll: true });
  }, [picker, spot]);

  if (!ready || !profile || !user) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const form: Draft = draft ?? {
    name: profile.name,
    bio: profile.bio,
    level: profile.level,
    goals: profile.goals,
    scheduleDays: profile.scheduleDays,
    scheduleTime: profile.scheduleTime,
    avatar: profile.avatar,
    dailyMinutes: profile.dailyMinutes,
  };

  const edit = (patch: Partial<Draft>) => {
    setDraft({ ...form, ...patch });
    setSaved(false);
    setError(null);
  };

  const changes = {
    name: form.name.trim() !== profile.name ? form.name.trim() : undefined,
    bio: form.bio.trim() !== profile.bio ? form.bio.trim() : undefined,
    level: form.level !== profile.level ? form.level : undefined,
    goals: !sameList(form.goals, profile.goals) ? form.goals : undefined,
    scheduleDays: !sameList(form.scheduleDays, profile.scheduleDays)
      ? form.scheduleDays
      : undefined,
    scheduleTime:
      form.scheduleTime !== profile.scheduleTime
        ? form.scheduleTime
        : undefined,
    avatar: form.avatar !== profile.avatar ? form.avatar : undefined,
    dailyMinutes:
      form.dailyMinutes !== profile.dailyMinutes
        ? form.dailyMinutes
        : undefined,
  };

  const changed = Object.values(changes).some((value) => value !== undefined);

  /* ---------- آمار واقعی همین حساب ---------- */
  const lessons = Object.values(progress.scenarios).filter(
    (item) => item.completedAt,
  ).length;
  const words = Object.keys(progress.words).length;
  const practiceDays = progress.days.length;
  const streak = currentStreak(progress);
  const best = longestStreak(progress.days);
  const week = lastSevenDays(progress.days);
  const practicedToday = progress.days.includes(todayKey());

  const goalsSummary = form.goals.map((goal) => goalLabel[goal]).join("، ");
  const daysSummary =
    form.scheduleDays.length > 0
      ? form.scheduleDays.map((day) => WEEKDAYS[day]).join("، ")
      : "";
  const scheduleSummary =
    daysSummary || form.scheduleTime
      ? [daysSummary, form.scheduleTime && `ساعت ${form.scheduleTime}`]
          .filter(Boolean)
          .join(" · ")
      : "";

  /* هر ردیف کارت خودش را باز می‌کند؛ کلیک دوباره همان ردیف می‌بنددش.
     دو کارتی که پیش‌نویس دارند، لحظهٔ باز شدن از مقدار فعلی پر می‌شوند. */
  const togglePicker = (key: RowKey) => {
    if (picker === key) {
      setPicker(null);
      return;
    }
    if (key === "goals") setPendingGoals(form.goals);
    if (key === "schedule") {
      setPendingDays(form.scheduleDays);
      setPendingTime(form.scheduleTime);
    }
    setPicker(key);
  };

  const closePicker = () => setPicker(null);

  const applyGoals = () => {
    if (pendingGoals.length === 0) return;
    edit({ goals: pendingGoals });
    setPicker(null);
  };

  const applySchedule = () => {
    edit({
      scheduleDays: [...pendingDays].sort((a, b) => a - b),
      scheduleTime: pendingTime,
    });
    setPicker(null);
  };

  const save = async () => {
    if (!changed || busy) return;

    if (changes.name !== undefined && changes.name.length < 2) {
      setError("نام نمایشی باید حداقل ۲ حرف باشد.");
      return;
    }

    const patch = {
      ...Object.fromEntries(
        Object.entries(changes).filter(([, value]) => value !== undefined),
      ),
      ...(changes.goals ? { goal: changes.goals[0] } : {}),
    };

    setBusy(true);
    setError(null);
    try {
      await saveProfile(patch);
      setDraft(null);
      setSaved(true);
    } catch (caught) {
      setError(messageFor(caught));
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    setDraft(null);
    setSaved(false);
    setError(null);
  };

  const handleSignOut = async () => {
    setBusy(true);
    setError(null);
    try {
      await signOut();
      router.replace("/App/sign-in");
    } catch (caught) {
      setError(messageFor(caught));
      setBusy(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1 className={styles.title}>پروفایل</h1>
        <p className={styles.headMeta}>
          عضو از {new Date(profile.createdAt).toLocaleDateString("fa-IR")}
        </p>
      </header>

      {error ? <AuthBanner variant="error">{error}</AuthBanner> : null}

      <div className={styles.cols}>
        <div className={styles.colMain}>
        {/* ---------- هویت ---------- */}
        <section
          ref={heroRef}
          className={`${styles.hero} ${
            picker === "details" ? styles.heroOpen : ""
          }`}
        >
          <div className={styles.avatarWrap}>
            <Avatar
              id={form.avatar}
              name={form.name || profile.name}
              size={88}
            />
            {practicedToday ? (
              <span className={styles.avatarDot} title="امروز تمرین کرده‌ای" />
            ) : null}
          </div>

          <div className={styles.heroBody}>
            <p className={styles.heroName}>{form.name || profile.name}</p>
            <p className={form.bio ? styles.heroBio : styles.heroBioEmpty}>
              {form.bio || "یک خط دربارهٔ خودت بنویس تا پروفایلت شخصی شود."}
            </p>
            <div className={styles.heroChips}>
              <span className={styles.chipGold}>
                {form.level} · {levelLabel[form.level]}
              </span>
              <span className={styles.chip}>{goalsSummary}</span>
            </div>
          </div>

          <button
            type="button"
            ref={editRef}
            className={`${styles.heroEdit} ${
              picker === "details" ? styles.heroEditOpen : ""
            }`}
            onClick={() =>
              setPicker(picker === "details" ? null : "details")
            }
            aria-label={
              picker === "details"
                ? "بستن ویرایش پروفایل"
                : "ویرایش نام، معرفی و آواتار"
            }
            aria-expanded={picker === "details"}
            aria-controls="profile-details"
          >
            <Icon name={picker === "details" ? "close" : "pencil"} size={15} />
          </button>
        </section>

        {/* ---------- برنامهٔ شخصی ---------- */}
        <section className={styles.plan} aria-labelledby="plan">
          <header className={styles.planHead}>
            <h2 id="plan" className={styles.planTitle}>
              برنامهٔ شخصی
            </h2>
            <p className={styles.planNote}>
              با عوض شدن هر کدام از این چهار مورد، برنامهٔ تمرینت باید از نو چیده
              شود.
            </p>
          </header>

          <div className={styles.rows}>
            <SettingRow
              icon="level"
              tint="blue"
              label="سطح یادگیری"
              value={`${form.level} · ${levelLabel[form.level]}`}
              open={picker === "level"}
              controls="profile-level"
              anchorRef={(node) => {
                if (node) rowRefs.current.level = node;
              }}
              onClick={() => togglePicker("level")}
            />
            <SettingRow
              icon="target"
              tint="gold"
              label="هدف‌های یادگیری"
              value={goalsSummary}
              open={picker === "goals"}
              controls="profile-goals"
              anchorRef={(node) => {
                if (node) rowRefs.current.goals = node;
              }}
              onClick={() => togglePicker("goals")}
            />
            <SettingRow
              icon="calendar"
              tint="mint"
              label="برنامهٔ تمرین"
              value={scheduleSummary || "روز و ساعتی انتخاب نشده"}
              open={picker === "schedule"}
              controls="profile-schedule"
              anchorRef={(node) => {
                if (node) rowRefs.current.schedule = node;
              }}
              onClick={() => togglePicker("schedule")}
            />
            <SettingRow
              icon="clock"
              tint="violet"
              label="هدف روزانه"
              value={`${form.dailyMinutes} دقیقه تمرین در روز`}
              open={picker === "daily"}
              controls="profile-daily"
              anchorRef={(node) => {
                if (node) rowRefs.current.daily = node;
              }}
              onClick={() => togglePicker("daily")}
            />
          </div>

          <div className={styles.planActions}>
            <Link href="/App/subscription" className={styles.redesign}>
              <Icon name="spark" size={16} />
              بازطراحی برنامه
            </Link>
            <button
              type="button"
              className={styles.discardBtn}
              onClick={discard}
              disabled={!changed || busy}
            >
              لغو تغییرات
            </button>
          </div>
        </section>

        {/* ---------- سنجش سطح ---------- */}
        <section className={styles.rows} aria-label="سنجش سطح">
          <SettingRow
            icon="exam"
            label="آزمون تعیین سطح"
            value="سطحت را با یک آزمون کوتاه بسنج"
            soon
          />
        </section>
        </div>

        <div className={styles.colSide}>
        {/* ---------- آمار ---------- */}
        <section className={styles.stats} aria-label="آمار من">
          <StatTile
            tint="gold"
            icon="flame"
            label="روز پیوسته"
            value={streak}
          />
          <StatTile
            tint="blue"
            icon="check"
            label="درس تمام‌شده"
            value={lessons}
          />
          <StatTile
            tint="violet"
            icon="book"
            label="واژه در دفتر"
            value={words}
          />
          <StatTile
            tint="mint"
            icon="calendar"
            label="روز تمرین"
            value={practiceDays}
          />
        </section>

        {/* ---------- زنجیره ---------- */}
        <section className={styles.streakCard} aria-labelledby="streak">
          <h2 id="streak" className={styles.srOnly}>
            زنجیرهٔ روزهای پیوسته
          </h2>

          <div className={styles.streakRows}>
            <div className={styles.streakRow}>
              <span className={`${styles.streakIcon} ${styles.gold}`}>
                <Icon name="flame" size={16} />
              </span>
              <span className={styles.streakLabel}>روزهای پیایی</span>
              <span className={styles.streakValue}>{streak}</span>
            </div>
            <div className={styles.streakRow}>
              <span className={`${styles.streakIcon} ${styles.peach}`}>
                <Icon name="trophy" size={16} />
              </span>
              <span className={styles.streakLabel}>بهترین رکورد</span>
              <span className={styles.streakValue}>{best}</span>
            </div>
          </div>

          <ol className={styles.week}>
            {week.map((cell) => (
              <li key={cell.key} className={styles.dayItem}>
                <span
                  className={`${styles.dayDot} ${
                    cell.practiced ? styles.dayOn : ""
                  } ${cell.isToday ? styles.dayToday : ""}`}
                  aria-label={
                    cell.practiced ? `${cell.label}: تمرین شده` : cell.label
                  }
                >
                  {cell.practiced ? <Icon name="check" size={12} /> : null}
                </span>
                <span
                  className={`${styles.dayLabel} ${
                    cell.isToday ? styles.dayLabelToday : ""
                  }`}
                  title={cell.label}
                  aria-hidden="true"
                >
                  {cell.label.slice(0, 1)}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- روش لئو ---------- */}
        <section className={styles.promo}>
          <div className={styles.promoTop}>
            <Avatar id="leo" name="لئو" size={56} />
            <div className={styles.promoHead}>
              <p className={styles.promoKicker}>روش لئو</p>
              <p className={styles.promoTitle}>سه قدم تا حرف زدن</p>
            </div>
          </div>

          <p className={styles.promoText}>
            یادگیری از موقعیت شروع می‌شود، نه از فهرست لغت. هر درس همین سه قدم را
            طی می‌کند.
          </p>

          <div className={styles.srcRow}>
            <span className={styles.srcItem}>
              <b>S</b> موقعیت
            </span>
            <span className={styles.srcItem}>
              <b>R</b> واقعی
            </span>
            <span className={styles.srcItem}>
              <b>C</b> زمینه
            </span>
          </div>

          <Link href="/App" className={styles.promoBtn}>
            تمرین امروز
          </Link>
        </section>
        </div>
      </div>

      {/* ---------- حساب ---------- */}
      <section className={styles.account} aria-labelledby="account">
        <h2 id="account" className={styles.sectionTitle}>
          حساب
        </h2>

        <div className={styles.accountRow}>
          <span className={styles.accountLabel}>شمارهٔ موبایل</span>
          <span className={styles.accountValue} dir="ltr">
            {displayPhone(user.phone)}
          </span>
        </div>

        <div className={styles.accountRow}>
          <span className={styles.accountLabel}>درس‌های تمام‌شده</span>
          <span className={styles.accountValue}>{lessons}</span>
        </div>

        <div className={styles.accountRow}>
          <span className={styles.accountLabel}>پیشرفت ذخیره‌شده</span>
          <span className={styles.accountValue}>{practiceDays} روز</span>
        </div>

        <button
          type="button"
          className={styles.signOut}
          onClick={() => void handleSignOut()}
          disabled={busy}
        >
          <Icon name="logout" size={16} />
          خروج از حساب
        </button>
      </section>

      {/* ---------- خطر ---------- */}
      <section className={`${styles.account} ${styles.danger}`}>
        <h2 className={styles.sectionTitle}>پاک کردن پیشرفت</h2>
        <p className={styles.dangerText}>
          همهٔ درس‌ها، واژه‌ها و زنجیرهٔ روزهای پیوستهٔ این حساب پاک می‌شود، ولی
          حساب و شمارهٔ موبایل سر جایشان می‌مانند. این کار برگشت‌پذیر نیست.
        </p>

        {confirming ? (
          <div className={styles.confirmRow}>
            <button
              type="button"
              className={styles.dangerButton}
              onClick={() => {
                resetAll();
                setConfirming(false);
              }}
            >
              بله، پاک کن
            </button>
            <button
              type="button"
              className={ui.ghost}
              onClick={() => setConfirming(false)}
            >
              انصراف
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={styles.dangerGhost}
            onClick={() => setConfirming(true)}
          >
            <Icon name="trash" size={15} />
            پاک کردن پیشرفت
          </button>
        )}
      </section>

      {/* ---------- نوار ذخیره ---------- */}
      {changed ? (
        <div className={styles.saveBar} role="status">
          <span className={styles.saveText}>تغییرهای ذخیره‌نشده داری.</span>
          <div className={styles.saveActions}>
            <button
              type="button"
              className={styles.saveButton}
              onClick={() => void save()}
              disabled={busy}
            >
              {busy ? "در حال ذخیره…" : "ذخیره"}
            </button>
            <button
              type="button"
              className={ui.ghost}
              onClick={discard}
              disabled={busy}
            >
              بازگردانی
            </button>
          </div>
        </div>
      ) : saved ? (
        <p className={styles.savedNote}>تغییرات ذخیره شد ✓</p>
      ) : null}

      {/* ---------- کارت‌های شناور ---------- */}
      {picker === "level" && spot ? (
        <Popover
          id="profile-level"
          spot={spot}
          cardRef={cardRef}
          title="سطح یادگیری"
          onClose={closePicker}
          actions={
            <button
              type="button"
              className={styles.saveButton}
              onClick={closePicker}
            >
              تمام
            </button>
          }
        >
          <p className={styles.modalHint}>
            سطح تقریبی خودت را انتخاب کن؛ لئو جمله‌ها را به همین اندازه ساده یا
            سخت می‌چیند.
          </p>
          <div className={styles.pills}>
            {LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                className={`${styles.pill} ${
                  form.level === level ? styles.active : ""
                }`}
                onClick={() => edit({ level })}
                disabled={busy}
                aria-pressed={form.level === level}
              >
                {level} · {levelLabel[level]}
              </button>
            ))}
          </div>
        </Popover>
      ) : null}

      {picker === "daily" && spot ? (
        <Popover
          id="profile-daily"
          spot={spot}
          cardRef={cardRef}
          title="هدف روزانه"
          onClose={closePicker}
          actions={
            <button
              type="button"
              className={styles.saveButton}
              onClick={closePicker}
            >
              تمام
            </button>
          }
        >
          <p className={styles.modalHint}>
            روزی چند دقیقه تمرین برایت واقعی است؟ کمتر انتخاب کن، ولی هر روز.
          </p>
          <div className={styles.pills}>
            {DAILY_MINUTES.map((minutes) => (
              <button
                key={minutes}
                type="button"
                className={`${styles.pill} ${
                  form.dailyMinutes === minutes ? styles.active : ""
                }`}
                onClick={() => edit({ dailyMinutes: minutes })}
                disabled={busy}
                aria-pressed={form.dailyMinutes === minutes}
              >
                {minutes} دقیقه
              </button>
            ))}
          </div>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>مقدار دقیقهٔ تمرین</span>
            <input
              className={styles.input}
              type="number"
              inputMode="numeric"
              min={1}
              max={180}
              step={5}
              dir="ltr"
              value={form.dailyMinutes}
              disabled={busy}
              onChange={(event) => {
                const next = Number.parseInt(event.target.value, 10);
                if (Number.isFinite(next) && next > 0) {
                  edit({ dailyMinutes: Math.min(180, next) });
                }
              }}
            />
          </label>
        </Popover>
      ) : null}

      {picker === "goals" && spot ? (
        <Popover
          id="profile-goals"
          spot={spot}
          cardRef={cardRef}
          title="هدف‌های یادگیری"
          onClose={closePicker}
          actions={
            <>
              <button
                type="button"
                className={styles.saveButton}
                onClick={applyGoals}
                disabled={pendingGoals.length === 0}
              >
                تأیید
              </button>
              <button
                type="button"
                className={ui.ghost}
                onClick={closePicker}
              >
                انصراف
              </button>
            </>
          }
        >
          <p className={styles.modalHint}>
            حداکثر {MAX_GOALS} هدف انتخاب کن — {pendingGoals.length} از{" "}
            {MAX_GOALS}
          </p>
          <div className={styles.pills}>
            {GOALS.map((goal) => {
              const on = pendingGoals.includes(goal);
              const full = pendingGoals.length >= MAX_GOALS && !on;
              return (
                <button
                  key={goal}
                  type="button"
                  className={`${styles.pill} ${on ? styles.active : ""}`}
                  disabled={full}
                  aria-pressed={on}
                  onClick={() =>
                    setPendingGoals((current) =>
                      current.includes(goal)
                        ? current.filter((item) => item !== goal)
                        : [...current, goal],
                    )
                  }
                >
                  {goalLabel[goal]}
                </button>
              );
            })}
          </div>
        </Popover>
      ) : null}

      {picker === "schedule" && spot ? (
        <Popover
          id="profile-schedule"
          spot={spot}
          cardRef={cardRef}
          title="روز و ساعت تمرین"
          onClose={closePicker}
          actions={
            <>
              <button
                type="button"
                className={styles.saveButton}
                onClick={applySchedule}
              >
                تأیید
              </button>
              <button
                type="button"
                className={ui.ghost}
                onClick={closePicker}
              >
                انصراف
              </button>
            </>
          }
        >
          <p className={styles.modalHint}>روزهای هفته</p>
          <div className={styles.pills}>
            {WEEKDAYS.map((label, index) => {
              const on = pendingDays.includes(index);
              return (
                <button
                  key={label}
                  type="button"
                  className={`${styles.pill} ${on ? styles.active : ""}`}
                  aria-pressed={on}
                  onClick={() =>
                    setPendingDays((current) =>
                      current.includes(index)
                        ? current.filter((day) => day !== index)
                        : [...current, index],
                    )
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className={styles.modalHint}>ساعت</p>
          <div className={styles.pills}>
            <button
              type="button"
              className={`${styles.pill} ${
                pendingTime === "" ? styles.active : ""
              }`}
              aria-pressed={pendingTime === ""}
              onClick={() => setPendingTime("")}
            >
              بدون ساعت
            </button>
            {TIMES.map((time) => (
              <button
                key={time}
                type="button"
                className={`${styles.pill} ${
                  pendingTime === time ? styles.active : ""
                }`}
                aria-pressed={pendingTime === time}
                onClick={() => setPendingTime(time)}
                dir="ltr"
              >
                {time}
              </button>
            ))}
          </div>
        </Popover>
      ) : null}

      {picker === "details" && spot ? (
        <Popover
          id="profile-details"
          spot={spot}
          cardRef={cardRef}
          title="ویرایش پروفایل"
          note="لئو با همین اسم و همین چهره صدایت می‌زند."
          onClose={closePicker}
          actions={
            <button
              type="button"
              className={styles.saveButton}
              onClick={closePicker}
            >
              تمام
            </button>
          }
        >
          <label className={styles.field}>
            <span className={styles.fieldLabel}>نام نمایشی</span>
            <input
              className={styles.input}
              value={form.name}
              maxLength={24}
              disabled={busy}
              onChange={(event) => edit({ name: event.target.value })}
            />
          </label>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>
              دربارهٔ من
              <span className={styles.counter}>
                {form.bio.length}/{BIO_MAX}
              </span>
            </span>
            <textarea
              className={styles.textarea}
              value={form.bio}
              maxLength={BIO_MAX}
              rows={2}
              disabled={busy}
              placeholder="مثلاً: دارم برای سفر به استانبول انگلیسی تمرین می‌کنم."
              onChange={(event) => edit({ bio: event.target.value })}
            />
          </label>

          <div className={styles.field}>
            <span className={styles.fieldLabel}>آواتار</span>
            <div className={styles.avatarGrid}>
              {AVATARS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.avatarPick} ${
                    form.avatar === item.id ? styles.avatarPicked : ""
                  }`}
                  style={{ animationDelay: `${140 + index * 26}ms` }}
                  onClick={() => edit({ avatar: item.id })}
                  aria-pressed={form.avatar === item.id}
                  aria-label={`آواتار ${item.label}`}
                >
                  <Avatar id={item.id} name={item.label} size={48} />
                </button>
              ))}
            </div>
          </div>
        </Popover>
      ) : null}
    </div>
  );
}

/* ---------- قطعه‌های کوچک صفحه ---------- */

/* کارت شناور؛ از همان دکمه‌ای که بازش کرده آویزان می‌شود و با همان
   نقطه، باز و بسته می‌شود — نه از وسط صفحه. */
function Popover({
  id,
  spot,
  title,
  note,
  onClose,
  actions,
  cardRef,
  children,
}: {
  id: string;
  spot: Spot;
  title: string;
  note?: string;
  onClose: () => void;
  actions?: ReactNode;
  cardRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  return createPortal(
    <div
      className={styles.popLayer}
      style={
        {
          "--lens-x": `${spot.lensX}px`,
          "--lens-y": `${spot.lensY}px`,
        } as CSSProperties
      }
    >
      {/* پردهٔ ملایم: صفحه را سیاه نمی‌کند؛ فقط نور اطراف دکمه را کم
          می‌کند تا کارت همان‌جا، کنار خودِ دکمه، باز شود. */}
      <div
        className={styles.popScrim}
        aria-hidden="true"
        onMouseDown={onClose}
      />

      <div
        className={`${styles.popAnchor} ${spot.above ? styles.popAbove : ""}`}
        style={
          {
            "--pop-top": spot.top === null ? "auto" : `${spot.top}px`,
            "--pop-bottom": spot.bottom === null ? "auto" : `${spot.bottom}px`,
            "--pop-right": `${spot.right}px`,
            "--pop-width": `${spot.width}px`,
            "--pop-max": `${spot.maxHeight}px`,
          } as CSSProperties
        }
      >
        <span className={styles.popTail} aria-hidden="true" />

        <div
          ref={cardRef}
          id={id}
          className={styles.popCard}
          role="dialog"
          aria-label={title}
          tabIndex={-1}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className={styles.popHead}>
            <div className={styles.popIntro}>
              <p className={styles.popKicker}>{title}</p>
              {note ? <p className={styles.popNote}>{note}</p> : null}
            </div>
            <button
              type="button"
              className={styles.modalClose}
              onClick={onClose}
              aria-label="بستن"
            >
              <Icon name="close" size={15} />
            </button>
          </div>

          {children}

          {actions ? <div className={styles.popFoot}>{actions}</div> : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function SettingRow({
  icon,
  tint,
  label,
  value,
  onClick,
  soon,
  open = false,
  controls,
  anchorRef,
}: {
  icon: string;
  tint?: "gold" | "blue" | "violet" | "mint";
  label: string;
  value: string;
  onClick?: () => void;
  soon?: boolean;
  open?: boolean;
  controls?: string;
  anchorRef?: (node: HTMLButtonElement | null) => void;
}) {
  const content = (
    <>
      <span className={`${styles.rowIcon} ${tint ? styles[tint] : ""}`}>
        <Icon name={icon} size={17} />
      </span>
      <span className={styles.rowBody}>
        <span className={styles.rowLabel}>{label}</span>
        <span className={styles.rowValue}>{value}</span>
      </span>
      {soon ? (
        <span className={styles.soonChip}>به‌زودی</span>
      ) : (
        <span className={styles.rowChevron}>
          {/* کارت که باز است، فلش جای خود را به ضربدر می‌دهد — همان زبان مدادِ آواتار. */}
          <Icon name={open ? "close" : "chevron"} size={16} />
        </span>
      )}
    </>
  );

  if (soon) {
    return <div className={styles.rowMuted}>{content}</div>;
  }

  return (
    <button
      type="button"
      ref={anchorRef}
      className={`${styles.row} ${open ? styles.rowOpen : ""}`}
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
    >
      {content}
    </button>
  );
}

function StatTile({
  tint,
  icon,
  label,
  value,
}: {
  tint: "gold" | "blue" | "violet" | "mint";
  icon: string;
  label: string;
  value: number;
}) {
  return (
    <div className={`${styles.tile} ${styles[tint]}`}>
      <span className={styles.tileTop}>
        <span className={styles.tileIcon}>
          <Icon name={icon} size={15} />
        </span>
        <span className={styles.tileLabel}>{label}</span>
      </span>
      <span className={styles.tileValue}>{value}</span>
      <span className={styles.tileBar} />
    </div>
  );
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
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

  if (name === "level") {
    return (
      <svg {...common}>
        <path d="M5 19v-4" />
        <path d="M10 19v-8" />
        <path d="M15 19V7" />
        <path d="M20 19V4" />
      </svg>
    );
  }
  if (name === "target") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3.4" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="4" y="5.5" width="16" height="15" rx="3" />
        <path d="M8 3.5v4M16 3.5v4M4 10h16" />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 1.8" />
      </svg>
    );
  }
  if (name === "exam") {
    return (
      <svg {...common}>
        <path d="M6 3.5h9l4 4v13H6z" />
        <path d="m9 12.5 2 2 4-4" />
      </svg>
    );
  }
  if (name === "flame") {
    return (
      <svg {...common}>
        <path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-1.6.7-2.9 1.5-3.9C9 9.8 10 11 10 12c0-3 2-5.5 2-9z" />
      </svg>
    );
  }
  if (name === "trophy") {
    return (
      <svg {...common}>
        <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
        <path d="M8 5.5H5.5V7a3 3 0 0 0 3 3M16 5.5h2.5V7a3 3 0 0 1-3 3" />
        <path d="M12 13v4M9 20h6" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...common} strokeWidth={2.6}>
        <path d="m5 12.5 4.5 4.5L19 6.5" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
      </svg>
    );
  }
  if (name === "pencil") {
    return (
      <svg {...common}>
        <path d="M4 20h4L20 8l-4-4L4 16z" />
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
  if (name === "logout") {
    return (
      <svg {...common}>
        <path d="M14 4.5H6.5A2.5 2.5 0 0 0 4 7v10a2.5 2.5 0 0 0 2.5 2.5H14" />
        <path d="M17 8.5 20.5 12 17 15.5M10 12h10" />
      </svg>
    );
  }
  if (name === "trash") {
    return (
      <svg {...common}>
        <path d="M4.5 6.5h15M9 6.5V4.5h6v2M6.5 6.5 7.5 20h9l1-13.5" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z" />
        <path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
