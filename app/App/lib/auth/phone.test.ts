import assert from "node:assert/strict";
import { test } from "node:test";
import {
  digitsOnly,
  formatNational,
  maskPhone,
  nationalFromInput,
  normalizePhone,
  toLatinDigits,
} from "./phone.ts";

test("شمارهٔ ملی ۱۰ رقمی به E.164 تبدیل می‌شود", () => {
  const result = normalizePhone("912 345 6789");
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.e164, "+989123456789");
    assert.equal(result.national, "9123456789");
  }
});

test("شمارهٔ با صفر ابتدایی، +98 و 0098 یکسان می‌شوند", () => {
  for (const input of ["09123456789", "+98 912 345 6789", "00989123456789", "989123456789"]) {
    const result = normalizePhone(input);
    assert.equal(result.ok, true, input);
    if (result.ok) assert.equal(result.e164, "+989123456789", input);
  }
});

test("ارقام فارسی پذیرفته و به لاتین تبدیل می‌شوند", () => {
  assert.equal(toLatinDigits("۰۹۱۲۳۴۵۶۷۸۹"), "09123456789");
  assert.equal(digitsOnly("۰۹۱۲-۳۴۵"), "0912345");

  const result = normalizePhone("۰۹۱۲۳۴۵۶۷۸۹");
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.e164, "+989123456789");
});

test("شمارهٔ خالی، کوتاه یا نامعتبر رد می‌شود", () => {
  assert.deepEqual(normalizePhone(""), { ok: false, error: "empty" });
  assert.equal(normalizePhone("0912").ok, false);
  assert.equal(normalizePhone("0000000000").ok, false);
  assert.equal(normalizePhone("8123456789").ok, false);
  assert.equal(normalizePhone("912345678").ok, false);
});

test("ورودی خام به ۱۰ رقم ملی بدون صفر و پیش‌شماره می‌رسد", () => {
  assert.equal(nationalFromInput("09123456789"), "9123456789");
  assert.equal(nationalFromInput("+98 912 345 6789"), "9123456789");
  assert.equal(nationalFromInput("00989123456789"), "9123456789");
  assert.equal(nationalFromInput("912 345 6789"), "9123456789");
});

test("نمایش و ماسک شماره", () => {
  assert.equal(formatNational("9123456789"), "912 345 6789");
  assert.equal(formatNational("09123456789"), "912 345 6789");
  assert.equal(formatNational("9123"), "912 3");
  assert.equal(maskPhone("+989123456789"), "+98 912 ••• 89");
});
