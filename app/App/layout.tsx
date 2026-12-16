import type { Metadata, Viewport } from "next";
import "./design-system.css";

export const metadata: Metadata = {
  title: "Leo Lern — تمرین",
  description: "اپ تمرین انگلیسی لئو لرن",
};

/* رنگ نوار وضعیت گوشی همان پس‌زمینهٔ روشن اپ؛ viewportFit برای حاشیهٔ
   امن گوشی‌های تمام‌صفحه (نوار بالا و اسکلهٔ پایین). */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f9fc",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}
