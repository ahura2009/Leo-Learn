import test from "node:test";
import assert from "node:assert/strict";
import {
  awardXp,
  buildLeaderboard,
  createLeagueState,
  dismissPending,
  formatPeriodRange,
  LEAGUES,
  leagueById,
  nextLeague,
  parseLeagueState,
  periodFor,
  periodFromId,
  prevLeague,
  remainingLabel,
  selectPower,
  settleLeague,
  standingFor,
  weeklyXpOf,
  zoneOf,
  DAILY_XP_CAP,
  type LeagueState,
} from "./league.ts";

/* یک دوشنبهٔ معلوم: ۲۰۲۶-۱۲-۱۴ ۰۰:۰۰ UTC */
const MON = Date.UTC(2026, 11, 14, 0, 0, 0);
const DAY = 24 * 3600 * 1000;

test("نُه لیگ به ترتیب و با قوانین درست", () => {
  assert.equal(LEAGUES.length, 9);
  assert.deepEqual(
    LEAGUES.map((l) => l.latin),
    ["Rookie", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Ruby", "Diamond", "Eternals"],
  );
  assert.deepEqual(LEAGUES.map((l) => l.tier), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(leagueById("rookie").demote, 5);
  assert.equal(leagueById("eternals").promote, 0);
  assert.equal(nextLeague("diamond")!.id, "eternals");
  assert.equal(nextLeague("eternals"), null);
  assert.equal(prevLeague("rookie"), null);
  for (let i = 1; i < LEAGUES.length; i++) {
    assert.ok(LEAGUES[i].xpRange[0] > LEAGUES[i - 1].xpRange[0], "سختی رقبا باید صعودی باشد");
  }
});

test("دورهٔ هفتگی از دوشنبهٔ ۰۰:۰۰ UTC شروع می‌شود", () => {
  const p = periodFor(MON + 3 * DAY + 5 * 3600 * 1000); // پنجشنبه
  assert.equal(p.start, MON);
  assert.equal(p.end, MON + 7 * DAY);
  assert.equal(p.id, "wk-2026-12-14");
  assert.equal(periodFor(MON - 1).start, MON - 7 * DAY);
  assert.equal(periodFor(MON + 7 * DAY).id, "wk-2026-12-21");
  const parsed = periodFromId(p.id);
  assert.deepEqual(parsed, p);
  assert.equal(periodFromId("wk-2026-02-31"), null);
  assert.equal(periodFromId("bad"), null);
});

test("نمایش زمان و بازهٔ دوره", () => {
  assert.match(formatPeriodRange({ id: "x", start: MON, end: MON + 7 * DAY }), /تا/);
  assert.ok(remainingLabel(2 * DAY + 3 * 3600 * 1000).includes("روز"));
  assert.ok(remainingLabel(3 * 3600 * 1000 + 5 * 60000).includes("ساعت"));
  assert.ok(remainingLabel(4 * 60000).includes("دقیقه"));
});

test("جدول: ۳۰ نفر، رقیب قطعی، XP صعودی و در بازهٔ لیگ", () => {
  const period = periodFor(MON);
  for (const def of LEAGUES) {
    const a = buildLeaderboard(period, def.id, { name: "آهورا", xp: 40 }, MON + 2 * DAY);
    const b = buildLeaderboard(period, def.id, { name: "آهورا", xp: 40 }, MON + 2 * DAY);
    assert.deepEqual(a, b, "ساخت جدول باید قطعی باشد");
    assert.equal(a.length, def.cohort);
    assert.equal(a.filter((r) => r.isYou).length, 1);
    assert.deepEqual(
      a.map((r) => r.rank),
      Array.from({ length: def.cohort }, (_, i) => i + 1),
    );
    // مرتب بودن بر اساس XP
    for (let i = 1; i < a.length; i++) assert.ok(a[i - 1].xp >= a[i].xp);
    // اسم رقیب‌ها یکتا
    const names = a.filter((r) => !r.isYou).map((r) => r.name);
    assert.equal(new Set(names).size, names.length);

    const start = buildLeaderboard(period, def.id, { name: "آهورا", xp: 40 }, MON);
    const mid = buildLeaderboard(period, def.id, { name: "آهورا", xp: 40 }, MON + 4 * DAY);
    const end = buildLeaderboard(period, def.id, { name: "آهورا", xp: 40 }, period.end);
    const rival = (rows: typeof start) => rows.filter((r) => !r.isYou).map((r) => r.xp);
    const r0 = rival(start);
    const r1 = rival(mid);
    const r2 = rival(end);
    for (let i = 0; i < r0.length; i++) {
      assert.equal(r0[i], 0, "اول هفته رقیب‌ها صفرند");
      assert.ok(r1[i] >= r0[i] && r2[i] >= r1[i], "XP رقیب فقط بالا می‌رود");
      assert.ok(r2[i] >= def.xpRange[0] * 0.9 && r2[i] <= def.xpRange[1], "هدف رقیب در بازهٔ لیگ");
    }
  }
});

test("رتبه‌بندی و منطقه‌ها", () => {
  const period = periodFor(MON);
  const rows = buildLeaderboard(period, "gold", { name: "آهورا", xp: 999999 }, MON + DAY);
  assert.equal(rows[0].isYou, true);
  assert.equal(rows[0].rank, 1);
  assert.equal(zoneOf(leagueById("gold"), 1), "promote");
  assert.equal(zoneOf(leagueById("gold"), 10), "promote");
  assert.equal(zoneOf(leagueById("gold"), 11), "safe");
  assert.equal(zoneOf(leagueById("gold"), 25), "safe");
  assert.equal(zoneOf(leagueById("gold"), 26), "demote");
  assert.equal(zoneOf(leagueById("rookie"), 30), "demote");
  assert.equal(zoneOf(leagueById("eternals"), 10), "champion");
  assert.equal(zoneOf(leagueById("eternals"), 11), "safe");
  assert.equal(zoneOf(leagueById("eternals"), 20), "safe");
  assert.equal(zoneOf(leagueById("eternals"), 27), "demote");
});

test("اعتبارسنجی XP: مبلغ، نوع، سرعت، سقف روزانه، تکرار، عقب‌رفتن ساعت", () => {
  const s0 = createLeagueState("آهورا", MON + DAY);
  // درس ۴ (اهل کجایی؟) جایزه‌اش ۱۵ است
  assert.equal(awardXp(s0, { amount: 99, source: "lesson", lessonNumber: 4, at: MON + DAY }).rejected, "amount");
  assert.equal(awardXp(s0, { amount: 15, source: "special", lessonNumber: 4, at: MON + DAY }).rejected, "source-mismatch");
  assert.equal(awardXp(s0, { amount: 15, source: "lesson", lessonNumber: 99, at: MON + DAY }).rejected, "unknown-lesson");

  const ok = awardXp(s0, { amount: 15, source: "lesson", lessonNumber: 4, at: MON + DAY });
  assert.equal(ok.rejected, null);
  assert.equal(ok.granted, 15);
  assert.equal(weeklyXpOf(ok.state), 15);

  assert.equal(
    awardXp(ok.state, { amount: 15, source: "lesson", lessonNumber: 4, at: MON + DAY + 500 }).rejected,
    "too-fast",
  );
  assert.equal(
    awardXp(ok.state, { amount: 15, source: "lesson", lessonNumber: 4, at: MON + DAY - 1000 }).rejected,
    "clock",
  );

  // تکرار یک درس بیش از پنج بار در روز رد می‌شود
  let s = ok.state;
  let t = MON + DAY;
  for (let i = 0; i < 4; i++) {
    t += 2000;
    const r = awardXp(s, { amount: 15, source: "lesson", lessonNumber: 4, at: t });
    assert.equal(r.rejected, null, `تکرار ${i + 2}`);
    s = r.state;
  }
  t += 2000;
  assert.equal(awardXp(s, { amount: 15, source: "lesson", lessonNumber: 4, at: t }).rejected, "repeat-limit");

  // سقف روزانهٔ ۴۰۰: با تکرار درس‌ها در یک روز، جمع روز از سقف رد نمی‌شود
  let full: LeagueState = createLeagueState("آهورا", MON);
  let when = MON + DAY;
  let total = 0;
  const plan: [number, number][] = [
    [1, 15], [2, 15], [3, 15], [4, 15], [5, 10], [10, 25], [9, 20], [8, 15], [7, 15], [6, 15],
    [1, 15], [2, 15], [3, 15], [4, 15], [5, 10], [10, 25], [9, 20], [8, 15], [7, 15], [6, 15],
    [1, 15], [2, 15], [3, 15], [4, 15], [5, 10], [10, 25], [9, 20], [8, 15], [7, 15], [6, 15],
  ];
  let hitCap = false;
  for (const [n, xp] of plan) {
    when += 2000;
    const r = awardXp(full, { amount: xp, source: n === 9 ? "special" : "lesson", lessonNumber: n, at: when });
    if (r.rejected === "daily-cap") { hitCap = true; continue; }
    if (r.rejected === "repeat-limit") continue;
    assert.equal(r.rejected, null);
    total += r.granted;
    full = r.state;
  }
  assert.ok(hitCap, "سقف روزانه باید فعال شود");
  assert.ok(total <= DAILY_XP_CAP);
  assert.ok(total > DAILY_XP_CAP - 25);
});

test("ارتقا و سقوط در پایان هفته", () => {
  // کاربر با XP خیلی زیاد → رتبهٔ ۱ در طلا → ارتقا به پلاتینیوم
  const period = periodFor(MON);
  const base = createLeagueState("آهورا", MON + 1000);
  // از راه واقعی: در لیگ طلا هفته را با رتبهٔ اول تمام کن
  const s: LeagueState = { ...base, leagueId: "gold" };
  const res = settleLeague(
    { ...s, ledger: [{ id: 1, at: MON + DAY, periodId: period.id, amount: 480, source: "lesson", lesson: 4 }] },
    period.end + 1000,
  );
  assert.equal(res.pending!.outcome, "promoted");
  assert.equal(res.leagueId, "platinum");
  assert.equal(res.pending!.nextLeagueId, "platinum");
  assert.equal(res.periodId, periodFor(period.end).id);
  assert.equal(weeklyXpOf(res), 0, "هفتهٔ تازه با صفر شروع می‌شود");
});

test("سقوط از طلا با XP صفر و مصونیت تازه‌کار", () => {
  const period = periodFor(MON);
  const base = createLeagueState("آهورا", MON + 1000);
  const gold: LeagueState = { ...base, leagueId: "gold" };
  const res = settleLeague(gold, period.end + 500);
  assert.equal(res.pending!.outcome, "demoted");
  assert.equal(res.leagueId, "silver");

  const rookie: LeagueState = { ...base, leagueId: "rookie" };
  const r2 = settleLeague(rookie, period.end + 500);
  assert.equal(r2.pending!.outcome, "stayed");
  assert.equal(r2.leagueId, "rookie");
});

test("جاودانان: قهرمانی، سپر، هدیه و ضریب", () => {
  const period = periodFor(MON);
  const base = createLeagueState("آهورا", MON + 1000);

  // سقوط از جاودانان بدون قدرت
  const losing: LeagueState = { ...base, leagueId: "eternals" };
  const demoted = settleLeague(losing, period.end + 1000);
  assert.equal(demoted.pending!.outcome, "demoted");
  assert.equal(demoted.leagueId, "diamond");

  // با سپر جاودان: می‌ماند
  const shield: LeagueState = { ...base, leagueId: "eternals", power: "shield", powerPeriod: period.id };
  const protectedS = settleLeague(shield, period.end + 1000);
  assert.equal(protectedS.pending!.outcome, "protected");
  assert.equal(protectedS.leagueId, "eternals");

  // قدرت فقط در جاودانان فعال است
  const limited: LeagueState = { ...base, leagueId: "diamond", power: "shield", powerPeriod: period.id };
  assert.equal(selectPower(limited, "gift", MON + 5 * DAY).ok, false);
  assert.equal(selectPower(limited, "shield", MON + 5 * DAY).reason, "not-eternals");

  // ضریب طلایی: ۱۰٪ بیشتر روی XP درس
  const boosted: LeagueState = { ...base, leagueId: "eternals", power: "boost", powerPeriod: period.id };
  const a = awardXp(boosted, { amount: 15, source: "lesson", lessonNumber: 4, at: MON + DAY });
  assert.equal(a.rejected, null);
  assert.equal(a.granted, 17, "۱۵ + ۱۰٪ ≈ ۱۷");
  assert.equal(weeklyXpOf(a.state), 17);

  // هدیهٔ هفتگی: دورهٔ بعد با ۱۰۰ XP شروع می‌شود (اگر در جاودانان بماند)
  const gifted: LeagueState = { ...base, leagueId: "eternals", power: "gift", powerPeriod: period.id };
  // با XP بالا در منطقهٔ قهرمانی بماند
  const withXp: LeagueState = {
    ...gifted,
    ledger: [{ id: 1, at: MON + DAY, periodId: period.id, amount: 9000, source: "lesson", lesson: 4 }],
  };
  const next = settleLeague(withXp, period.end + 1000);
  assert.equal(next.pending!.outcome, "champion");
  assert.ok(next.ledger.some((e) => e.periodId === next.periodId && e.source === "gift" && e.amount === 100));
  assert.equal(weeklyXpOf(next), 100);
});

test("انتخاب قدرت: فقط یکی، و قفل تا پایان هفته", () => {
  const period = periodFor(MON);
  const base: LeagueState = { ...createLeagueState("آهورا", MON + 1000), leagueId: "eternals" };
  const r1 = selectPower(base, "shield", MON + DAY);
  assert.equal(r1.ok, true);
  assert.equal(r1.state.power, "shield");
  const r2 = selectPower(r1.state, "boost", MON + 2 * DAY);
  assert.equal(r2.ok, false);
  assert.equal(r2.reason, "locked-this-week");
  assert.equal(r2.state.power, "shield");
  // هفتهٔ بعد می‌تواند عوض کند
  const r3 = selectPower(r2.state, "boost", period.end + 1000);
  assert.equal(r3.ok, true);
  assert.equal(r3.state.power, "boost");
});

test("تسویهٔ چند هفتهٔ عقب‌افتاده و پاک شدن پیام با dismiss", () => {
  const base = createLeagueState("آهورا", MON + 1000);
  const later = settleLeague(base, MON + 3 * 7 * DAY + 500);
  assert.equal(later.history.length, 3);
  assert.equal(later.periodId, periodFor(MON + 3 * 7 * DAY + 500).id);
  assert.ok(later.pending);
  const cleared = dismissPending(later);
  assert.equal(cleared.pending, null);
  assert.equal(cleared.history.length, 3);
});

test("standingFor و اعتبارسنجی دادهٔ ذخیره‌شده", () => {
  const s0 = createLeagueState("آهورا", MON + 1000);
  const s1 = awardXp(s0, { amount: 15, source: "lesson", lessonNumber: 4, at: MON + 2000 }).state;
  const st = standingFor(s1, MON + 2000);
  assert.equal(st.weeklyXp, 15);
  assert.equal(st.me.xp, 15);
  assert.equal(st.league.id, "rookie");
  assert.equal(st.next!.id, "bronze");

  const raw = JSON.parse(JSON.stringify(s1));
  const parsed = parseLeagueState(raw);
  assert.deepEqual(parsed, s1);
  assert.equal(parseLeagueState({ ...raw, version: 2 }), null);
  assert.equal(parseLeagueState({ ...raw, leagueId: "mythic" }), null);
  assert.equal(parseLeagueState({ ...raw, ledger: [{ id: 1, at: 1, periodId: "x", amount: -5, source: "lesson" }] }), null);
  assert.equal(parseLeagueState(null), null);
});
