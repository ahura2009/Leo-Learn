/* ساختار مسیر یادگیری لئو لرن: فصل‌ها، محدودهٔ امتیاز هر فصل، و نقشهٔ
   قسمت‌های اول فصل ۱. محتوای آموزشی این‌جا نیست؛ فقط نام و نوع هر قسمت. */

export type Season = {
  id: number;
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
  { id: 1, episodes: 100, minScore: 0, maxScore: 20, level: "A0–A1" },
  { id: 2, episodes: 100, minScore: 21, maxScore: 50, level: "A2" },
  { id: 3, episodes: 100, minScore: 51, maxScore: 100, level: "B1" },
  { id: 4, episodes: 120, minScore: 101, maxScore: 180, level: "B2" },
  { id: 5, episodes: 200, minScore: 181, maxScore: 300, level: "C1" },
  { id: 6, episodes: 200, minScore: 300, maxScore: 500, level: "C2" },
];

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

/* رنگ هر قسمت از توکن‌های برند می‌آید (کلاس‌های tone* در home.module.css):
   پنج رنگ اصلی و پنج رنگ تیره‌ترشان تا هر ده قسمت رنگ خودش را داشته باشد. */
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
  /** جابه‌جایی افقی دایره روی مسیر، به پیکسل؛ صفر یعنی وسط */
  dx: number;
};

/* نقشهٔ ده قسمت اول فصل ۱ (بی‌محتوای آموزشی). */
export const SEASON_ONE_EPISODES: Episode[] = [
  { number: 1, title: "سلام و آشنایی", kind: "listening", tone: "green", dx: 0 },
  { number: 2, title: "کلمه‌های اطراف من", kind: "vocabulary", tone: "sky", dx: 44 },
  { number: 3, title: "من و تو", kind: "grammar", tone: "sunny", dx: 72 },
  { number: 4, title: "اهل کجایی؟", kind: "conversation", tone: "coral", dx: 44 },
  { number: 5, title: "مرور: سلام و آشنایی", kind: "review", tone: "orange", dx: 0 },
  { number: 6, title: "عددها و سن", kind: "listening", tone: "greenDeep", dx: -44 },
  { number: 7, title: "این چیه؟", kind: "vocabulary", tone: "skyDeep", dx: -72 },
  { number: 8, title: "مال من، مال تو", kind: "grammar", tone: "coralDeep", dx: -44 },
  { number: 9, title: "در کافه: سفارش", kind: "conversation", tone: "sunnyDeep", dx: 0 },
  { number: 10, title: "آزمون میان‌دوره", kind: "test", tone: "orangeDeep", dx: 44 },
];

/** تبدیل عدد به رقم فارسی */
export function fa(n: number | string): string {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
