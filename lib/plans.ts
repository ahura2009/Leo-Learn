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
      "فصل اول",
      "رقابت در لیگ",
      "پر شدن نیرو در ۴۸ ساعت",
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
      "تمامی فصل‌ها",
      "تشکیل باشگاه",
      "شخصی‌سازی پروفایل",
      "تمامی امکانات Free",
      "شرکت در لیگ جاودانگان",
      "پر شدن نیرو در ۱۲ ساعت",
      "تماشای قسمت‌های قبلی",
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
      "گفت‌وگوی تصویری",
      "نیروی بی‌نهایت",
      "مرور شخصی‌سازی‌شده",
      "بونوس‌های ویژه",
      "تشکیل باشگاه جاودانگان",
    ],
    available: false,
  },
];

export const ALL_PLANS: Plan[] = PLANS;

/** ترتیب ستون‌های جدول مقایسه — همان ترتیب کارت‌ها در صفحه */
export const PLAN_ORDER: PlanTone[] = ["free", "plus", "max"];

/** جدول مقایسهٔ پلن‌ها — منبع مشترک لندینگ و صفحهٔ اشتراک اپ.
    مقادیر هر ردیف به ترتیبِ PLAN_ORDER هستند: Free، Plus، Max. */
export type PlanComparisonRow = {
  label: string;
  values: [string, string, string];
};

export const PLAN_COMPARISON: PlanComparisonRow[] = [
  {
    label: "قیمت ماهانه (تومان)",
    values: ["۰", "۴۹۹٬۰۰۰", "۸۸۹٬۰۰۰"],
  },
  {
    label: "سناریوها",
    values: ["درس کافه", "بیشتر", "تازه، زودتر"],
  },
  {
    label: "ابزارها",
    values: ["سقف ماهانه", "بدون سقف", "بدون سقف"],
  },
  {
    label: "گفت‌وگوی تصویری با لئو",
    values: ["—", "—", "دارد"],
  },
  {
    label: "مرور فاصله‌دار واژه",
    values: ["دارد", "دارد", "دارد"],
  },
  {
    label: "پیشرفت روی مرورگر",
    values: ["دارد", "دارد", "دارد"],
  },
  {
    label: "پشتیبانی مستقیم",
    values: ["—", "دارد", "با اولویت"],
  },
];
