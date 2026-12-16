/* ساختار مسیر یادگیری لئو لرن: فصل‌ها، محدودهٔ امتیاز هر فصل، و نقشهٔ
   قسمت‌های اول فصل ۱. محتوای آموزشی این‌جا نیست؛ فقط نام و نوع هر قسمت. */

export type Season = {
  id: number;
  /** عنوان فصل روی مسیر */
  name: string;
  /** تعداد قسمت‌های فصل */
  episodes: number;
  /** کمترین امتیاز انگلیسی که این فصل را شروع می‌کند */
  minScore: number;
  /** بیشترین امتیاز انگلیسی این فصل */
  maxScore: number;
  /** سطح CEFR معادل — فقط در بخش «دربارهٔ امتیاز» نمایش داده می‌شود */
  level: string;
};

/* شش فصل مسیر. امتیاز ۳۰۰ مرز مشترک فصل ۵ و ۶ است و به فصل ۶ می‌رسد. */
export const SEASONS: Season[] = [
  { id: 1, name: "شروع تازه", episodes: 100, minScore: 0, maxScore: 20, level: "A0–A1" },
  { id: 2, name: "روزمره", episodes: 100, minScore: 21, maxScore: 50, level: "A2" },
  { id: 3, name: "گفت‌وگو", episodes: 100, minScore: 51, maxScore: 100, level: "B1" },
  { id: 4, name: "روان", episodes: 120, minScore: 101, maxScore: 180, level: "B2" },
  { id: 5, name: "بی‌محدود", episodes: 200, minScore: 181, maxScore: 300, level: "C1" },
  { id: 6, name: "استاد", episodes: 200, minScore: 300, maxScore: 500, level: "C2" },
];

export function seasonById(id: number): Season {
  return SEASONS.find((season) => season.id === id) ?? SEASONS[0];
}

/** فصلی که امتیاز کاربر به آن می‌رسد. */
export function seasonForScore(score: number): Season {
  for (let i = SEASONS.length - 1; i >= 0; i--) {
    if (score >= SEASONS[i].minScore) return SEASONS[i];
  }
  return SEASONS[0];
}

export type LessonKind =
  | "listening"
  | "vocabulary"
  | "grammar"
  | "conversation"
  | "review"
  | "test";

/** برچسب فارسی نوع قسمت (برای خوانندهٔ صفحه) */
export const KIND_LABEL: Record<LessonKind, string> = {
  listening: "شنیداری",
  vocabulary: "واژگان",
  grammar: "گرامر",
  conversation: "مکالمه",
  review: "مرور",
  test: "آزمون",
};

/* رنگ هر قسمت از توکن‌های برند می‌آید (کلاس‌های tone* در home.module.css). */
export type EpisodeTone =
  | "green"
  | "sky"
  | "sunny"
  | "coral"
  | "orange"
  | "greenDeep"
  | "skyDeep"
  | "coralDeep"
  | "sunnyDeep"
  | "orangeDeep";

export type Episode = {
  /** شمارهٔ قسمت در فصل */
  number: number;
  title: string;
  kind: LessonKind;
  tone: EpisodeTone;
  /** جابه‌جایی افقی دایره روی مسیر، کسری از عرض صفحه؛ صفر یعنی وسط */
  offset: number;
  /** جایزهٔ XP با تمام کردن قسمت */
  xp: number;
  /** طول تقریبی قسمت به دقیقه */
  minutes: number;
  /** قسمت رویداد ویژه — بیرون از ترتیب قفل‌ها */
  special?: boolean;
};

/* نقشهٔ ده قسمت اول فصل ۱ (بی‌محتوای آموزشی). جای دایره‌ها یک موج
   متناوب چپ و راست می‌سازد؛ قسمت نهم رویداد ویژه است. */
export const SEASON_ONE_EPISODES: Episode[] = [
  { number: 1, title: "سلام و آشنایی", kind: "listening", tone: "green", offset: 0, xp: 15, minutes: 3 },
  { number: 2, title: "کلمه‌های اطراف من", kind: "vocabulary", tone: "sky", offset: 0.13, xp: 15, minutes: 4 },
  { number: 3, title: "من و تو", kind: "grammar", tone: "sunny", offset: 0.19, xp: 15, minutes: 4 },
  { number: 4, title: "اهل کجایی؟", kind: "conversation", tone: "coral", offset: 0.13, xp: 15, minutes: 3 },
  { number: 5, title: "مرور: سلام و آشنایی", kind: "review", tone: "orange", offset: 0, xp: 10, minutes: 3 },
  { number: 6, title: "عددها و سن", kind: "listening", tone: "greenDeep", offset: -0.13, xp: 15, minutes: 4 },
  { number: 7, title: "این چیه؟", kind: "vocabulary", tone: "skyDeep", offset: -0.19, xp: 15, minutes: 4 },
  { number: 8, title: "مال من، مال تو", kind: "grammar", tone: "coralDeep", offset: -0.13, xp: 15, minutes: 4 },
  { number: 9, title: "در کافه: سفارش", kind: "conversation", tone: "sunny", offset: 0, xp: 20, minutes: 5, special: true },
  { number: 10, title: "آزمون میان‌دوره", kind: "test", tone: "orangeDeep", offset: 0.13, xp: 25, minutes: 5 },
];

/** تبدیل عدد به رقم فارسی */
export function fa(n: number | string): string {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** رقم فارسی با جداکنندهٔ هزارگان: ۱۱۴۰ ← ۱٬۱۴۰ */
export function faGroup(n: number): string {
  return fa(String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "٬"));
}
