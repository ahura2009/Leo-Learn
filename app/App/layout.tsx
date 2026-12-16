import type { Metadata, Viewport } from "next";
import "./design-system.css";

export const metadata: Metadata = {
  title: "Leo Lern — تمرین",
  description: "اپ تمرین انگلیسی لئو لرن",
};

/* رنگ نوار وضعیت گوشی در تم تیره (پیش‌فرض)؛ اسکریپت آغازین در تم روشن
   آن را عوض می‌کند. viewportFit برای حاشیهٔ امن گوشی‌های تمام‌صفحه. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a1425",
};

/* پیش از اولین رنگ‌آمیزی صفحه اجرا می‌شود تا تم ذخیره‌شدهٔ کاربر بدون
   پرش اعمال شود: نبودِ مقدار یعنی تم تیره (پیش‌فرض). */
const themeInit = `(function(){try{var t=localStorage.getItem("leo-learn:theme");var m=t==="light"?"light":"dark";document.documentElement.dataset.theme=m;var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",m==="light"?"#f7f9fc":"#0a1425");}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      {children}
    </>
  );
}
