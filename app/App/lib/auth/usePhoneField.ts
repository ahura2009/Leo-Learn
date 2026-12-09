"use client";

import { useState } from "react";
import type { CountryCode } from "libphonenumber-js/min";
import {
  DEFAULT_COUNTRY,
  formatNational,
  normalizePhone,
} from "./phone";

/**
 * وضعیت فیلد موبایل: کشور، شمارهٔ ملی و نتیجهٔ اعتبارسنجی.
 * انتخاب کشور از فرم‌ها حذف شده؛ کشور با ایران شروع می‌شود و فقط اگر
 * کاربر شمارهٔ کامل بین‌المللی بچسباند عوض می‌شود.
 */
export function usePhoneField(initialNational = "") {
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [national, setNational] = useState(initialNational);

  return {
    country,
    national,
    setCountry,
    setNational,
    result: normalizePhone(national, country),
    display: formatNational(national, country),
  };
}
