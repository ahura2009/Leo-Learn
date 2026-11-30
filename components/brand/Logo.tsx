import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import styles from "./Logo.module.css";

/* لوگوی رسمی برند (Leo Lern) — PNG با پس‌زمینهٔ شفاف.
   ارتفاع با متغیر --logo-height از فایل CSS هر بخش تنظیم می‌شود،
   چون لوگو دو خطی است و در هر جا اندازهٔ خودش را می‌خواهد.
   alt عمداً متن برند است تا در جایی که متن کنار لوگو نیست،
   صفحه‌خوان نام برند را بخواند. */

const LOGO_WIDTH = 462;
const LOGO_HEIGHT = 357;

export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={assetPath("/images/leo-logo.png")}
      alt="Leo Learn"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      /* ارتفاع لوگو در همهٔ جاها بین ۳۸ تا ۶۲ پیکسل است (عرض ~۵۰ تا ۸۰)؛
         بدون این، مرورگر نسخهٔ ۶۴۰ پیکسلی را برای لوگوی کوچک می‌گیرد. */
      sizes="80px"
      priority={priority}
      className={className ? `${styles.logo} ${className}` : styles.logo}
    />
  );
}
