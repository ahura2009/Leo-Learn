import type { Level } from "./types";

/* فهرست موضوع‌های گرامر — شناسنامهٔ هر موضوع.
   فهرست فقط نام و سطح را نشان می‌دهد؛ توضیح، نمونه و تعداد کارت در داده
   می‌ماند و در رابط کاربری نمایش داده نمی‌شود. */

export type GrammarGroup = "tenses" | "structure";

export type GrammarTopic = {
  slug: string;
  /** نام انگلیسی قاعده — همان چیزی که کاربر در منابع می‌بیند */
  name: string;
  /** نام فارسی */
  fa: string;
  level: Level;
  group: GrammarGroup;
  /** توضیح یک‌خطی: قاعده به زبان ساده */
  summary: string;
  /** نمونهٔ کاربرد — پیش‌نمایش درس */
  preview: { en: string; fa: string };
  /** تعداد کارت‌های مرور که این موضوع خواهد داشت */
  cards: number;
  /** آیا محتوای درس نوشته شده است */
  ready: boolean;
};

export const groupLabel: Record<GrammarGroup, string> = {
  tenses: "زمان‌ها",
  structure: "ساختار جمله",
};

export const grammarGroups: GrammarGroup[] = ["tenses", "structure"];

export const grammarTopics: GrammarTopic[] = [
  {
    slug: "past-simple",
    name: "Past Simple",
    fa: "گذشتهٔ ساده",
    level: "A1",
    group: "tenses",
    summary: "کاری که در گذشته تمام شد، با زمانی که مشخص است.",
    preview: {
      en: "I walked to school yesterday.",
      fa: "دیروز پیاده به مدرسه رفتم.",
    },
    cards: 14,
    ready: false,
  },
  {
    slug: "present-simple",
    name: "Present Simple",
    fa: "حال ساده",
    level: "A1",
    group: "tenses",
    summary: "عادت‌ها و حقایق همیشگی؛ کاری که هر روز یا هر هفته تکرار می‌شود.",
    preview: {
      en: "She drinks tea every morning.",
      fa: "او هر صبح چای می‌نوشد.",
    },
    cards: 13,
    ready: false,
  },
  {
    slug: "present-continuous",
    name: "Present Continuous",
    fa: "حال استمراری",
    level: "A1",
    group: "tenses",
    summary: "کاری که همین حالا در جریان است، یا قرار است به‌زودی بیاید.",
    preview: {
      en: "She is reading a book right now.",
      fa: "او همین حالا دارد کتاب می‌خواند.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "past-continuous",
    name: "Past Continuous",
    fa: "گذشتهٔ استمراری",
    level: "A2",
    group: "tenses",
    summary: "کاری که در لحظه‌ای در گذشته جریان داشت و اغلب اتفاقی کوتاه آن را قطع کرد.",
    preview: {
      en: "I was cooking when the phone rang.",
      fa: "داشتم غذا می‌پختم که تلفن زنگ زد.",
    },
    cards: 11,
    ready: false,
  },
  {
    slug: "present-perfect",
    name: "Present Perfect",
    fa: "حال کامل",
    level: "A2",
    group: "tenses",
    summary: "اتفاقی در گذشته که نتیجه‌اش به حالا می‌رسد؛ زمانش مهم نیست.",
    preview: {
      en: "I have lost my keys.",
      fa: "کلیدهایم را گم کرده‌ام.",
    },
    cards: 16,
    ready: false,
  },
  {
    slug: "future-will-going-to",
    name: "Future: will / going to",
    fa: "آینده: will و going to",
    level: "A2",
    group: "tenses",
    summary: "تصمیم لحظه‌ای با will؛ قصد و برنامهٔ از پیش‌ریخته با going to.",
    preview: {
      en: "Look at those clouds — it is going to rain.",
      fa: "به آن ابرها نگاه کن — باران می‌آید.",
    },
    cards: 14,
    ready: false,
  },
  {
    slug: "past-perfect",
    name: "Past Perfect",
    fa: "گذشتهٔ کامل",
    level: "B1",
    group: "tenses",
    summary: "کاری که پیش از یک اتفاق گذشتهٔ دیگر تمام شده بود.",
    preview: {
      en: "The train had left before we arrived.",
      fa: "قطار قبل از رسیدن ما رفته بود.",
    },
    cards: 10,
    ready: false,
  },
  {
    slug: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    fa: "حال کامل استمراری",
    level: "B1",
    group: "tenses",
    summary: "کاری که از گذشته شروع شده و تا همین حالا ادامه داشته است.",
    preview: {
      en: "I have been learning English for three years.",
      fa: "سه سال است که انگلیسی یاد می‌گیرم.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "conditionals",
    name: "Conditionals",
    fa: "جملات شرطی",
    level: "B1",
    group: "structure",
    summary: "اگر… آن‌وقت… — از شرط واقعی تا فرضیِ محال.",
    preview: {
      en: "If it rains, we will stay home.",
      fa: "اگر باران بیاید، خانه می‌مانیم.",
    },
    cards: 18,
    ready: false,
  },
  {
    slug: "modals",
    name: "Modals",
    fa: "افعال وجهی",
    level: "A2",
    group: "structure",
    summary: "can، must، should — برای توانایی، اجبار و توصیه.",
    preview: {
      en: "You should see a doctor.",
      fa: "بهتر است پیش دکتر بروی.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "articles",
    name: "Articles",
    fa: "حرف تعریف a / an / the",
    level: "A1",
    group: "structure",
    summary: "کِی a می‌آید، کِی the، و کِی هیچ‌کدام لازم نیست.",
    preview: {
      en: "I saw a dog. The dog was brown.",
      fa: "یک سگ دیدم. آن سگ قهوه‌ای بود.",
    },
    cards: 15,
    ready: false,
  },
  {
    slug: "comparatives-superlatives",
    name: "Comparatives & Superlatives",
    fa: "صفت تفضیلی و عالی",
    level: "A2",
    group: "structure",
    summary: "bigger، the biggest — مقایسهٔ دو چیز و برجسته کردن یکی در میان همه.",
    preview: {
      en: "This route is shorter than the other one.",
      fa: "این مسیر از آن یکی کوتاه‌تر است.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "passive-voice",
    name: "Passive Voice",
    fa: "مجهول",
    level: "B1",
    group: "structure",
    summary: "وقتی انجام‌دهنده معلوم نیست یا مهم نیست، خودِ کار در مرکز جمله می‌آید.",
    preview: {
      en: "The report was written last night.",
      fa: "گزارش دیشب نوشته شد.",
    },
    cards: 16,
    ready: false,
  },
  {
    slug: "gerunds-infinitives",
    name: "Gerunds & Infinitives",
    fa: "اسم مصدر و مصدر با to",
    level: "B1",
    group: "structure",
    summary: "کِی فعل بعدی با ing- می‌آید و کِی با to؛ از enjoy doing تا want to do.",
    preview: {
      en: "I enjoy reading, but I want to sleep.",
      fa: "از خواندن لذت می‌برم، ولی می‌خواهم بخوابم.",
    },
    cards: 15,
    ready: false,
  },
  {
    slug: "relative-clauses",
    name: "Relative Clauses",
    fa: "جملات موصولی",
    level: "B2",
    group: "structure",
    summary: "who، which و that — وصل کردن دو جمله و توصیف اسم بدون تکرار.",
    preview: {
      en: "The woman who called you is my sister.",
      fa: "زنی که به تو زنگ زد خواهرم است.",
    },
    cards: 14,
    ready: false,
  },
  {
    slug: "reported-speech",
    name: "Reported Speech",
    fa: "نقل قول غیرمستقیم",
    level: "B2",
    group: "structure",
    summary: "بازگفتن حرف دیگران: زمان فعل و ضمیرها یک قدم عقب می‌روند.",
    preview: {
      en: "She said she had finished the project.",
      fa: "او گفت پروژه را تمام کرده است.",
    },
    cards: 13,
    ready: false,
  },
  {
    slug: "inversion-emphasis",
    name: "Inversion & Emphasis",
    fa: "وارونگی و تأکید",
    level: "C1",
    group: "structure",
    summary: "جابه‌جایی فعل و فاعل برای تأکید: Never have I seen…",
    preview: {
      en: "Never have I seen such a crowd.",
      fa: "هرگز چنین جمعیتی ندیده بودم.",
    },
    cards: 10,
    ready: false,
  },
  {
    slug: "future-continuous",
    name: "Future Continuous",
    fa: "آیندهٔ استمراری",
    level: "A2",
    group: "tenses",
    summary: "کاری که در لحظه‌ای مشخص در آینده در جریان خواهد بود.",
    preview: {
      en: "This time tomorrow I will be flying to Tehran.",
      fa: "فردا همین موقع در حال پرواز به تهران خواهم بود.",
    },
    cards: 11,
    ready: false,
  },
  {
    slug: "future-perfect",
    name: "Future Perfect",
    fa: "آیندهٔ کامل",
    level: "B1",
    group: "tenses",
    summary: "کاری که پیش از زمانی مشخص در آینده تمام شده است.",
    preview: {
      en: "By next month she will have finished the course.",
      fa: "تا ماه آینده او دوره را تمام کرده است.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    fa: "گذشتهٔ کامل استمراری",
    level: "B2",
    group: "tenses",
    summary: "کاری که پیش از اتفاقی در گذشته، مدتی ادامه داشته است.",
    preview: {
      en: "They had been waiting for an hour before the bus came.",
      fa: "آن‌ها یک ساعت منتظر مانده بودند تا اتوبوس رسید.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    fa: "آیندهٔ کامل استمراری",
    level: "C1",
    group: "tenses",
    summary: "مدتی که تا لحظه‌ای در آینده ادامه خواهد داشت.",
    preview: {
      en: "By June I will have been working here for two years.",
      fa: "تا خرداد دو سال از کارم در این‌جا گذشته است.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "prepositions-of-time",
    name: "Prepositions of Time",
    fa: "حروف اضافهٔ زمان",
    level: "A1",
    group: "structure",
    summary: "at، on و in — برای ساعت، روز و دوره‌های زمانی.",
    preview: {
      en: "The class starts at nine on Monday.",
      fa: "کلاس دوشنبه ساعت نُه شروع می‌شود.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "prepositions-of-place",
    name: "Prepositions of Place",
    fa: "حروف اضافهٔ مکان",
    level: "A1",
    group: "structure",
    summary: "in، on و at — برای گفتن این‌که چیزی کجاست.",
    preview: {
      en: "The keys are on the table.",
      fa: "کلیدها روی میز هستند.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "question-tags",
    name: "Question Tags",
    fa: "دنبالهٔ سؤال",
    level: "A2",
    group: "structure",
    summary: "یک عبارت کوتاه در پایان جمله برای تأیید گرفتن از مخاطب.",
    preview: {
      en: "You are coming, aren't you?",
      fa: "تو داری می‌آیی، نه؟",
    },
    cards: 11,
    ready: false,
  },
  {
    slug: "indirect-questions",
    name: "Indirect Questions",
    fa: "سؤال غیرمستقیم",
    level: "B1",
    group: "structure",
    summary: "آوردن سؤال در جمله‌ای مؤدبانه، بدون جابه‌جایی فاعل و فعل.",
    preview: {
      en: "Could you tell me where the station is?",
      fa: "می‌شود بگویید ایستگاه کجاست؟",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "wish-if-only",
    name: "Wish / If only",
    fa: "wish و if only",
    level: "B2",
    group: "structure",
    summary: "بیان آرزو برای وضعیتی بهتر یا پشیمانی از گذشته.",
    preview: {
      en: "I wish I had studied harder.",
      fa: "ای کاش بیشتر درس خوانده بودم.",
    },
    cards: 12,
    ready: false,
  },
  {
    slug: "clauses-of-contrast",
    name: "Clauses of Contrast",
    fa: "جملات تضاد",
    level: "C1",
    group: "structure",
    summary: "although، whereas و despite — وصل کردن دو بخشِ ناهم‌سو.",
    preview: {
      en: "Although it was raining, we walked home.",
      fa: "هرچند باران می‌بارید، پیاده به خانه رفتیم.",
    },
    cards: 12,
    ready: false,
  },
];

export function getGrammarTopic(slug: string): GrammarTopic | null {
  return grammarTopics.find((topic) => topic.slug === slug) ?? null;
}
