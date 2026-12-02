import type { GrammarLesson } from "./types";

/* گذشتهٔ استمراری — درس پنج‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 5,
  intro:
    "گذشتهٔ استمراری کاری را نشان می‌دهد که در لحظه‌ای در گذشته در جریان بود و هنوز تمام نشده بود. این درس توضیح می‌دهد کِی was یا were با فعل ing‌دار می‌آید و چه وقت گذشتهٔ ساده جای آن را می‌گیرد.",
  rules: [
    {
      title: "ساختار: was یا were + فعل ing‌دار",
      body:
        "با I، he، she و it از was و با you، we و they از were استفاده می‌شود و بعدش فعل با ing می‌آید. این زمان فقط به لحظهٔ در جریان اشاره دارد.",
      examples: [
        {
          en: "I was cooking dinner at eight.",
          fa: "ساعت هشت داشتم شام می‌پختم.",
        },
        { en: "They were waiting outside.", fa: "آن‌ها بیرون منتظر بودند." },
      ],
    },
    {
      title: "کار طولانی در جریان، اتفاق کوتاه آن را قطع می‌کند",
      body:
        "گذشتهٔ استمراری کار طولانی را نشان می‌دهد و گذشتهٔ ساده اتفاق کوتاهی را که وسط آن رسیده است. بعد از when اغلب گذشتهٔ ساده و بعد از while گذشتهٔ استمراری می‌آید.",
      examples: [
        {
          en: "I was cooking when the phone rang.",
          fa: "داشتم غذا می‌پختم که تلفن زنگ زد.",
        },
        {
          en: "While she was walking home, it started to rain.",
          fa: "وقتی داشت پیاده به خانه می‌رفت، باران شروع شد.",
        },
      ],
    },
    {
      title: "برای کارهای پشت سر هم گذشتهٔ ساده می‌آید",
      body:
        "گذشتهٔ استمراری فقط لحظه‌ای را نشان می‌دهد که کاری در جریان بود؛ برای کارهایی که یکی بعد از دیگری تمام شدند باید گذشتهٔ ساده آورد. «دیروز رفتم و برگشتم» دو کار تمام‌شده است، نه دو کار ناتمام.",
      examples: [
        {
          en: "Yesterday I went to school and came back.",
          fa: "دیروز به مدرسه رفتم و برگشتم.",
        },
        { en: "At nine I was still sleeping.", fa: "ساعت نُه هنوز خواب بودم." },
      ],
    },
  ],
  check: [
    {
      promptFa:
        "داشتم غذا می‌پختم که تلفن زنگ زد. I ___ dinner when the phone rang.",
      options: ["cooked", "was cooking", "were cooking"],
      answer: 1,
      noteFa: "کار در جریان بود و فاعل I است، پس was cooking.",
    },
    {
      promptFa:
        "دیروز به مدرسه رفتم و بعد برگشتم. Yesterday I ___ to school and came back.",
      options: ["was going", "went", "were going"],
      answer: 1,
      noteFa: "دو کار تمام‌شده پشت سر هم هستند، پس گذشتهٔ ساده.",
    },
    {
      promptFa: "آن‌ها بیرون منتظر بودند. They ___ outside.",
      options: ["was waiting", "were waiting", "waiting"],
      answer: 1,
      noteFa: "با they فعل کمکی were می‌آید.",
    },
    {
      promptFa:
        "وقتی او داشت پیاده به خانه می‌رفت، باران شروع شد. While she ___ home, it started to rain.",
      options: ["walked", "was walking", "were walking"],
      answer: 1,
      noteFa: "کار طولانی و در جریان با was walking می‌آید و باران آن را قطع کرد.",
    },
    {
      promptFa: "دیروز اوضاع را از او پرسیدم. What ___ you doing yesterday?",
      options: ["was", "were", "did"],
      answer: 1,
      noteFa: "در سؤال گذشتهٔ استمراری با you فعل کمکی were است.",
    },
  ],
};
