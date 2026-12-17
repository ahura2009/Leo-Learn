"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getSession, getSessionServerSnapshot, subscribeSession } from "./store";

/** صفحه‌های ورود/ثبت‌نام: کاربر واردشده مستقیم به خانهٔ اپ می‌رود. */
export function useSignedInRedirect() {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeSession,
    getSession,
    getSessionServerSnapshot,
  );

  useEffect(() => {
    if (session) router.replace("/App");
  }, [session, router]);
}
