/* کاتالوگ فروشگاه «گنجینهٔ لئو» — فقط داده و ثابت‌های نمایشی.
   هویت فروشگاه از سفر یادگیری می‌آید: فصل‌ها یک سفرند و این‌جا چیزهایی
   برای خاص‌کردن همان سفر خریده می‌شود. همهٔ قیمت‌ها نمایشی‌اند تا وقتی
   به سرور و پرداخت واقعی وصل شود؛ ساختار طوری است که جای هر آیتم و
   بستهٔ جم با پاسخ API عوض شود و بقیهٔ صفحه دست نخورد. */

import { fa } from "./curriculum";

export type StoreCategoryId = "profile" | "effects" | "themes" | "collectibles";
export type RarityId = "free" | "rare" | "epic" | "limited";

/** رنگ لهجهٔ هر آیتم؛ همه از توکن‌های design-system.css ساخته می‌شوند */
export type ItemTone = "sky" | "sunny" | "green" | "orange" | "coral" | "navy" | "neutral";

/** نوع پیش‌نمایشی که صفحهٔ جزئیات نشان می‌دهد */
export type PreviewKind = "frame" | "effect" | "theme" | "card" | "stamp";

export type StoreItem = {
  id: string;
  name: string;
  /** یک خط کوتاه زیر نام */
  tagline: string;
  /** دو جمله در صفحهٔ جزئیات */
  description: string;
  category: StoreCategoryId;
  rarity: RarityId;
  /** قیمت به جم؛ صفر یعنی رایگان */
  price: number;
  /** از اول در کلکسیون کاربر هست (آیتم‌های رایگان و نمونهٔ «خریداری‌شده») */
  ownedByDefault?: boolean;
  /** آیتم روی ویترین هفته */
  featured?: boolean;
  /** محدودیت نسخه — فقط آیتم‌های limited */
  limited?: { total: number; left: number };
  preview: PreviewKind;
  tone: ItemTone;
  /** مسیر تصویر برای کارت‌های کلکسیونی لئو */
  image?: string;
};

export type StoreCategory = {
  id: StoreCategoryId;
  label: string;
  /** یک خط توضیح دسته برای سرِ گرید */
  hint: string;
};

export const STORE_CATEGORIES: StoreCategory[] = [
  { id: "profile", label: "قاب پروفایل", hint: "دور عکس پروفایلت را خاص کن" },
  { id: "effects", label: "جلوه‌ها", hint: "لحظهٔ تمام‌شدن درس را جشن بگیر" },
  { id: "themes", label: "تم‌های مسیر", hint: "حال‌وهوای نقشهٔ سفرت را عوض کن" },
  { id: "collectibles", label: "کلکسیون", hint: "کارت‌های لئو و مهرهای سفر" },
];

export type RarityMeta = { label: string; tone: ItemTone };

export const RARITY: Record<RarityId, RarityMeta> = {
  free: { label: "رایگان", tone: "neutral" },
  rare: { label: "ویژه", tone: "sky" },
  epic: { label: "کمیاب", tone: "sunny" },
  limited: { label: "محدود", tone: "coral" },
};

/* ---------- آیتم‌ها ----------
   ترتیب همین‌جا یعنی ترتیب نمایش در ویترین. آیتم‌های «ویژه/کمیاب/محدود»
   قیمت جم دارند؛ رنگ‌ها و قاب‌های ساده رایگان‌اند. */

