"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Reveal.module.css";

/* نسبتِ لازم از سطحِ عنصر که از آن به بعد «در دید» حساب می‌شود. پایین‌تر
   از این، عنصر دارد از قاب بیرون می‌رود (یا هنوز کامل نیامده) و محو است. */
const VISIBLE_RATIO = 0.22;

type RevealProps = {
  children: ReactNode;
  /** تأخیر به میلی‌ثانیه — برای پلکانی کردن فرزندان یک ردیف */
  delay?: number;
  /** کلاس اضافی برای چیدمان (grid، flex و…) */
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // اگر کاربر حرکت را کم کرده، بدون انیمیشن نشان بده
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        /* «در دید» یعنی به‌اندازهٔ کافی در قاب، نه فقط یک نوک.
           با isIntersecting تنها، محتوای بخشِ قبلی تا وقتی کامل از صفحه
           بیرون نرود روشن می‌ماند و از پشت هدرِ نیمه‌شفاف بیرون می‌زد. */
        setVisible(entry.intersectionRatio >= VISIBLE_RATIO);
      },
      {
        /* نوار هدر از دید کم می‌شود: محتوایی که زیرش می‌رود همان‌جا
           محو می‌شود و با اسکرول به بالا از همان‌جا ظاهر می‌شود. */
        rootMargin: "-76px 0px -10% 0px",
        threshold: [0, VISIBLE_RATIO, 0.5, 1],
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // visible === null یعنی هنوز اندازه‌گیری نشده: نامرئی بمان
  const state =
    visible === null ? "" : visible ? styles.visible : styles.hidden;

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${state} ${className ?? ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
