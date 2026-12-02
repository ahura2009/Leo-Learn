import type { GrammarLesson } from "./types";

/* آینده: will و going to — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "برای آینده دو راه رایج هست: will برای تصمیم همین لحظه و پیش‌بینی، و going to برای قصد و برنامهٔ از پیش‌ریخته. این درس نشان می‌دهد کدام کجا به کار می‌رود و چرا در جملهٔ شرطی آینده فقط یک will می‌آید.",
  rules: [
    {
      title: "ساختار: will + فعل ساده، یا am/is/are going to + فعل ساده",
      body:
        "will برای همهٔ فاعل‌ها یک شکل دارد و بعدش فعل ساده بدون to می‌آید. going to فعل کمکی am، is یا are می‌خواهد و فعل بعدش هم ساده است.",
      examples: [
        { en: "I will call you tonight.", fa: "امشب بهت زنگ می‌زنم." },
        {
          en: "She is going to start a new job.",
          fa: "او قرار است کار جدیدی شروع کند.",
        },
      ],
    },
    {
      title: "تصمیم لحظه‌ای با will، برنامهٔ قبلی با going to",
      body:
        "وقتی همان لحظه تصمیم می‌گیری یا پیشنهادی می‌دهی، will می‌آید. وقتی تصمیم پیش‌تر گرفته شده، یا نشانه‌ای در همین حالا از اتفاقی خبر می‌دهد، going to به کار می‌رود.",
      examples: [
        {
          en: "The phone is ringing. I will answer it.",
          fa: "تلفن زنگ می‌زند؛ خودم جواب می‌دهم.",
        },
        {
          en: "Look at those clouds — it is going to rain.",
          fa: "به آن ابرها نگاه کن — باران می‌آید.",
        },
      ],
    },
    {
      title: "در جملهٔ شرطی آینده will تکرار نمی‌شود",
      body:
        "بعد از if، when و after که به آینده اشاره می‌کنند فعل به حال ساده می‌آید. will فقط در بخش اصلی جمله می‌ماند.",
      examples: [
        { en: "When I arrive, I will call you.", fa: "وقتی رسیدم، زنگ می‌زنم." },
        {
          en: "If it rains, we will stay home.",
          fa: "اگر باران بیاید، خانه می‌مانیم.",
        },
      ],
    },
  ],
  check: [
    {
      promptFa:
        "او قرار است ماه آینده کار جدیدی شروع کند. She ___ a new job next month.",
      options: ["is going to start", "will starting", "going to start"],
      answer: 0,
      noteFa: "قصد از پیش‌ریخته با going to و فعل کمکی is گفته می‌شود.",
    },
    {
      promptFa:
        "تلفن زنگ می‌زند و همان لحظه تصمیم می‌گیرم جواب بدهم. The phone is ringing. I ___ it.",
      options: ["will answer", "am going to answer", "answer"],
      answer: 0,
      noteFa: "تصمیمی که در همان لحظهٔ حرف زدن گرفته می‌شود با will می‌آید.",
    },
    {
      promptFa:
        "به آن ابرها نگاه کن؛ نشانه‌اش از همین حالا پیداست. Look at those clouds. It ___.",
      options: ["is going to rain", "is raining", "rains"],
      answer: 0,
      noteFa: "شاهد در همین حالا دیده می‌شود و هنوز باران نباریده است، پس going to.",
    },
    {
      promptFa: "وقتی رسیدم، به تو زنگ می‌زنم. When I ___ home, I will call you.",
      options: ["arrive", "will arrive", "arrived"],
      answer: 0,
      noteFa: "بعد از when برای آینده فعل حال ساده می‌آید و will فقط در بخش اصلی می‌ماند.",
    },
    {
      promptFa: "می‌خواهم بدانم فردا باران می‌آید یا نه. ___ it rain tomorrow?",
      options: ["Will", "Is", "Does"],
      answer: 0,
      noteFa: "سؤال آیندهٔ ساده با Will و فعل ساده ساخته می‌شود.",
    },
  ],
};
