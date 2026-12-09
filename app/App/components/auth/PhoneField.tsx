"use client";

import { useId } from "react";
import type { CountryCode } from "libphonenumber-js/min";
import {
  DEFAULT_COUNTRY,
  countryOption,
  digitsOnly,
  formatNational,
  phoneExample,
  splitInternational,
} from "../../lib/auth/phone";
import { CountryFlag } from "./CountryFlag";
import styles from "./auth.module.css";

/* یک فیلد واحد: در انتهای چپ، پرچم و پیش‌شمارهٔ ثابت (بدون انتخابگر)
   و بعد جداکننده و ورودی. شمارهٔ کاملِ چسبانده‌شده با + همچنان تجزیه می‌شود. */
export function PhoneField({
  country = DEFAULT_COUNTRY,
  national,
  onCountryChange,
  onNationalChange,
  error,
  disabled,
  autoFocus,
  label = "شمارهٔ موبایل",
}: {
  country?: CountryCode;
  national: string;
  onCountryChange?: (code: CountryCode) => void;
  onNationalChange: (national: string) => void;
  error?: string | null;
  disabled?: boolean;
  autoFocus?: boolean;
  label?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const prefix = countryOption(country);

  const handleChange = (raw: string) => {
    const trimmed = raw.trim();

    /* چسباندن شمارهٔ کامل با + یا 00 — کشور و پیش‌شماره جدا می‌شوند. */
    if (trimmed.startsWith("+") || trimmed.startsWith("00")) {
      const normalized = trimmed.startsWith("00")
        ? `+${trimmed.slice(2)}`
        : trimmed;
      const split = splitInternational(normalized);
      if (split) {
        onCountryChange?.(split.country);
        onNationalChange(split.national.slice(0, 15));
        return;
      }
    }

    onNationalChange(digitsOnly(trimmed).slice(0, 15));
  };

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div
        className={`${styles.phoneRow} ${error ? styles.phoneRowInvalid : ""}`}
      >
        <input
          id={id}
          className={`${styles.input} ${styles.phoneInput}`}
          value={formatNational(national, country)}
          onChange={(event) => handleChange(event.target.value)}
          placeholder={phoneExample(country)}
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
          <CountryFlag code={country} />
          <span dir="ltr">{prefix.dial}</span>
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