export const STORE_ITEMS: StoreItem[] = [
  /* ---- قاب پروفایل: رایگان‌ها ---- */
  {
    id: "ring-sky",
    name: "رنگ آسمانی",
    tagline: "حلقهٔ ساده به رنگ آسمان",
    description:
      "رنگ دور عکس پروفایلت را آسمانی می‌کند؛ ساده و تمیز. رنگ پروفایل همیشه رایگان می‌ماند.",
    category: "profile",
    rarity: "free",
    price: 0,
    ownedByDefault: true,
    preview: "frame",
    tone: "sky",
  },
  {
    id: "ring-sunny",
    name: "رنگ طلایی",
    tagline: "درخشش آفتابی دور پروفایل",
    description:
      "یک حلقهٔ طلاییِ ساده دور عکست؛ گرم و آشنا. رنگ پروفایل همیشه رایگان می‌ماند.",
    category: "profile",
    rarity: "free",
    price: 0,
    ownedByDefault: true,
    preview: "frame",
    tone: "sunny",
  },
  {
    id: "ring-green",
    name: "رنگ سبز",
    tagline: "سبزیِ مسیرِ یادگیری",
    description:
      "حلقهٔ سبز ساده دور عکس پروفایلت؛ یادآور روزهای پیوسته. رنگ پروفایل همیشه رایگان می‌ماند.",
    category: "profile",
    rarity: "free",
    price: 0,
    ownedByDefault: true,
    preview: "frame",
    tone: "green",
  },
  {
    id: "ring-double",
    name: "قاب ساده",
    tagline: "دو خط نازک، همیشه رایگان",
    description:
      "یک قاب سادهٔ دوخطی دور عکست؛ مینیمال و مرتب. قاب‌های ساده همیشه رایگان می‌مانند.",
    category: "profile",
    rarity: "free",
    price: 0,
    ownedByDefault: true,
    preview: "frame",
    tone: "neutral",
  },

  /* ---- قاب پروفایل: پولی‌ها ---- */
  {
    id: "frame-explorer",
    name: "قاب کاوشگر",
    tagline: "قطب‌نما روی لبهٔ قاب",
    description:
      "قطب‌نمای کوچک و چهار نشانِ ستاره‌ای دور عکست می‌چرخند؛ برای کسی که تازه سفر را شروع کرده.",
    category: "profile",
    rarity: "rare",
    price: 90,
    preview: "frame",
    tone: "sunny",
  },
  {
    id: "frame-cafe",
    name: "قاب کافه",
    tagline: "فنجان و بخار، دور عکس تو",
    description:
      "فنجان سفارش در کافه روی لبهٔ قاب می‌نشیند و بخارش آرام بالا می‌رود؛ یادگاری از اولین سناریو.",
    category: "profile",
    rarity: "rare",
    price: 120,
    preview: "frame",
    tone: "orange",
  },
  {
    id: "frame-rain",
    name: "قاب باران بیرمنگام",
    tagline: "چتر و قطره‌های باران",
    description:
      "چترِ باز بالای سرِ عکس پروفایلت و قطره‌هایی که پایین می‌چکند؛ حال‌وهوای اولین روز در بیرمنگام.",
    category: "profile",
    rarity: "epic",
    price: 180,
    preview: "frame",
    tone: "sky",
  },
  {
    id: "frame-eternal",
    name: "قاب جاودان",
    tagline: "تاج طلایی و شاخهٔ افتخار",
    description:
      "قاب طلایی با تاج و شاخهٔ افتخار؛ برای کسانی که می‌خواهند پروفایلشان شبیه قهرمان‌های جاودان باشد. نسخهٔ محدود.",
    category: "profile",
    rarity: "limited",
    price: 320,
    featured: true,
    limited: { total: 150, left: 37 },
    preview: "frame",
    tone: "sunny",
  },

  /* ---- جلوه‌ها ---- */
  {
    id: "fx-sparkle",
    name: "جرقهٔ طلایی",
    tagline: "چهار ستارهٔ درخشان در پایان درس",
    description:
      "وقتی درسی تمام می‌شود، چند جرقهٔ طلایی چهارپر دور دایرهٔ درس می‌پاشد. ساده و همیشگی.",
    category: "effects",
    rarity: "rare",
    price: 80,
    ownedByDefault: true,
    preview: "effect",
    tone: "sunny",
  },
  {
    id: "fx-leaf",
    name: "باران برگ",
    tagline: "برگ‌های سبز، آرام‌آرام",
    description:
      "به‌جای جرقه، برگ‌های سبز از بالای درس می‌بارند و آرام روی مسیر می‌نشینند؛ آرام و طبیعی.",
    category: "effects",
    rarity: "rare",
    price: 80,
    preview: "effect",
    tone: "green",
  },
  {
    id: "fx-confetti",
    name: "رگبار کاغذ‌رنگی",
    tagline: "کاغذهای رنگی در همه‌ی سرها",
    description:
      "نوارها و نقطه‌های رنگی از مرکز دایره بیرون می‌جهند و فرو می‌کشند؛ شادترین جلوهٔ پایان درس.",
    category: "effects",
    rarity: "rare",
    price: 100,
    preview: "effect",
    tone: "coral",
  },
  {
    id: "fx-starfall",
    name: "شهاب‌باران",
    tagline: "ستاره‌های دنباله‌دار در شب سرمه‌ای",
    description:
      "زمینهٔ تیرهٔ کوتاه دور درس با شهاب‌های طلایی که از گوشهٔ صفحه رد می‌شوند؛ برای پایان‌های خاص.",
    category: "effects",
    rarity: "epic",
    price: 160,
    preview: "effect",
    tone: "navy",
  },
  {
    id: "fx-firework",
    name: "آتش‌بازی کافه",
    tagline: "سه انفجار نارنجی و طلایی",
    description:
      "سه آتش‌بازی کوچک پشت‌سرهم باز می‌شوند و ذره‌هایشان پایین می‌ریزد؛ جشن پایان یک فصل. نسخهٔ محدود.",
    category: "effects",
    rarity: "limited",
    price: 260,
    limited: { total: 120, left: 64 },
    preview: "effect",
    tone: "orange",
  },

  /* ---- تم‌های مسیر ---- */
  {
    id: "theme-cafe",
    name: "غروب کافه",
    tagline: "چراغ‌های گرم و پنجرهٔ کافه",
    description:
      "تم مسیر با زمینهٔ گرمِ نارنجی و چراغ‌های پنجرهٔ کافه؛ مسیر یادگیری‌ات شبیه غروب توی کافه می‌شود.",
    category: "themes",
    rarity: "rare",
    price: 120,
    preview: "theme",
    tone: "orange",
  },
  {
    id: "theme-mist",
    name: "مهِ بیرمنگام",
    tagline: "لایه‌های مه و خطوط سرد شهر",
    description:
      "تم مسیر با نوارهای مهِ آبی‌ـ‌خاکستری و سایهٔ شهر در دوردست؛ همان حال‌وهوای بارانیِ فصل اول.",
    category: "themes",
    rarity: "rare",
    price: 140,
    preview: "theme",
    tone: "sky",
  },
  {
    id: "theme-london",
    name: "شب لندن",
    tagline: "ماه، برج ساعت و چراغ‌های شهر",
    description:
      "تم شبانه با آسمان سرمه‌ای، ماه و برج ساعت در افق؛ مسیرت را زیر نور ستاره‌ها ادامه بده.",
    category: "themes",
    rarity: "epic",
    price: 190,
    preview: "theme",
    tone: "navy",
  },
  {
    id: "theme-sahara",
    name: "کویر ستاره‌ای",
    tagline: "تپه‌های طلایی زیر آسمان پرستاره",
    description:
      "تپه‌های کویری در نور طلایی و آسمانی پر از ستاره؛ تمی که کمتر کسی دارد. نسخهٔ محدود.",
    category: "themes",
    rarity: "limited",
    price: 300,
    limited: { total: 80, left: 18 },
    preview: "theme",
    tone: "sunny",
  },

  /* ---- کلکسیون: کارت‌های لئو و مهرها ---- */
  {
    id: "card-colleague",
    name: "لئو، همکار تازه",
    tagline: "کارت کلکسیونی شمارهٔ ۰۱",
    description:
      "لئو در نقش همکار تازهٔ روز اول؛ همان کسی که در سناریوی آشنایی کنارت می‌نشیند. کارت شمارهٔ ۰۱ از مجموعهٔ نقش‌های لئو.",
    category: "collectibles",
    rarity: "rare",
    price: 110,
    preview: "card",
    tone: "green",
    image: "/images/Leo/leo-colleague.webp",
  },
  {
    id: "card-barista",
    name: "لئو، باریستای کافه",
    tagline: "کارت کلکسیونی شمارهٔ ۰۲",
    description:
      "لئو با پیش‌بند گارسون پشت پیشخوان کافه؛ نقش اولِ اولین سناریوی کامل. کارت شمارهٔ ۰۲ از مجموعهٔ نقش‌های لئو.",
    category: "collectibles",
    rarity: "epic",
    price: 150,
    preview: "card",
    tone: "orange",
    image: "/images/Leo/leo-barista.webp",
  },
  {
    id: "card-doctor",
    name: "لئو، دکتر",
    tagline: "کارت کلکسیونی شمارهٔ ۰۳",
    description:
      "لئو با گوشی پزشکی و روپوش سفید؛ آرام و مطمئن. کارت شمارهٔ ۰۳ از مجموعهٔ نقش‌های لئو.",
    category: "collectibles",
    rarity: "epic",
    price: 150,
    preview: "card",
    tone: "sky",
    image: "/images/Leo/leo-doctor.webp",
  },
  {
    id: "card-interviewer",
    name: "لئو، مصاحبه‌گر",
    tagline: "کارت کلکسیونی شمارهٔ ۰۴",
    description:
      "لئو با کت‌وشلوار و تخته‌شاسی، نقش مصاحبه‌گر کاری؛ جدی اما مهربان. کارت شمارهٔ ۰۴ از مجموعهٔ نقش‌های لئو.",
    category: "collectibles",
    rarity: "epic",
    price: 170,
    preview: "card",
    tone: "navy",
    image: "/images/Leo/leo-interview.webp",
  },
  {
    id: "stamp-birmingham",
    name: "مهر بیرمنگام",
    tagline: "مهر سفریِ اولین مقصد",
    description:
      "مهر پستیِ بیرمنگام با خطوط باران و اتوبوس قرمز؛ اولین برگ از دفتر خاطرات سفرت در فصل اول.",
    category: "collectibles",
    rarity: "rare",
    price: 70,
    ownedByDefault: true,
    preview: "stamp",
    tone: "sky",
  },
  {
    id: "stamp-cafe",
    name: "مهر کافه",
    tagline: "مهر سفریِ سفارش در کافه",
    description:
      "مهر پستیِ کافه با فنجان بخاردار؛ یادگاری از «سفارش در کافه»، اولین سناریوی کاملِ لئو لرن.",
    category: "collectibles",
    rarity: "rare",
    price: 70,
    preview: "stamp",
    tone: "orange",
  },
];

