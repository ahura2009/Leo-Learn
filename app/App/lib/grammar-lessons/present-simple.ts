import type { GrammarLesson } from "./types";

/* حال ساده — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "حال ساده برای عادت‌های روزمره و حقیقت‌های همیشگی است. با این درس یاد می‌گیری کِی فعل s سوم‌شخص می‌گیرد، منفی و سؤال را چطور بسازی و چرا بعضی فعل‌ها اصلاً استمراری نمی‌آیند.",
  rules: [
    {
      title: "ساختار: با he، she و it فعل s می‌گیرد",
      body:
        "با بقیهٔ فاعل‌ها فعل به شکل ساده می‌آید. در منفی و سؤال، does کار s را انجام می‌دهد و فعل ساده می‌ماند: doesn't work، نه doesn't works.",
      examples: [
        {
          en: "She works in a hospital.",
          fa: "او در بیمارستان کار می‌کند.",
        },
        { en: "He doesn't drive to work.", fa: "او با ماشین سر کار نمی‌رود." },
      ],
    },
    {
      title: "عادت و حقیقت، نه لحظهٔ حال",
      body:
        "با always، usually، every day و never کار تکرارشونده را می‌گوییم. جمله‌هایی مثل طلوع خورشید هم که همیشه درست‌اند همین‌جا جا می‌گیرند.",
      examples: [
        {
          en: "They play football every Friday.",
          fa: "آن‌ها هر جمعه فوتبال بازی می‌کنند.",
        },
        { en: "The sun rises in the east.", fa: "خورشید از شرق طلوع می‌کند." },
      ],
    },
    {
      title: "فعل‌های حالتی استمراری نمی‌شوند",
      body:
        "know، like، want و need حالت را نشان می‌دهند نه کاری در جریان، پس با حال ساده می‌آیند. فارسی‌زبان‌ها اغلب این فعل‌ها را با ing می‌آورند.",
      examples: [
        { en: "I know your brother.", fa: "برادرت را می‌شناسم." },
        { en: "She wants a cup of tea.", fa: "او یک فنجان چای می‌خواهد." },
      ],
    },
  ],
  check: [
    {
      promptFa: "او هر صبح چای می‌نوشد. She ___ tea every morning.",
      options: ["drinks", "drink", "is drinking"],
      answer: 0,
      noteFa: "با she فعل s می‌گیرد و every morning نشانهٔ عادت است.",
    },
    {
      promptFa: "او قهوه دوست ندارد. He ___ coffee.",
      options: ["don't like", "doesn't like", "isn't liking"],
      answer: 1,
      noteFa: "با he از doesn't و فعل ساده استفاده می‌شود؛ like هم ing نمی‌گیرد.",
    },
    {
      promptFa: "آن‌ها هر جمعه فوتبال بازی می‌کنند. They ___ football every Friday.",
      options: ["plays", "are playing", "play"],
      answer: 2,
      noteFa: "با they فعل ساده می‌آید و every Friday عادت را نشان می‌دهد.",
    },
    {
      promptFa: "آیا او در بیمارستان کار می‌کند؟ ___ she work in a hospital?",
      options: ["Do", "Does", "Is"],
      answer: 1,
      noteFa: "برای سوم‌شخص مفرد در سؤال Does می‌آید و فعل ساده می‌ماند.",
    },
    {
      promptFa: "برادرت را می‌شناسم. I ___ your brother.",
      options: ["know", "am knowing", "knows"],
      answer: 0,
      noteFa: "know فعل حالتی است و در حال استمراری نمی‌آید.",
    },
  ],
};
