import type { Metadata } from "next";
import Link from "next/link";
import { getScenario } from "@/app/App/lib/scenarios";
import { SITE } from "@/lib/site";
import { DemoRunner } from "./DemoRunner";
import styles from "./demo.module.css";

export const metadata: Metadata = {
  title: `درس نمایشی — ${SITE.name}`,
  description:
    "درس سفارش در کافه را بدون ثبت‌نام امتحان کن: گوش کن، انتخاب کن، جمله بساز و با لئو گفت‌وگو کن.",
  robots: { index: false },
};

export default function DemoPage() {
  const scenario = getScenario("cafe-order");

  if (!scenario) {
    return (
      <main className={styles.fallback}>
        <p>درس نمایشی در دسترس نیست.</p>
        <Link href="/">بازگشت به صفحهٔ اصلی</Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <DemoRunner scenario={scenario} />
    </main>
  );
}