/* ---------- بسته‌های جم ----------
   فقط نمایشی؛ پرداخت و درگاه در این مرحله وصل نیست. */

export type GemPack = {
  id: string;
  name: string;
  tagline: string;
  /** جم پایه */
  gems: number;
  /** جم هدیه */
  bonus: number;
  /** قیمت به تومان */
  priceToman: number;
  badge?: string;
};

export const GEM_PACKS: GemPack[] = [
  {
    id: "pouch",
    name: "مشت کوچک",
    tagline: "برای یک آیتم کوچک",
    gems: 80,
    bonus: 0,
    priceToman: 29000,
  },
  {
    id: "satchel",
    name: "کیسهٔ مسافر",
    tagline: "بهترین شروع",
    gems: 200,
    bonus: 20,
    priceToman: 69000,
  },
  {
    id: "chest",
    name: "صندوقچهٔ طلایی",
    tagline: "برای کلکسیونرها",
    gems: 500,
    bonus: 80,
    priceToman: 169000,
    badge: "پرفروش",
  },
  {
    id: "trove",
    name: "گنجینهٔ لئو",
    tagline: "بیشترین ارزش",
    gems: 1100,
    bonus: 300,
    priceToman: 349000,
    badge: "بیشترین هدیه",
  },
];

/* ---------- کمکی‌ها ---------- */

