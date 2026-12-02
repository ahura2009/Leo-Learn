import type { GrammarLesson } from "./types";

/* حروف اضافهٔ زمان — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "at، on و in در فارسی همه با «در» ترجمه می‌شوند و همین باعث اشتباه می‌شود. با این درس یاد می‌گیری برای ساعت، روز و دورهٔ زمانی کدام حرف اضافه بیاید.",
  rules: [
    {
      title: "at برای ساعت و لحظه",
      body:
        "ساعت و لحظهٔ مشخص با at می‌آید: at nine، at noon، at night. چند عبارت ثابت هم at دارند که باید جدا حفظ شوند.",
      examples: [
        { en: "The class starts at nine.", fa: "کلاس ساعت نُه شروع می‌شود." },
        { en: "I go to bed late at night.", fa: "شب‌ها دیر می‌خوابم." },
      ],
    },
    {
      title: "on برای روز و تاریخ",
      body:
        "روز هفته و تاریخ on می‌گیرد. اگر روز با صبح یا بعدازظهر ترکیب شود، باز on می‌ماند: on Monday morning.",
      examples: [
        { en: "We meet on Friday.", fa: "جمعه همدیگر را می‌بینیم." },
        { en: "Her birthday is on 5 May.", fa: "تولدش پنجم ماه مه است." },
      ],
    },
    {
      title: "in برای ماه، سال، فصل و بخش روز",
      body:
        "دوره‌های بلندتر in می‌گیرند: in July، in 2024، in summer. بخش‌های روز هم in دارند، جز at night که استثناست.",
      examples: [
        { en: "I go to Iran in summer.", fa: "تابستان به ایران می‌روم." },
        { en: "The shop opens in the morning.", fa: "مغازه صبح‌ها باز می‌شود." },
      ],
    },
  ],
  check: [
    {
      promptFa: "کلاس دوشنبه ساعت نُه شروع می‌شود. The class starts ___ nine on Monday.",
      options: ["in", "at", "on"],
      answer: 1,
      noteFa: "ساعت با at می‌آید؛ on در همان جمله برای روز است.",
    },
    {
      promptFa: "تولدش پنجم ماه مه است. Her birthday is ___ 5 May.",
      options: ["at", "in", "on"],
      answer: 2,
      noteFa: "تاریخ on می‌گیرد.",
    },
    {
      promptFa: "تابستان به ایران می‌روم. I go to Iran ___ summer.",
      options: ["in", "at", "on"],
      answer: 0,
      noteFa: "فصل دورهٔ زمانی است، پس in.",
    },
    {
      promptFa: "شب‌ها دیر می‌خوابم. I go to bed late ___ night.",
      options: ["in", "on", "at"],
      answer: 2,
      noteFa: "at night عبارت ثابت است، نه in the night.",
    },
    {
      promptFa: "دوشنبه صبح او را دیدم. I saw him ___ Monday morning.",
      options: ["in", "on", "at"],
      answer: 1,
      noteFa: "چون روز هفته در جمله هست، کل عبارت on می‌گیرد.",
    },
  ],
};
