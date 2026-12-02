import type { GrammarLesson } from "./types";

/* گذشتهٔ ساده — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "گذشتهٔ ساده برای کاری است که در گذشته تمام شده و زمانش را می‌گوییم. با این درس یاد می‌گیری فعل منظم را چطور بسازی، شکل بی‌قاعدهٔ چند فعل پرکاربرد را بشناسی و منفی و سؤال را درست بگویی.",
  rules: [
    {
      title: "ساختار: ed برای همهٔ فاعل‌ها",
      body:
        "فعل منظم با ed گذشته می‌شود و برای I، you، he، she، it، we و they یک شکل دارد. منفی و سؤال با did و فعل ساده ساخته می‌شود، پس بعد از didn't شکل گذشته نمی‌آید.",
      examples: [
        {
          en: "I walked to school yesterday.",
          fa: "دیروز پیاده به مدرسه رفتم.",
        },
        { en: "We didn't watch the film.", fa: "فیلم را ندیدیم." },
      ],
    },
    {
      title: "فعل‌های بی‌قاعده شکل خودشان را دارند",
      body:
        "go، see، buy و eat با ed گذشته نمی‌شوند و شکل جداگانه‌ای دارند. این شکل‌ها را باید جدا یاد گرفت و برای همهٔ فاعل‌ها یکی است.",
      examples: [
        { en: "We went to the market.", fa: "به بازار رفتیم." },
        {
          en: "She bought a new phone last week.",
          fa: "هفتهٔ پیش یک گوشی جدید خرید.",
        },
      ],
    },
    {
      title: "زمان مشخص گذشته، نه حال کامل",
      body:
        "با yesterday، last week، two days ago و سال مشخص، گذشتهٔ ساده می‌آید. حال کامل وقتی است که زمان گفته نشود و نتیجه‌اش همین حالا مهم باشد.",
      examples: [
        { en: "I saw him yesterday.", fa: "دیروز او را دیدم." },
        {
          en: "I have seen this film before.",
          fa: "این فیلم را قبلاً دیده‌ام.",
        },
      ],
    },
  ],
  check: [
    {
      promptFa: "دیروز پیاده به مدرسه رفتم. I ___ to school yesterday.",
      options: ["walk", "walked", "have walked"],
      answer: 1,
      noteFa: "با yesterday گذشتهٔ ساده می‌آید؛ فارسی‌زبان‌ها اینجا اغلب حال کامل می‌آورند.",
    },
    {
      promptFa: "هفتهٔ پیش یک گوشی جدید خریدم. I ___ a new phone last week.",
      options: ["buyed", "bought", "have bought"],
      answer: 1,
      noteFa: "buy بی‌قاعده است و گذشته‌اش bought می‌شود.",
    },
    {
      promptFa: "دیشب فیلم را ندیدیم. We ___ the film last night.",
      options: ["didn't see", "didn't saw", "don't see"],
      answer: 0,
      noteFa: "بعد از didn't فعل به شکل ساده می‌آید.",
    },
    {
      promptFa: "دیروز به مادرت زنگ زدی؟ ___ you call your mother yesterday?",
      options: ["Did", "Do", "Were"],
      answer: 0,
      noteFa: "سؤال دربارهٔ گذشته با Did و فعل ساده ساخته می‌شود.",
    },
    {
      promptFa: "او پارسال انگلیسی درس داد. She ___ English last year.",
      options: ["teached", "taught", "teaches"],
      answer: 1,
      noteFa: "teach بی‌قاعده است: teach، taught، taught.",
    },
  ],
};
