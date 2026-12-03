"use client";

import { Invite } from "@/components/sections/Invite";
import { useRequireProfile } from "./hooks/useRequireProfile";
import ui from "./components/Ui.module.css";

/* صفحهٔ امروز — فقط یک دعوت به فلش‌کارت‌ها و گرامر. */
export default function TodayPage() {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return <Invite />;
}
