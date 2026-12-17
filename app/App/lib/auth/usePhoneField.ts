"use client";

import { useState } from "react";
import { formatNational, nationalFromInput, normalizePhone } from "./phone";

/** وضعیت فیلد موبایل: شمارهٔ ملی، نمایش فرمت‌شده و نتیجهٔ اعتبارسنجی.
    کشور ثابت ایران است؛ اگر کاربر شمارهٔ کامل با +98 یا ۰۹ بچسباند،
    خودِ شماره به شکل ملی ۱۰ رقمی درمی‌آید. */
export function usePhoneField(initialNational = "") {
  const [national, setNational] = useState(initialNational);

  return {
    national,
    setNational: (value: string) => setNational(nationalFromInput(value)),
    result: normalizePhone(national),
    display: formatNational(national),
  };
}
