"use client";

import Link from "next/link";
import { useRequireProfile } from "../hooks/useRequireProfile";
import ui from "../components/Ui.module.css";
import styles from "./subscription.module.css";

/* اشتراک — مقصد دکمهٔ «بازطراحی برنامه».
   هنوز طرح اشتراکی نداریم؛ این صفحه فعلاً فقط جای همان مقصد است. */

export default function SubscriptionPage() {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <span className={ui.eyebrow}>اشتراک</span>
        <h1 className={styles.title}>بازطراحی برنامه</h1>
        <p className={styles.lead}>
          برنامهٔ شخصی‌ات از سطح، هدف‌ها، روز و ساعت تمرین و هدف روزانه ساخته
          می‌شود. با عوض شدن هر کدام، برنامه هم باید از نو چیده شود.
        </p>
      </header>

      <section className={styles.card}>
        <p className={styles.kicker}>به‌زودی</p>
        <p className={styles.text}>
          طرح‌های اشتراک و طراحی دوبارهٔ برنامه هنوز آماده نیستند.
        </p>
        <Link href="/App/profile" className={styles.back}>
          بازگشت به پروفایل
        </Link>
      </section>
    </div>
  );
}
