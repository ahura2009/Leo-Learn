import type { GrammarLesson } from "./types";

/* حرف تعریف — درس شش‌دقیقه‌ای: سه قاعده، شش مثال و پنج پرسش. */

export const lesson: GrammarLesson = {
  minutes: 6,
  intro:
    "حرف تعریف در فارسی معادل دقیق ندارد و همین کار را سخت می‌کند. با این درس یاد می‌گیری کِی a یا an بیاید، کِی the و کِی هیچ‌کدام لازم نیست.",
  rules: [
    {
      title: "a و an برای یک چیز نامشخص",
      body:
        "با اسم مفرد قابل‌شمارش که برای مخاطب مشخص نیست a می‌آید و قبل از صدای واکه an. انتخاب بر اساس صدا است نه حرف: an hour ولی a university.",
      examples: [
        { en: "I need a pen.", fa: "یک خودکار لازم دارم." },
        { en: "She waited for an hour.", fa: "یک ساعت منتظر ماند." },
      ],
    },
    {
      title: "the برای چیزی که هر دو طرف می‌شناسند",
      body:
        "بار دوم که به همان چیز اشاره می‌شود یا چیزی که فقط یکی است، the می‌گیرد. صفت عالی هم همیشه the دارد.",
      examples: [
        { en: "I saw a dog. The dog was brown.", fa: "یک سگ دیدم. آن سگ قهوه‌ای بود." },
        { en: "She is the best teacher here.", fa: "او بهترین معلم اینجاست." },
      ],
    },
    {
      title: "جمع کلی و اسم غیرقابل‌شمارش بدون حرف",
      body:
        "وقتی دربارهٔ همهٔ گربه‌ها یا موسیقی به‌طور کلی حرف می‌زنیم، حرف تعریف نمی‌آید. شغل هم با a می‌آید: I am a student.",
      examples: [
        { en: "Cats are independent animals.", fa: "گربه‌ها حیوان‌های مستقلی هستند." },
        { en: "I like music.", fa: "موسیقی دوست دارم." },
      ],
    },
  ],
  check: [
    {
      promptFa: "من دانشجو هستم. I am ___ student.",
      options: ["an", "a", "the"],
      answer: 1,
      noteFa: "شغل مفرد با a می‌آید؛ فارسی اینجا حرف تعریف ندارد و اغلب جا می‌افتد.",
    },
    {
      promptFa: "یک ساعت منتظر ماند. She waited for ___ hour.",
      options: ["a", "the", "an"],
      answer: 2,
      noteFa: "hour با صدای واکه شروع می‌شود چون h آن خوانده نمی‌شود.",
    },
    {
      promptFa: "یک سگ دیدم. سگ قهوه‌ای بود. I saw a dog. ___ dog was brown.",
      options: ["The", "A", "An"],
      answer: 0,
      noteFa: "بار دوم که به همان سگ اشاره می‌شود، the می‌آید.",
    },
    {
      promptFa: "او در دانشگاه درس می‌خواند. She studies at ___ university.",
      options: ["an", "a", "the"],
      answer: 1,
      noteFa: "university با حرف واکه شروع می‌شود ولی صدایش «یو» است، پس a.",
    },
    {
      promptFa: "آن بهترین رستوران شهر است. It is ___ best restaurant in town.",
      options: ["a", "an", "the"],
      answer: 2,
      noteFa: "قبل از صفت عالی همیشه the می‌آید.",
    },
  ],
};
