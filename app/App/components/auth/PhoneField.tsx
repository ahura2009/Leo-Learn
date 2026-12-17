"use client";

import { useId } from "react";
import {
  DIAL_CODE,
  formatNational,
  nationalFromInput,
  phoneExample,
} from "../../lib/auth/phone";
import styles from "./auth.module.css";

/* یک فیلد واحد: در انتهای چپ، پیش‌شمارهٔ ثابت +98 (بدون انتخابگر و
   بدون پرچم) و بعد جداکننده و ورودی. شمارهٔ کاملِ چسبانده‌شده با +98،
   0098 یا ۰۹ هم به همان شمارهٔ ملی ۱۰ رقمی تبدیل می‌شود. */
export function PhoneField({
  national,
  onNationalChange,
  error,
  disabled,
  autoFocus,
  label = "شمارهٔ موبایل",
}: {
  national: string;
  onNationalChange: (national: string) => void;
  error?: string | null;
  disabled?: boolean;
  autoFocus?: boolean;
  label?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div className={`${styles.phoneRow} ${error ? styles.phoneRowInvalid : ""}`}>
        <input
          id={id}
          className={`${styles.input} ${styles.phoneInput}`}
          value={formatNational(national)}
          onChange={(event) => onNationalChange(nationalFromInput(event.target.value))}
          placeholder={phoneExample()}
          dir="ltr"
          inputMode="tel"
          type="tel"
          autoComplete="tel-national"
          autoFocus={autoFocus}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          maxLength={22}
        />
        <span className={styles.phoneDivider} aria-hidden="true" />
        <span className={styles.phonePrefix}>
          <span dir="ltr">{DIAL_CODE}</span>
        </span>
      </div>

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
