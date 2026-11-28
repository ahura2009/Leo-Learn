import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyProgress, normalizeProgress } from "./progress.ts";

const word = { fa: "لاته", seen: 2, lastSeenAt: "2026-11-20T10:00:00.000Z" };

test("دادهٔ نسخهٔ ۲ بدون از دست رفتن چیزی به ۳ می‌رود", () => {
  const migrated = normalizeProgress({
    version: 2,
    scenarios: {
      "cafe-order": {
        stepIndex: 3,
        chooseAnswers: { 1: 0 },
        buildAnswer: {},
        turns: [],
        startedAt: "2026-11-01T10:00:00.000Z",
      },
    },
    words: { latte: word },
    days: ["2026-11-20"],
    streak: 1,
  });

  assert.ok(migrated);
  assert.equal(migrated.version, 3);
  assert.equal(migrated.scenarios["cafe-order"].stepIndex, 3);
  assert.equal(migrated.words.latte.seen, 2);
  assert.deepEqual(migrated.days, ["2026-11-20"]);
  assert.equal(migrated.scenarios["cafe-order"].mistakes, undefined);
});

test("خطاهای ثبت‌شده سالم می‌مانند و خطاهای ناقص دور ریخته می‌شوند", () => {
  const migrated = normalizeProgress({
    version: 3,
    scenarios: {
      "cafe-order": {
        stepIndex: 0,
        chooseAnswers: {},
        buildAnswer: {},
        turns: [],
        startedAt: "2026-11-01T10:00:00.000Z",
        mistakes: {
          "1": {
            stepIndex: 1,
            at: "2026-11-20T10:00:00.000Z",
            misses: 2,
            dueAt: "2026-11-23T10:00:00.000Z",
          },
          "3:0": {
            stepIndex: 3,
            turnIndex: 0,
            at: "2026-11-20T10:00:00.000Z",
            misses: 1,
            dueAt: "2026-11-21T10:00:00.000Z",
          },
          broken: { at: "x", dueAt: "y" },
        },
      },
    },
    words: {},
    days: [],
    streak: 0,
  });

  assert.ok(migrated);
  const mistakes = migrated.scenarios["cafe-order"].mistakes;
  assert.equal(mistakes?.["1"].misses, 2);
  assert.equal(mistakes?.["3:0"].turnIndex, 0);
  assert.equal(mistakes?.broken, undefined);
});

test("دادهٔ بی‌نسخه یا خراب نادیده گرفته می‌شود", () => {
  assert.equal(normalizeProgress(null), null);
  assert.equal(normalizeProgress("x"), null);
  assert.equal(normalizeProgress({ profile: { name: "Leo" } }), null);
});

test("پیشرفت خالی همیشه نسخهٔ روز است", () => {
  assert.equal(emptyProgress().version, 3);
});
