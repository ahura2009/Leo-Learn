"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./auth.module.css";

export function SubmitButton({
  children,
  pending,
  disabled,
}: {
  children: ReactNode;
  pending: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      className={styles.submit}
      disabled={pending || disabled}
      aria-busy={pending}
    >
      {pending ? <span className={styles.spinner} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

/** دکمهٔ کوچک بازگشت بالای فرم‌های احراز هویت.
    مقصد پیش‌فرض صفحهٔ اصلی است؛ در RTL فلش به راست اشاره می‌کند. */
export function BackLink({
  href = "/",
  label = "بازگشت",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <Link href={href} className={styles.backLink}>
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18l6-6-6-6" />
      </svg>
      {label}
    </Link>
  );
}

/** شمارش معکوس ارسال دوباره — با زمان مطلق تا رفرش صفحه هم درست بماند. */
export function useCountdown(targetAt: number | null): number {
  const [now, setNow] = useState(() => Date.now());
  const absent = targetAt === null;

  useEffect(() => {
    if (absent) return;

    /* به‌روزرسانی اولیه در تیک صفر، نه در بدنهٔ خود effect. */
    const immediate = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearTimeout(immediate);
      window.clearInterval(timer);
    };
  }, [targetAt, absent]);

  if (targetAt === null) return 0;
  return Math.max(0, Math.ceil((targetAt - now) / 1000));
}

export function TermsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.modalBackdrop}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-title"
      >
        <div className={styles.modalHead}>
          <h2 id="terms-title" className={styles.modalTitle}>
            قوانین و شرایط
          </h2>
          <button
            ref={closeRef}
            type="button"
            className={styles.modalClose}
            onClick={onClose}
            aria-label="بستن"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <ul className={styles.modalList}>
          <li>
            شمارهٔ موبایلت فقط برای ورود، تأیید هویت و اطلاع‌رسانی‌های ضروری
            حساب استفاده می‌شود.
          </li>
          <li>
            ثبت‌نام بدون رمز عبور است و هویت با کد تأیید سنجیده می‌شود؛ تا
            زمانی که از مسیر «فراموشی رمز» رمز نگذاری، رمزی از تو ذخیره
            نمی‌شود.
          </li>
          <li>
            کد تأیید فقط چند دقیقه اعتبار دارد و تعداد تلاش برای واردکردن آن
            محدود است.
          </li>
          <li>
            در این نسخهٔ آزمایشی حساب، نشست و پیشرفت تمرین‌ها فقط روی همین
            مرورگر نگه داشته می‌شود و با پاک‌کردن دادهٔ مرورگر از بین می‌رود.
          </li>
          <li>
            برای حذف حساب یا هر پرسشی دربارهٔ داده‌هایت می‌توانی با پشتیبانی
            Leo Lern در تماس باشی.
          </li>
        </ul>
      </div>
    </div>
  );
}
