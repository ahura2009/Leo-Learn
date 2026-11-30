import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* فونت‌ها با next/font/local بارگذاری می‌شوند تا Next خودش
   مسیرها را با basePath بسازد. اگر آدرس فونت را در CSS خام
   بگذاریم، روی GitHub Pages (زیر /Leo-Learn/) ۴۰۴ می‌شود. */

/* فقط وزن‌هایی که در CSS واقعاً استفاده می‌شوند و همه با woff2
   (همان گلیف‌ها، حدود یک‌سوم حجم TTF). هر وزنِ اضافه یک درخواست
   preload به بار اول اضافه می‌کند. */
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

const iranYekan = localFont({
  src: [
    { path: "./fonts/IRANYekanRegular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IRANYekanMedium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IRANYekanBold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-iran-yekan",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leo Learn",
  description: "همراه هوشمند یادگیری زبان انگلیسی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${dana.variable} ${iranYekan.variable}`}>
        {children}
      </body>
    </html>
  );
}
