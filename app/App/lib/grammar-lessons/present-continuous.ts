import type { GrammarLesson } from "./types";

/* حال استمراری — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "حال استمراری برای کاری است که همین حالا یا همین روزها در جریان است. با این درس یاد می‌گیری am، is یا are را با فعل ing ترکیب کنی، شکل درست فعل را بنویسی و آن را از عادت‌های حال ساده جدا کنی.",
  rules: [
    {
      title: "ساختار: am/is/are + فعل ing",
      body:
        "فعل ing می‌گیرد و قبلش am، is یا are می‌آید. این فعل کمکی هیچ‌وقت حذف نمی‌شود، حتی وقتی جمله کوتاه باشد.",
      examples: [
        {
          en: "She is reading a book right now.",
          fa: "او همین حالا دارد کتاب می‌خواند.",
        },
        { en: "We are waiting outside.", fa: "بیرون منتظریم." },
      ],
    },
    {
      title: "کار در جریان یا موقت",
      body:
        "با now، at the moment و this week، کاری را می‌گوییم که ادامه دارد یا همیشه نیست. برای کار همیشگی و تکرارشونده حال ساده می‌آید.",
      examples: [
        { en: "I am staying at a hotel this week.", fa: "این هفته در هتل می‌مانم." },
        {
          en: "I usually drive, but today I am taking the bus.",
          fa: "معمولاً با ماشین می‌روم، ولی امروز با اتوبوس می‌روم.",
        },
      ],
    },
    {
      title: "املای ing و فعل‌های حالتی",
      body:
        "بعضی فعل‌ها موقع ing گرفتن حرف آخر را تکرار می‌کنند (running) یا e آخر را می‌اندازند (writing). فعل‌های حالتی مثل know و like هم ing نمی‌گیرند.",
      examples: [
        {
          en: "He is running to catch the bus.",
          fa: "او می‌دود تا به اتوبوس برسد.",
        },
        { en: "She is writing an email.", fa: "او دارد ایمیل می‌نویسد." },
      ],
    },
  ],
  check: [
    {
      promptFa: "او همین حالا دارد کتاب می‌خواند. She ___ a book right now.",
      options: ["reads", "is reading", "read"],
      answer: 1,
      noteFa: "right now کار در جریان را نشان می‌دهد، پس حال استمراری.",
    },
    {
      promptFa: "بچه‌ها بیرون منتظرند. The children ___ outside.",
      options: ["are waiting", "wait", "is waiting"],
      answer: 0,
      noteFa: "children جمع است، پس are می‌آید نه is.",
    },
    {
      promptFa: "این هفته در هتل می‌مانم. I ___ at a hotel this week.",
      options: ["stay", "stays", "am staying"],
      answer: 2,
      noteFa: "this week وضعیت موقت است، پس حال استمراری.",
    },
    {
      promptFa: "معمولاً با ماشین می‌روم، ولی امروز با اتوبوس می‌روم. I usually drive, but today I ___ the bus.",
      options: ["am taking", "take", "takes"],
      answer: 0,
      noteFa: "today کار امروز است و با usually که عادت را نشان می‌دهد فرق دارد.",
    },
    {
      promptFa: "او الان در پارک می‌دود. She ___ in the park now.",
      options: ["is runing", "is running", "runs"],
      answer: 1,
      noteFa: "run موقع ing گرفتن یک n دیگر می‌گیرد: running.",
    },
  ],
};
