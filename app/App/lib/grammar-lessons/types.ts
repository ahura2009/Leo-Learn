/* شکل درس گرامر — یک درس پنج‌دقیقه‌ای: چند قاعده، مثال دوزبانه و یک
   آزمون کوتاه. محتوای هر موضوع در فایل جداگانهٔ همین پوشه است تا فهرست
   موضوع‌ها سبک بماند و فقط صفحهٔ همان موضوع درس را بار کند. */

export type GrammarExample = { en: string; fa: string };

export type GrammarRule = {
  /** عنوان قاعده، به زبان ساده */
  title: string;
  /** توضیح یک تا دو جمله‌ای */
  body: string;
  /** دو نمونهٔ دوزبانه */
  examples: GrammarExample[];
};

export type GrammarQuestion = {
  /** صورت پرسش؛ جای خالی با ___ نشان داده می‌شود */
  promptFa: string;
  /** سه گزینهٔ انگلیسی */
  options: string[];
  /** شمارهٔ گزینهٔ درست */
  answer: number;
  /** توضیح کوتاه بعد از پاسخ */
  noteFa?: string;
};

export type GrammarLesson = {
  /** زمان تقریبی درس، به دقیقه */
  minutes: number;
  /** دو جمله دربارهٔ اینکه این موضوع چه کاری برای زبان‌آموز می‌کند */
  intro: string;
  rules: GrammarRule[];
  check: GrammarQuestion[];
};
