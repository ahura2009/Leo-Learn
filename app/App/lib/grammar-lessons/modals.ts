import type { GrammarLesson } from "./types";

/* افعال وجهی — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "افعال وجهی مثل can، must و should شکل فعل بعد از خود را ساده نگه می‌دارند و معنای توانایی، اجبار یا توصیه را به جمله اضافه می‌کنند. این درس نشان می‌دهد این سه فعل چه فرقی دارند و چرا mustn't با don't have to یکی نیست.",
  rules: [
    {
      title: "ساختار: فعل وجهی + فعل ساده",
      body:
        "بعد از can، must و should فعل بدون to و بدون ing می‌آید و خود فعل وجهی هم s سوم شخص نمی‌گیرد. سؤال و منفی هم بدون do ساخته می‌شود.",
      examples: [
        { en: "She can play the piano.", fa: "او پیانو می‌نوازد." },
        { en: "We should leave early.", fa: "بهتر است زود راه بیفتیم." },
      ],
    },
    {
      title: "can برای توانایی، must برای اجبار، should برای توصیه",
      body:
        "can توانایی یا اجازه را می‌گوید، must اجبار قوی‌ای است که گوینده یا قاعده تعیین می‌کند، و should توصیهٔ ملایم است که مخاطب می‌تواند نپذیرد.",
      examples: [
        { en: "I can drive a car.", fa: "رانندگی بلدم." },
        { en: "You should see a doctor.", fa: "بهتر است پیش دکتر بروی." },
      ],
    },
    {
      title: "mustn't ممنوعیت است، don't have to یعنی لازم نیست",
      body:
        "این دو در فارسی هر دو «نباید» ترجمه می‌شوند ولی معنایشان یکی نیست؛ mustn't کار را ممنوع می‌کند و don't have to فقط می‌گوید انجام دادنش اجباری نیست.",
      examples: [
        { en: "You mustn't park here.", fa: "اینجا نباید پارک کنی." },
        {
          en: "You don't have to come early.",
          fa: "لازم نیست زود بیایی.",
        },
      ],
    },
  ],
  check: [
    {
      promptFa: "او سه زبان بلد است. She ___ three languages.",
      options: ["can speak", "can speaks", "can to speak"],
      answer: 0,
      noteFa: "بعد از can فعل ساده و بدون to می‌آید.",
    },
    {
      promptFa:
        "دندانت درد می‌کند و فقط توصیه می‌کنم، اجبار نیست. You ___ see a dentist.",
      options: ["should", "must", "can"],
      answer: 0,
      noteFa: "توصیهٔ ملایم با should گفته می‌شود، نه اجبار.",
    },
    {
      promptFa: "او باید همین حالا برود. She ___ go now.",
      options: ["must", "musts", "must to"],
      answer: 0,
      noteFa: "must با سوم شخص s نمی‌گیرد و بعدش to نمی‌آید.",
    },
    {
      promptFa: "اینجا تابلوی «شنا ممنوع» است. You ___ swim here.",
      options: ["mustn't", "don't have to", "can"],
      answer: 0,
      noteFa: "mustn't کار را ممنوع می‌کند؛ don't have to فقط یعنی اجباری نیست.",
    },
    {
      promptFa:
        "فردا تعطیل است و لازم نیست زود بیدار شوی. You ___ get up early tomorrow.",
      options: ["don't have to", "mustn't", "can't"],
      answer: 0,
      noteFa: "لازم نبودن با don't have to گفته می‌شود، نه mustn't.",
    },
  ],
};
