import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import "./globals.css";

/* فونت‌ها با next/font/local بارگذاری می‌شوند تا Next خودش
   مسیرها را با basePath بسازد. اگر آدرس فونت را در CSS خام
   بگذاریم، روی GitHub Pages (زیر /Leo-Learn/) ۴۰۴ می‌شود. */

/* فقط وزن‌هایی که در CSS واقعاً استفاده می‌شوند و همه با woff2
   (همان گلیف‌ها، حدود یک‌سوم حجم TTF). هر وزنِ اضافه یک درخواست
   preload به بار اول اضافه می‌کند. */

/* دانا — تیترها. چهار وزن woff2 همان وزن‌هایی است که CSS
   می‌خواهد؛ ۶۰۰ از ۷۰۰ و ۹۰۰ از ۸۰۰ برداشته می‌شود. */
const dana = localFont({
  src: [
    { path: "./fonts/Dana-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Dana-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Dana-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Dana-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-dana",
  display: "swap",
});

/* وزیرمتن — متن اصلی. ۶۰۰ در رابط زیاد استفاده می‌شود، پس
   SemiBold هم لازم است؛ وگرنه مرورگر آن را از ۷۰۰ می‌سازد و
   وزن‌ها به هم می‌ریزند. */
const vazirmatn = localFont({
  src: [
    { path: "./fonts/Vazirmatn-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Vazirmatn-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Vazirmatn-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Vazirmatn-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: "Leo Lern — تمرین انگلیسی در موقعیت واقعی",
    template: "%s — Leo Lern",
  },
  description:
    "درس‌های کوتاه انگلیسی برای فارسی‌زبان‌ها: گوش کن، جمله بساز و با لئو گفت‌وگو کن. درس اول بدون ثبت‌نام.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE.name,
    url: "/",
    title: "Leo Lern — تمرین انگلیسی در موقعیت واقعی",
    description:
      "درس‌های کوتاه انگلیسی برای فارسی‌زبان‌ها: گوش کن، جمله بساز و با لئو گفت‌وگو کن. درس اول بدون ثبت‌نام.",
    images: [{ url: "/images/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leo Lern — تمرین انگلیسی در موقعیت واقعی",
    description:
      "درس‌های کوتاه انگلیسی برای فارسی‌زبان‌ها. درس اول بدون ثبت‌نام.",
    images: ["/images/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${dana.variable} ${vazirmatn.variable}`}>
        {children}
      </body>
    </html>
  );
}
