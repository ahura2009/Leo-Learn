import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Leo Lern — تمرین",
  description: "اپ تمرین انگلیسی لئو لرن",
};

/* رنگ نوار وضعیت گوشی همان زمینهٔ اپ؛ viewportFit برای حاشیهٔ امن
   گوشی‌های تمام‌صفحه (نوار بالا و اسکلهٔ پایین). */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#081528",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}
