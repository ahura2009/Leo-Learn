import type { GrammarLesson } from "./types";

/* دنبالهٔ سؤال — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "دنبالهٔ سؤال یک عبارت کوتاه در آخر جمله است که تأیید مخاطب را می‌خواهد. این درس نشان می‌دهد فعل کمکی و ضمیر درست کدام است و چرا جملهٔ مثبت دنبالهٔ منفی می‌گیرد.",
  rules: [
    {
      title: "ساختار: تکرار فعل کمکی + ضمیر",
      body:
        "دنبالهٔ سؤال فعل کمکی جمله را تکرار می‌کند و بعدش ضمیر فاعل می‌آید. اگر جمله فعل کمکی ندارد، از do، does یا did کمک گرفته می‌شود و فعل اصلی به شکل ساده برمی‌گردد.",
      examples: [
        { en: "You like tea, don't you?", fa: "تو چای دوست داری، نه؟" },
        { en: "She has called, hasn't she?", fa: "او زنگ زده است، نه؟" },
      ],
    },
    {
      title: "قطبیت برعکس می‌شود",
      body:
        "جملهٔ مثبت دنبالهٔ منفی می‌گیرد و جملهٔ منفی دنبالهٔ مثبت. پس «او نمی‌آید» با does he تمام می‌شود، نه doesn't he.",
      examples: [
        { en: "He isn't ready, is he?", fa: "او آماده نیست، درست است؟" },
        { en: "You didn't call, did you?", fa: "زنگ نزدی، درست است؟" },
      ],
    },
    {
      title: "با I am دنبالهٔ aren't I می‌آید",
      body:
        "شکل amn't I در انگلیسی معیار نمی‌آید و جایش aren't I می‌نشیند. در دنباله همیشه ضمیر می‌آید، حتی وقتی در جمله اسم آمده باشد.",
      examples: [
        { en: "I am late, aren't I?", fa: "دیر کرده‌ام، نه؟" },
        { en: "Reza is your brother, isn't he?", fa: "رضا برادرت است، نه؟" },
      ],
    },
  ],
  check: [
    {
      promptFa:
        "دوستم به مهمانی می‌آید و می‌خواهم تأیید بگیرم. You are coming, ___?",
      options: ["aren't you", "are you", "don't you"],
      answer: 0,
      noteFa: "جملهٔ مثبت دنبالهٔ منفی می‌گیرد و فعل کمکی are تکرار می‌شود.",
    },
    {
      promptFa:
        "می‌دانم او قهوه دوست ندارد و تأیید می‌خواهم. She doesn't like coffee, ___?",
      options: ["does she", "doesn't she", "is she"],
      answer: 0,
      noteFa: "جملهٔ منفی دنبالهٔ مثبت می‌گیرد، پس does she.",
    },
    {
      promptFa:
        "کارشان تمام شده و می‌خواهم مطمئن شوم. They have finished, ___?",
      options: ["haven't they", "didn't they", "haven't them"],
      answer: 0,
      noteFa: "فعل کمکی have تکرار می‌شود و بعدش ضمیر they می‌آید.",
    },
    {
      promptFa: "می‌دانم او شنا بلد است و تأیید می‌خواهم. He can swim, ___?",
      options: ["can't he", "can he", "doesn't he"],
      answer: 0,
      noteFa: "فعل کمکی can در دنبالهٔ منفی به can't تبدیل می‌شود.",
    },
    {
      promptFa:
        "خودم دیر کرده‌ام و از مخاطب تأیید می‌خواهم. I am late, ___?",
      options: ["aren't I", "amn't I", "isn't it"],
      answer: 0,
      noteFa: "با I am دنبالهٔ aren't I است، نه amn't I.",
    },
  ],
};
