/* ذخیره‌سازی محلی نمایشیِ فروشگاه در مرورگر (localStorage) با الگوی
   useSyncExternalStore — همان الگوی league-store.
   این لایه «مرزِ» فروشگاه است: امروز وضعیت را در مرورگر نگه می‌دارد و
   خرید را فقط در UI انجام می‌دهد؛ وقتی سرور و پرداخت واقعی آمد، فقط
   همین فایل با درخواست‌های API عوض می‌شود و صفحه دست نمی‌خورد.
   هیچ منطق XP، جم یا لیگ اپ از این‌جا تغییر نمی‌کند. */

import {
  createStoreState,
  parseStoreState,
  purchaseItem,
  type PurchaseResult,
  type StoreState,
} from "./store-state";

export const STORE_STORAGE_KEY = "leo-learn:store-demo:v1";

const LISTENERS = new Set<() => void>();

/** وضعیت ثابتِ رندر سروری (قبل از hydration) */
const SERVER_STATE: StoreState = createStoreState();

let clientState: StoreState | null = null;

function safeParse(raw: string | null): StoreState | null {
  if (!raw) return null;
  try {
    return parseStoreState(JSON.parse(raw));
  } catch {
    return null;
  }
}

function persist(state: StoreState) {
  try {
    localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* حافظه در دسترس نیست؛ وضعیت همین نشست در حافظه می‌ماند */
  }
}

function ensure(): StoreState {
  if (clientState) return clientState;
  let loaded: StoreState | null = null;
  try {
    loaded = safeParse(localStorage.getItem(STORE_STORAGE_KEY));
  } catch {
    loaded = null;
  }
  clientState = loaded ?? createStoreState();
  if (!loaded) persist(clientState);
  return clientState;
}

function set(next: StoreState) {
  clientState = next;
  persist(next);
  LISTENERS.forEach((fn) => fn());
}

export function getStoreSnapshot(): StoreState {
  if (typeof window === "undefined") return SERVER_STATE;
  return ensure();
}

export function getStoreServerSnapshot(): StoreState {
  return SERVER_STATE;
}

export function subscribeStore(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  ensure();
  LISTENERS.add(onChange);
  return () => {
    LISTENERS.delete(onChange);
  };
}

/* هم‌گام‌سازی بین تب‌های باز همین مرورگر */
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== STORE_STORAGE_KEY || !event.newValue) return;
    const next = safeParse(event.newValue);
    if (next) {
      clientState = next;
      LISTENERS.forEach((fn) => fn());
    }
  });
}

/** خرید نمایشی آیتم با جم؛ بدون درگاه و بدون تراکنش واقعی. */
export function storeBuyItem(itemId: string): PurchaseResult {
  if (typeof window === "undefined") {
    return { ok: false, reason: "unknown", state: SERVER_STATE };
  }
  const current = ensure();
  const result = purchaseItem(current, itemId);
  if (result.state !== current) set(result.state);
  return result;
}
