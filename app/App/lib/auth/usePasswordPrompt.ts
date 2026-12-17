"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  getSession,
  getSessionServerSnapshot,
  needsPasswordPrompt,
  subscribeSession,
} from "./store";

/** بعد از ثبت‌نام، وقتی کاربر وارد خانهٔ اپ شد، پس از این مدت (پیش‌فرض
   ۱۰ ثانیه) صفحهٔ ساخت رمز عبور خودکار باز می‌شود. اگر صفحه از قبل
   باز/رد شده باشد یا کاربر رمز داشته باشد، کاری نمی‌کند. */
export const PASSWORD_PROMPT_DELAY_MS = 10_000;

export function usePasswordPrompt(delayMs: number = PASSWORD_PROMPT_DELAY_MS) {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeSession,
    getSession,
    getSessionServerSnapshot,
  );

  useEffect(() => {
    if (!session || !needsPasswordPrompt()) return;

    const timer = window.setTimeout(() => {
      if (needsPasswordPrompt()) router.push("/App/set-password");
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [session, router, delayMs]);
}
