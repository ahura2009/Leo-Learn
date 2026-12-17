/* منطق خالص فروشگاه «گنجینه» — موجودی نمایشی جم، آیتم‌های خریده‌شده و
   نتیجهٔ خرید. هیچ‌کدام به شبکه یا ذخیره‌سازی دست نمی‌زنند تا تست‌پذیر
   باشند و بعداً همان‌جا به پاسخ سرور وصل شوند. */

import {
  itemById,
  packTotal,
  STORE_ITEMS,
  type GemPack,
  type StoreItem,
} from "./store-catalog.ts";

export type StoreState = {
  /** موجودی نمایشی جم — فقط برای UI؛ جم واقعی از حساب کاربر می‌آید */
  gems: number;
  /** شناسهٔ آیتم‌های داخل کلکسیون */
  owned: string[];
};

/** موجودی اولیه همان ۲۵۰ جم فعلیِ بالای اپ است تا دو عدد با هم بخوانند.
    عمداً مستقیم از home-state خوانده نمی‌شود تا منطق جم اپ دست‌نخورده
    بماند؛ اگر عدد بالای اپ عوض شد فقط همین یک خط به‌روز می‌شود. */
export const STORE_INITIAL_GEMS = 250;

export function createStoreState(): StoreState {
  return {
    gems: STORE_INITIAL_GEMS,
    owned: STORE_ITEMS.filter((item) => item.ownedByDefault).map((item) => item.id),
  };
}

export function ownsItem(state: StoreState, itemId: string): boolean {
  return state.owned.includes(itemId);
}

export type ItemStatus =
  | { kind: "owned" }
  | { kind: "affordable" }
  | { kind: "short"; shortfall: number };

/** وضعیت نمایشی یک آیتم برای کاربر جاری */
export function itemStatus(state: StoreState, item: StoreItem): ItemStatus {
  if (ownsItem(state, item.id)) return { kind: "owned" };
  if (item.price <= state.gems) return { kind: "affordable" };
  return { kind: "short", shortfall: item.price - state.gems };
}

export type PurchaseReason = "ok" | "owned" | "insufficient" | "unknown";

export type PurchaseResult = {
  ok: boolean;
  reason: PurchaseReason;
  /** وضعیت تازهٔ فروشگاه؛ در خرید ناموفق همان وضعیت قبلی است */
  state: StoreState;
};

/** خرید نمایشی یک آیتم: جم کم می‌شود و آیتم به کلکسیون اضافه می‌شود.
    آیتم رایگانِ در کلکسیون از قبل owned است و دوباره حساب نمی‌شود. */
export function purchaseItem(state: StoreState, itemId: string): PurchaseResult {
  const item = itemById(itemId);
  if (!item) return { ok: false, reason: "unknown", state };
  if (ownsItem(state, itemId)) return { ok: false, reason: "owned", state };
  if (item.price > state.gems) return { ok: false, reason: "insufficient", state };
  return {
    ok: true,
    reason: "ok",
    state: {
      gems: state.gems - item.price,
      owned: [...state.owned, item.id],
    },
  };
}

/** تغییر نمایشی موجودی بعد از «انتخاب» بستهٔ جم.
    در این مرحله درگاه پرداخت وصل نیست؛ این تابع فقط برای نمایش نتیجهٔ
    فرضی و آمادگی اتصال بعدی است و در UI دکمهٔ خرید آن را صدا نمی‌زند. */
export function creditPack(state: StoreState, pack: GemPack): StoreState {
  return { ...state, gems: state.gems + packTotal(pack) };
}

/** اعتبارسنجی دادهٔ ذخیره‌شده در مرورگر؛ ورودی خراب یعنی وضعیت تازه. */
export function parseStoreState(raw: unknown): StoreState | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as { gems?: unknown; owned?: unknown };
  if (typeof obj.gems !== "number" || !Number.isFinite(obj.gems) || obj.gems < 0) return null;
  if (!Array.isArray(obj.owned)) return null;
  const known = new Set(STORE_ITEMS.map((item) => item.id));
  const owned = [...new Set(obj.owned.filter((id): id is string => typeof id === "string" && known.has(id)))];
  /* آیتم‌های پیش‌فرض (رایگان‌ها و نمونهٔ خریداری‌شده) همیشه هستند */
  for (const item of STORE_ITEMS) {
    if (item.ownedByDefault && !owned.includes(item.id)) owned.push(item.id);
  }
  return { gems: Math.floor(obj.gems), owned };
}

/** تعداد آیتم‌های داخل کلکسیون از کل کاتالوگ (برای نوار پیشرفت) */
export function collectionProgress(state: StoreState): { owned: number; total: number } {
  return { owned: state.owned.length, total: STORE_ITEMS.length };
}
