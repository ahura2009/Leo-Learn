import { test } from "node:test";
import assert from "node:assert/strict";
import { lastSevenDays, longestStreak } from "./profile-stats.ts";

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d);

test("هفت روز، از قدیم به جدید و با امروز در آخر", () => {
  const cells = lastSevenDays([], at(2026, 11, 27));

  assert.equal(cells.length, 7);
  assert.equal(cells[6].key, "2026-11-27");
  assert.equal(cells[6].isToday, true);
  assert.equal(cells[0].key, "2026-11-21");
  assert.equal(cells[0].isToday, false);
});

test("نام روز هفته با تقویم ایرانی می‌خواند", () => {
  /* ۲۷ نوامبر ۲۰۲۶ جمعه است */
  const cells = lastSevenDays([], at(2026, 11, 27));
  assert.equal(cells[6].label, "جمعه");
  /* و شش روز قبل شنبه بوده */
  assert.equal(cells[0].label, "شنبه");
});

test("روزهای تمرین‌شده علامت می‌خورند", () => {
  const cells = lastSevenDays(["2026-11-25", "2026-11-27"], at(2026, 11, 27));
  assert.deepEqual(
    cells.filter((cell) => cell.practiced).map((cell) => cell.key),
    ["2026-11-25", "2026-11-27"],
  );
});

test("بهترین رکورد، بلندترین رشتهٔ پیوسته را می‌گیرد", () => {
  assert.equal(
    longestStreak(["2026-11-01", "2026-11-02", "2026-11-03", "2026-11-09"]),
    3,
  );
});

test("روز تکراری رکورد را بالا نمی‌برد و ترتیب ورودی مهم نیست", () => {
  assert.equal(longestStreak(["2026-11-02", "2026-11-01", "2026-11-01"]), 2);
});

test("فهرست خالی صفر می‌دهد", () => {
  assert.equal(longestStreak([]), 0);
});
