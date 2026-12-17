import test from "node:test";
import assert from "node:assert/strict";
import {
  GEM_PACKS,
  STORE_ITEMS,
  countdownLabel,
  itemById,
  packBonusPercent,
  packTomanPerGem,
  packTotal,
  shortfallText,
  RARITY,
} from "./store-catalog.ts";
import {
  collectionProgress,
  createStoreState,
  creditPack,
  itemStatus,
  ownsItem,
  parseStoreState,
  purchaseItem,
  STORE_INITIAL_GEMS,
} from "./store-state.ts";

test("وضعیت اولیه: جم برابر جم فعلی اپ و آیتم‌های رایگان در کلکسیون", () => {
  const state = createStoreState();
  assert.equal(state.gems, STORE_INITIAL_GEMS);
  for (const item of STORE_ITEMS) {
    assert.equal(ownsItem(state, item.id), Boolean(item.ownedByDefault), item.id);
  }
  assert.equal(collectionProgress(state).total, STORE_ITEMS.length);
  assert.equal(collectionProgress(state).owned, state.owned.length);
});

test("شناسه‌های کاتالوگ یکتا هستند", () => {
  const ids = STORE_ITEMS.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("قیمت‌ها: رایگان‌ها صفر و بقیه مثبت و سازگار با سطح کمیابی", () => {
  for (const item of STORE_ITEMS) {
    if (item.rarity === "free") {
      assert.equal(item.price, 0, item.id);
      assert.ok(item.ownedByDefault, `${item.id} باید از اول در کلکسیون باشد`);
    } else {
      assert.ok(item.price > 0, item.id);
    }
    if (item.rarity === "limited") {
      assert.ok(item.limited, `${item.id} باید محدودیت نسخه داشته باشد`);
      assert.ok(item.limited!.left <= item.limited!.total);
      assert.ok(item.limited!.left > 0);
    }
    assert.ok(RARITY[item.rarity]);
  }
});

test("آیتم‌های رایگان حتماً قاب پروفایل‌اند و رنگ/قاب ساده دارند", () => {
  const free = STORE_ITEMS.filter((item) => item.rarity === "free");
  assert.ok(free.length >= 3);
  for (const item of free) assert.equal(item.category, "profile");
});

test("آیتم ویژهٔ ویترین باید محدود باشد", () => {
  const featured = STORE_ITEMS.filter((item) => item.featured);
  assert.equal(featured.length, 1);
  assert.equal(featured[0].rarity, "limited");
});

test("خرید موفق: جم کم می‌شود و آیتم به کلکسیون اضافه می‌شود", () => {
  const state = createStoreState();
  const item = itemById("frame-explorer")!;
  const out = purchaseItem(state, item.id);
  assert.equal(out.ok, true);
  assert.equal(out.reason, "ok");
  assert.equal(out.state.gems, state.gems - item.price);
  assert.ok(ownsItem(out.state, item.id));
  /* وضعیت اولیه دست نمی‌خورد */
  assert.equal(state.gems, STORE_INITIAL_GEMS);
  assert.equal(itemStatus(out.state, item).kind, "owned");
});

test("خرید آیتمی که از قبل داری یا ناشناخته رد می‌شود", () => {
  const state = createStoreState();
  const owned = itemById("ring-sky")!;
  const again = purchaseItem(state, owned.id);
  assert.equal(again.ok, false);
  assert.equal(again.reason, "owned");
  assert.equal(again.state, state);

  const unknown = purchaseItem(state, "does-not-exist");
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, "unknown");
  assert.equal(unknown.state, state);
});

test("خرید با جم ناکافی: کمبود درست حساب می‌شود و وضعیت عوض نمی‌شود", () => {
  const state = { ...createStoreState(), gems: 50 };
  const item = itemById("frame-explorer")!; // ۹۰ جم
  const status = itemStatus(state, item);
  assert.equal(status.kind, "short");
  assert.equal(status.kind === "short" && status.shortfall, 40);

  const out = purchaseItem(state, item.id);
  assert.equal(out.ok, false);
  assert.equal(out.reason, "insufficient");
  assert.equal(out.state, state);
});

test("پس از خرید گران، آیتم بعدی به‌درستی «کم داری» می‌شود", () => {
  let state = createStoreState(); // ۲۵۰ جم
  const rain = itemById("frame-rain")!; // ۱۸۰
  const first = purchaseItem(state, rain.id);
  assert.equal(first.ok, true);
  state = first.state;
  assert.equal(state.gems, STORE_INITIAL_GEMS - rain.price);

  const cafe = itemById("frame-cafe")!; // ۱۲۰ > ۷۰
  const second = itemStatus(state, cafe);
  assert.equal(second.kind, "short");
  assert.equal(second.kind === "short" && second.shortfall, 120 - state.gems);
});

test("اعتبارسنجی ذخیرهٔ مرورگر", () => {
  assert.equal(parseStoreState(null), null);
  assert.equal(parseStoreState({ gems: "250", owned: [] }), null);
  assert.equal(parseStoreState({ gems: -1, owned: [] }), null);

  const parsed = parseStoreState({ gems: 100.9, owned: ["frame-cafe", "frame-cafe", "bogus"] });
  assert.ok(parsed);
  assert.equal(parsed!.gems, 100);
  assert.ok(ownsItem(parsed!, "frame-cafe"));
  assert.ok(!ownsItem(parsed!, "bogus"));
  /* پیش‌فرض‌ها حتی اگر از ذخیره حذف شده باشند برمی‌گردند */
  assert.ok(ownsItem(parsed!, "ring-sky"));
});

test("بسته‌های جم: مجموع و هدیه و قیمت هر جم", () => {
  for (const pack of GEM_PACKS) {
    assert.equal(packTotal(pack), pack.gems + pack.bonus);
    assert.ok(pack.priceToman > 0);
    assert.ok(packTomanPerGem(pack) > 0);
    if (pack.bonus > 0) assert.ok(packBonusPercent(pack) > 0);
    else assert.equal(packBonusPercent(pack), 0);
  }
  /* بستهٔ بزرگ‌تر باید هر جم ارزان‌تر دربیاید */
  const perGem = GEM_PACKS.map(packTomanPerGem);
  for (let i = 1; i < perGem.length; i++) assert.ok(perGem[i] < perGem[i - 1]);
  /* «بیشترین هدیه» باید بیشترین درصد هدیه را داشته باشد */
  const bestBonus = GEM_PACKS.reduce((a, b) => (packBonusPercent(b) > packBonusPercent(a) ? b : a));
  assert.equal(bestBonus.id, "trove");
  assert.equal(creditPack({ gems: 10, owned: [] }, bestBonus).gems, 10 + packTotal(bestBonus));
});

test("متن شمارش معکوس و کمبود جم با رقم فارسی", () => {
  assert.equal(countdownLabel(0), "تمام شد");
  assert.equal(countdownLabel((3 * 24 + 7) * 3600 * 1000 + 5 * 60000), "۳ روز و ۷ ساعت");
  assert.equal(countdownLabel((5 * 60 + 20) * 60000), "۵ ساعت و ۲۰ دقیقه");
  assert.equal(countdownLabel(4 * 60000), "۴ دقیقه");
  assert.equal(shortfallText(70), "۷۰ جم کم داری");
});
