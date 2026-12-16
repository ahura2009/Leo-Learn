import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import "./globals.css";
import "./design-system.css";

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

/* رنگ نوار وضعیت مرورگر در تم تیره (پیش‌فرض)؛ اسکریپت آغازین در تم
   روشن آن را عوض می‌کند. برای همهٔ صفحه‌ها (اپ، لندینگ، صفحه‌های عمومی). */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070c18",
};

/* پیش از اولین رنگ‌آمیزی اجرا می‌شود تا تم ذخیره‌شدهٔ کاربر بدون پرش
   اعمال شود: نبودِ مقدار یعنی تم تیره (پیش‌فرض). رنگ نوار وضعیت برای
   اپ با لندینگ فرق دارد و از روی مسیر تعیین می‌شود. */
const themeInit = `(function(){try{var t=localStorage.getItem("leo-learn:theme");var m=t==="light"?"light":"dark";document.documentElement.dataset.theme=m;var meta=document.querySelector('meta[name="theme-color"]');if(meta){var app=location.pathname.indexOf("/App")>-1;var d=app?"#171717":"#070c18";var l=app?"#f7f7f7":"#f7f9fc";meta.setAttribute("content",m==="light"?l:d);}}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* اسکریپت آغازینِ تم، data-theme را پیش از hydration روی <html> می‌گذارد؛
       suppressHydrationWarning همین تفاوت عمدی را از هشدار React کنار می‌گذارد. */
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${dana.variable} ${vazirmatn.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}
