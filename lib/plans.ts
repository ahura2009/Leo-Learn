/* پلن‌های اشتراک — تنها منبع قیمت و فهرست امکانات.
   صفحهٔ اشتراک اپ و بخش قیمت لندینگ هر دو از اینجا می‌خوانند.

   قاعده: هر امکانی که اینجا نوشته می‌شود باید در `docs/truth.md` ردیف
   «دارد» داشته باشد. چیزی که در کد نیست، اینجا هم نیست.

   ساختار: Free / Plus / Max، همه ماهانه. پرداخت آنلاین هنوز فعال نیست؛
   قیمت‌ها تا باز شدن درگاه فقط برای اطلاع‌اند. */

export type PlanTone = "free" | "plus" | "max";

export type Plan = {
  id: string;
  /** نام پلن روی کارت — همان نامی که کاربر می‌شناسد */
  name: string;
  /** یک خط توضیح زیر نام */
  tagline: string;
  price: string;
  period: string;
  note: string;
  /** برچسب گوشهٔ کارت؛ فقط برای پلن پیشنهادی */
  badge?: string;
  /** هویت بصری کارت؛ هر پلن طرح خودش را دارد */
  tone: PlanTone;
  features: string[];
  /** آیا همین حالا قابل استفاده است؟ */
  available: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "برای شروع، بدون هزینه",
    price: "۰",
    period: "برای همیشه",
    note: "بدون کارت بانکی",
    tone: "free",
    features: [
      "درس «سفارش در کافه»",
      "همهٔ چهار ابزار",
      "مرور فاصله‌دار واژه‌ها",
      "پیشرفت روی همین مرورگر",
    ],
    available: true,
  },
  {
    id: "plus",
    name: "Plus",
    tagline: "برای یادگیری پیوسته",
    price: "۵۲۰٬۰۰۰",
    period: "هر ماه",
    note: "پرداخت ماهانه",
    badge: "پیشنهاد ما",
    tone: "plus",
    features: [
      "همهٔ سناریوها، به‌محض انتشار",
      "همهٔ چهار ابزار",
      "مرور فاصله‌دار واژه‌ها",
      "پشتیبانی مستقیم",
    ],
    available: false,
  },
  {
    id: "max",
    name: "Max",
    tagline: "همه‌چیز، پیش از بقیه",
    price: "۱٬۰۸۰٬۰۰۰",
    period: "هر ماه",
    note: "همهٔ امکانات Plus و بیشتر",
    tone: "max",
    features: [
      "سناریوهای تازه، پیش از انتشار عمومی",
      "همهٔ چهار ابزار",
      "مرور فاصله‌دار واژه‌ها",
      "پشتیبانی مستقیم با اولویت",
    ],
    available: false,
  },
];

export const ALL_PLANS: Plan[] = PLANS;
