"use client";

import styles from "./auth.module.css";

/* پرچم کوچک کشور — رسم درون‌خطی، بدون CDN.
   قبلاً از flagcdn می‌آمد؛ در ایران (و در بیلد آفلاین) بارگذاری نمی‌شد و
   جای پرچم یک قاب خالی می‌ماند. حالا فقط پرچم ایران رسم می‌شود و برای
   هر کد دیگری یک نشان سادهٔ دوحرفی. */

export function CountryFlag({ code }: { code: string }) {
  if (code.toLowerCase() === "ir") {
    return (
      <svg
        className={styles.countryFlag}
        width={20}
        height={15}
        viewBox="0 0 20 15"
        aria-hidden="true"
      >
        <rect width="20" height="5" fill="#239f40" />
        <rect y="5" width="20" height="5" fill="#ffffff" />
        <rect y="10" width="20" height="5" fill="#da0000" />
      </svg>
    );
  }

  return (
    <span className={styles.countryFlagFallback} aria-hidden="true">
      {code.toUpperCase()}
    </span>
  );
}
