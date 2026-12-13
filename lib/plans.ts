/* پلن‌های اشتراک — تنها منبع قیمت و فهرست امکانات.
   صفحهٔ اشتراک اپ و بخش قیمت لندینگ هر دو از اینجا می‌خوانند.

   قاعده: هر امکانی که اینجا نوشته می‌شود باید در `docs/truth.md` ردیف
   «دارد» داشته باشد. چیزی که در کد نیست، اینجا هم نیست.

   ساختار: Free / Plus / Max، همه ماهانه. پرداخت آنلاین هنوز فعال نیست؛
   قیمت‌ها تا باز شدن درگاه فقط برای اطلاع‌اند.

   تفاوت پلن‌ها در دسترسی است، نه در تعداد امکانات: Free سقف ماهانهٔ
   ابزارها دارد، Plus سقف را برمی‌دارد، Max دسترسی زودتر می‌دهد. */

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
    tagline: "شروع کن",
    price: "۰",
    period: "برای همیشه",
    note: "بدون کارت بانکی",
    tone: "free",
    features: [
      "درس کافه",
      "ابزارها با سقف ماهانه",
      "مرور واژه‌ها",
    ],
    available: true,
  },
  {
    id: "plus",
    name: "Plus",
    tagline: "بدون سقف",
    price: "۴۹۹٬۰۰۰",
    period: "هر ماه",
    note: "پرداخت ماهانه",
    tone: "plus",
    features: [
      "سناریوهای بیشتر",
      "ابزارها بدون سقف",
      "پشتیبانی مستقیم",
    ],
    available: false,
  },
  {
    id: "max",
    name: "Max",
    tagline: "پیش از بقیه",
    price: "۸۸۹٬۰۰۰",
    period: "هر ماه",
    note: "پرداخت ماهانه",
    tone: "max",
    features: [
      "سناریوهای تازه، زودتر",
      "ابزارها بدون سقف",
      "پشتیبانی با اولویت",
    ],
    available: false,
  },
];

export const ALL_PLANS: Plan[] = PLANS;