export function itemById(id: string): StoreItem | undefined {
  return STORE_ITEMS.find((item) => item.id === id);
}

export function categoryById(id: StoreCategoryId): StoreCategory {
  return STORE_CATEGORIES.find((c) => c.id === id)!;
}

/** مجموع جم هر بسته: پایه + هدیه */
export function packTotal(pack: GemPack): number {
  return pack.gems + pack.bonus;
}

/** درصد هدیه نسبت به جم پایه؛ ۰ یعنی بسته هدیه ندارد */
export function packBonusPercent(pack: GemPack): number {
  if (pack.bonus <= 0 || pack.gems <= 0) return 0;
  return Math.round((pack.bonus / pack.gems) * 100);
}

/** قیمت هر جم به تومان (گردِ شده) برای مقایسهٔ بسته‌ها */
export function packTomanPerGem(pack: GemPack): number {
  return Math.round(pack.priceToman / packTotal(pack));
}

/** «۳ روز و ۷ ساعت» یا «۵ ساعت و ۲۰ دقیقه» برای شمارش معکوس محدود */
export function countdownLabel(ms: number): string {
  if (ms <= 0) return "تمام شد";
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${fa(days)} روز و ${fa(hours)} ساعت`;
  if (hours > 0) return `${fa(hours)} ساعت و ${fa(minutes)} دقیقه`;
  return `${fa(Math.max(1, minutes))} دقیقه`;
}

/** جملهٔ کمبود جم: «۷۰ جم کم داری» — صفر یعنی کمبودی نیست */
export function shortfallText(shortfall: number): string {
  return `${fa(shortfall)} جم کم داری`;
}
