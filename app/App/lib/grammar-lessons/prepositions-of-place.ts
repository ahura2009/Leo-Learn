import type { GrammarLesson } from "./types";

/* حروف اضافهٔ مکان — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "in، on و at وقتی چیزی را جای مشخصی می‌گذاریم به کار می‌آیند. با این درس یاد می‌گیری این سه را از روی معنی تشخیص بدهی و «در» فارسی را نابه‌جا به کار نبری.",
  rules: [
    {
      title: "in برای فضای بسته و شهر و کشور",
      body:
        "چیزی داخل چیزی باشد یا در محدودهٔ یک اتاق، شهر یا کشور باشد، in می‌گیرد. فارسی هم همین‌جا «در» دارد، پس راحت است.",
      examples: [
        { en: "The keys are in my bag.", fa: "کلیدها در کیفم هستند." },
        { en: "She lives in Tehran.", fa: "او در تهران زندگی می‌کند." },
      ],
    },
    {
      title: "on برای سطح و وسیلهٔ نقلیه",
      body:
        "چیزی روی سطح باشد on می‌آید. سوار اتوبوس، قطار و هواپیما هم on است، نه in.",
      examples: [
        { en: "The keys are on the table.", fa: "کلیدها روی میز هستند." },
        { en: "I go to work on the bus.", fa: "با اتوبوس سر کار می‌روم." },
      ],
    },
    {
      title: "at برای نقطه و مکان عمومی",
      body:
        "مکانی که به‌عنوان یک نقطه یا محل حضور در نظر گرفته می‌شود at می‌گیرد: at the door، at school، at the station. عبارت at home هم the نمی‌گیرد.",
      examples: [
        { en: "I'll meet you at the station.", fa: "در ایستگاه می‌بینمت." },
        { en: "He is at home.", fa: "او خانه است." },
      ],
    },
  ],
  check: [
    {
      promptFa: "کلیدها روی میز هستند. The keys are ___ the table.",
      options: ["in", "on", "at"],
      answer: 1,
      noteFa: "روی سطح با on می‌آید.",
    },
    {
      promptFa: "او در تهران زندگی می‌کند. She lives ___ Tehran.",
      options: ["in", "at", "on"],
      answer: 0,
      noteFa: "شهر و کشور با in می‌آیند.",
    },
    {
      promptFa: "با اتوبوس سر کار می‌روم. I go to work ___ the bus.",
      options: ["in", "on", "at"],
      answer: 1,
      noteFa: "وسیلهٔ نقلیه on می‌گیرد؛ in the bus اشتباه رایج فارسی‌زبان‌هاست.",
    },
    {
      promptFa: "ساعت ده جلوی در منتظرت هستم. I'll wait for you ___ the door at ten.",
      options: ["on", "in", "at"],
      answer: 2,
      noteFa: "جلوی در یک نقطه است، پس at.",
    },
    {
      promptFa: "او خانه است. He is ___ home.",
      options: ["in", "at", "on"],
      answer: 1,
      noteFa: "at home عبارت ثابت است و the نمی‌گیرد.",
    },
  ],
};
