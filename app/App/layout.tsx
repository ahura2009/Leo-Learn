import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Leo Lern — تمرین",
  description: "اپ تمرین انگلیسی لئو لرن",
};

/* رنگ نوار وضعیت مرورگر در تم تیرهٔ اپ — هم‌رنگ پس‌زمینهٔ #171717 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#171717",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}
