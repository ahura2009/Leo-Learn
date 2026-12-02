import type { GrammarLesson } from "./types";

/* صفت تفضیلی و عالی — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "صفت تفضیلی دو چیز را با هم مقایسه می‌کند و صفت عالی یکی را در میان همه برجسته می‌کند. این درس نشان می‌دهد کِی er و est به صفت می‌چسبد و کِی more و most جلوی آن می‌آید.",
  rules: [
    {
      title: "صفت کوتاه: er و est",
      body:
        "صفت‌های یک‌هجایی و صفت‌های دو‌هجایی که به y ختم می‌شوند با er و est ساخته می‌شوند؛ y به i تبدیل می‌شود و در بعضی صفت‌ها حرف آخر دو برابر می‌شود. تفضیلی با than و عالی با the می‌آید.",
      examples: [
        {
          en: "This room is bigger than that one.",
          fa: "این اتاق از آن یکی بزرگ‌تر است.",
        },
        {
          en: "She is the tallest in her class.",
          fa: "او بلندقدترین در کلاسش است.",
        },
      ],
    },
    {
      title: "صفت بلند: more و most",
      body:
        "صفت‌های بلندتر more و most می‌گیرند و er یا est نمی‌گیرند. در تفضیلی هم than بعد از صفت می‌آید.",
      examples: [
        {
          en: "This book is more interesting than the film.",
          fa: "این کتاب از فیلم جالب‌تر است.",
        },
        {
          en: "It is the most expensive hotel in the city.",
          fa: "گران‌ترین هتل شهر است.",
        },
      ],
    },
    {
      title: "یک شکل مقایسه کافی است",
      body:
        "«more bigger» در انگلیسی معیار وجود ندارد؛ یا er یا more، نه هر دو با هم. چند صفت هم شکل بی‌قاعده دارند: good، better، best و bad، worse، worst.",
      examples: [
        { en: "Her English is better than mine.", fa: "انگلیسی او از من بهتر است." },
        {
          en: "This is the worst film I have seen.",
          fa: "این بدترین فیلمی است که دیده‌ام.",
        },
      ],
    },
  ],
  check: [
    {
      promptFa:
        "این مسیر از آن یکی کوتاه‌تر است. This route is ___ than the other one.",
      options: ["shorter", "more short", "shortest"],
      answer: 0,
      noteFa: "short یک‌هجایی است و تفضیلی‌اش با er ساخته می‌شود.",
    },
    {
      promptFa: "او بلندقدترین در کلاسش است. She is the ___ in her class.",
      options: ["tallest", "taller", "most tall"],
      answer: 0,
      noteFa: "عالی صفت کوتاه با the و est ساخته می‌شود.",
    },
    {
      promptFa:
        "این کتاب از فیلم جالب‌تر است. This book is ___ than the film.",
      options: ["more interesting", "interestinger", "most interesting"],
      answer: 0,
      noteFa: "interesting صفت بلند است و تفضیلی‌اش با more ساخته می‌شود.",
    },
    {
      promptFa: "گران‌ترین هتل شهر است. It is the ___ hotel in the city.",
      options: ["most expensive", "expensivest", "more expensive"],
      answer: 0,
      noteFa: "عالی صفت بلند با the most ساخته می‌شود.",
    },
    {
      promptFa: "انگلیسی او از من بهتر است. Her English is ___ than mine.",
      options: ["better", "gooder", "more good"],
      answer: 0,
      noteFa: "صفت good شکل بی‌قاعده دارد: good، better، best.",
    },
  ],
};
