import type { GrammarLesson } from "./types";

/* حال کامل — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "حال کامل برای کاری است که در گذشته شروع شده و نتیجه‌اش همین حالا مهم است. با این درس یاد می‌گیری چه‌وقت have یا has با قسمت سوم فعل بیاید و چه‌وقت گذشتهٔ ساده کافی است.",
  rules: [
    {
      title: "ساختار: have یا has + قسمت سوم فعل",
      body:
        "با I، you، we و they از have و با he، she و it از has استفاده می‌شود. فعل به شکل سوم (past participle) می‌آید و زمان جمله را تغییر نمی‌دهد.",
      examples: [
        { en: "I have lost my keys.", fa: "کلیدهایم را گم کرده‌ام." },
        {
          en: "She has finished her homework.",
          fa: "او تکالیفش را تمام کرده است.",
        },
      ],
    },
    {
      title: "نتیجه در حالا مهم است، نه زمان اتفاق",
      body:
        "وقتی می‌گویی کاری را انجام داده‌ای، مخاطب می‌فهمد اثرش تا همین حالا هست. اگر بخواهی بگویی کِی اتفاق افتاد، گذشتهٔ ساده می‌آید.",
      examples: [
        { en: "I have eaten, thanks.", fa: "غذا خورده‌ام، ممنون." },
        { en: "I ate at eight.", fa: "ساعت هشت غذا خوردم." },
      ],
    },
    {
      title: "برای تجربه و مدت: ever، never، since، for",
      body:
        "ever و never تجربه را می‌پرسند و می‌گویند؛ since نقطهٔ شروع و for طول مدت را نشان می‌دهد.",
      examples: [
        {
          en: "Have you ever been to Istanbul?",
          fa: "تا حالا استانبول بوده‌ای؟",
        },
        {
          en: "I have lived here for three years.",
          fa: "سه سال است اینجا زندگی می‌کنم.",
        },
      ],
    },
  ],
  check: [
    {
      promptFa: "کلیدهایم را گم کرده‌ام و نمی‌توانم در را باز کنم. I ___ my keys.",
      options: ["lost", "have lost", "lose"],
      answer: 1,
      noteFa: "نتیجه همین حالاست، پس حال کامل.",
    },
    {
      promptFa: "دیروز ساعت هشت غذا خوردم. I ___ at eight yesterday.",
      options: ["have eaten", "ate", "eat"],
      answer: 1,
      noteFa: "زمان مشخص در گذشته، پس گذشتهٔ ساده.",
    },
    {
      promptFa: "او تکالیفش را تمام کرده است. She ___ her homework.",
      options: ["have finished", "has finished", "finished"],
      answer: 1,
      noteFa: "با she فعل کمکی has است.",
    },
    {
      promptFa: "سه سال است اینجا زندگی می‌کنم. I have lived here ___ three years.",
      options: ["since", "for", "from"],
      answer: 1,
      noteFa: "for برای طول مدت می‌آید.",
    },
    {
      promptFa: "تا حالا استانبول بوده‌ای؟ ___ you ever been to Istanbul?",
      options: ["Did", "Have", "Has"],
      answer: 1,
      noteFa: "با you فعل کمکی Have است.",
    },
  ],
};
