import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/layout/PublicPage";
import { SITE, hasSupportChannel, telegramHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "پشتیبانی — Leo Lern",
  description: "راه تماس با پشتیبانی لئو لرن و کارهایی که خودت می‌توانی انجام دهی.",
};

export default function SupportPage() {
  const { telegram, email } = SITE.support;
  const hasChannel = hasSupportChannel();

  return (
    <PublicPage
      title="پشتیبانی"
      lead="برای حساب، پرداخت، خطای اپ یا پیشنهاد — از راه‌های زیر."
      updated="آخرین به‌روزرسانی: آذر ۱۴۰۵"
    >
      <h2>راه تماس</h2>

      {hasChannel ? (
        <ul>
          {telegram ? (
            <li>
              تلگرام:{" "}
              <a href={telegramHref(telegram)} dir="ltr">
                {telegram}
              </a>
            </li>
          ) : null}
          {email ? (
            <li>
              ایمیل:{" "}
              <a href={`mailto:${email}`} dir="ltr">
                {email}
              </a>
            </li>
          ) : null}
        </ul>
      ) : (
        <p>
          کانال رسمی پشتیبانی هنوز باز نشده است. تا آن موقع، همین صفحه تنها
          مرجع وضعیت است و هیچ نشانی دیگری را رسمی نمی‌دانیم. همین‌که کانال
          باز شود، نشانی‌اش اینجا و در فوتر می‌آید.
        </p>
      )}

      <h2>کارهایی که خودت می‌توانی انجام دهی</h2>
      <ul>
        <li>
          <strong>پاک کردن پیشرفت:</strong> در اپ، صفحهٔ پروفایل، دکمهٔ «پاک
          کردن پیشرفت».
        </li>
        <li>
          <strong>خروج از حساب:</strong> در اپ، صفحهٔ تنظیمات.
        </li>
        <li>
          <strong>اگر صدا پخش نمی‌شود:</strong> صدا با موتور مرورگر پخش
          می‌شود؛ مرورگر را به‌روز کن و صدای تب را باز کن.
        </li>
      </ul>

      <h2>حذف حساب</h2>
      <p>
        برای حذف کامل حساب و داده‌های سرور، از راه تماس بالا پیام بده. شمارهٔ
        موبایل حسابت را بنویس تا پیدا شود.
      </p>

      <h2>داده و قوانین</h2>
      <p>
        جزئیات در <Link href="/privacy">حریم خصوصی</Link> و{" "}
        <Link href="/rules">قوانین استفاده</Link> آمده است.
      </p>
    </PublicPage>
  );
}
