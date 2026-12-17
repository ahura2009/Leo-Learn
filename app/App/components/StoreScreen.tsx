"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { fa, faGroup } from "../lib/curriculum";
import {
  categoryById,
  countdownLabel,
  GEM_PACKS,
  itemById,
  packBonusPercent,
  packTomanPerGem,
  packTotal,
  RARITY,
  shortfallText,
  STORE_CATEGORIES,
  STORE_ITEMS,
  type GemPack,
  type StoreCategoryId,
  type StoreItem,
} from "../lib/store-catalog";
import { collectionProgress, itemStatus, type StoreState } from "../lib/store-state";
import {
  getStoreServerSnapshot,
  getStoreSnapshot,
  storeBuyItem,
  subscribeStore,
} from "../lib/store-store";
import s from "../store.module.css";
import {
  CollectibleStage,
  EffectStage,
  FrameOnAvatar,
  StoreArt,
  ThemeDemo,
  type EffectParticle,
} from "./StoreArt";
import { UiIcon } from "./UiIcon";

/* فروشگاه «گنجینهٔ لئو» — دو نمای اصلی:
   ۱) ویترین: آیتم‌های اختصاصی در چهار دسته، با ویترین هفته و کلکسیون.
   ۲) فروشگاه جم: بسته‌های نمایشی با قیمت تومان.
   انتخاب هر آیتم صفحهٔ جزئیات را باز می‌کند (پیش‌نمایش زنده، قیمت، خرید
   نمایشی و پیام خرید موفق). همهٔ اعداد و خریدها نمایشی‌اند و در
   store-store ذخیره می‌شوند؛ درگاه و پرداخت واقعی در کار نیست. */

type ViewId = "vitrine" | "gems";
type FilterId = StoreCategoryId | "all";

const FEATURED = STORE_ITEMS.find((item) => item.featured) ?? STORE_ITEMS[0];
/* آیتم ویترین بالای گرید نشان داده می‌شود و در گرید تکرار نمی‌شود. */
const GRID_ITEMS = STORE_ITEMS.filter((item) => item.id !== FEATURED.id);

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "همه" },
  ...STORE_CATEGORIES.map((c) => ({ id: c.id as FilterId, label: c.label })),
];

/* مدت نمایش جلوهٔ پیش‌نمایش */
const FX_MS = 1600;
/* پایان نمایشی آیتم‌های محدود: سه روز و هفت ساعت و چهل دقیقه از باز شدن صفحه */
const LIMITED_MS = ((3 * 24 + 7) * 60 + 40) * 60000;

export function StoreScreen() {
  const state = useSyncExternalStore(subscribeStore, getStoreSnapshot, getStoreServerSnapshot);

  const [view, setView] = useState<ViewId>("vitrine");
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  /* با باز و بسته شدن صفحهٔ جزئیات، اسکرول به بالای همان صفحه برمی‌گردد */
  useEffect(() => {
    const scroller = rootRef.current?.closest("main");
    scroller?.scrollTo({ top: 0 });
  }, [selectedId, view]);

  const selected = selectedId ? itemById(selectedId) ?? null : null;

  const openItem = useCallback((item: StoreItem) => {
    setSelectedId(item.id);
  }, []);

  const closeItem = useCallback(() => setSelectedId(null), []);

  return (
    <div ref={rootRef} className={s.store}>
      {selected ? (
        <ItemDetail
          item={selected}
          state={state}
          onBack={closeItem}
          onGetGems={() => {
            setSelectedId(null);
            setView("gems");
          }}
        />
      ) : (
        <>
          <header className={s.head}>
            <div className={s.headText}>
              <p className={s.kicker}>فروشگاه · نمایشی</p>
              <h1 className={s.title}>گنجینهٔ لئو</h1>
            </div>
            <button
              className={s.balance}
              type="button"
              onClick={() => setView("gems")}
              aria-label={`موجودی ${fa(state.gems)} جم — رفتن به فروشگاه جم`}
            >
              <UiIcon name="gem" className={s.gemIc} />
              <b>{faGroup(state.gems)}</b>
              <span className={s.balanceUnit}>جم</span>
              <span className={s.balancePlus} aria-hidden="true">
                +
              </span>
            </button>
          </header>

          <div className={s.segment} role="tablist" aria-label="بخش‌های فروشگاه">
            <button
              className={s.segBtn}
              type="button"
              role="tab"
              aria-selected={view === "vitrine"}
              data-active={view === "vitrine"}
              onClick={() => setView("vitrine")}
            >
              ویترین
            </button>
            <button
              className={s.segBtn}
              type="button"
              role="tab"
              aria-selected={view === "gems"}
              data-active={view === "gems"}
              onClick={() => setView("gems")}
            >
              فروشگاه جم
            </button>
          </div>

          {view === "vitrine" ? (
            <Vitrine
              state={state}
              filter={filter}
              onFilter={setFilter}
              onOpen={openItem}
            />
          ) : (
            <GemStore state={state} />
          )}
        </>
      )}
    </div>
  );
}

/* ---------- ویترین ---------- */

function Vitrine({
  state,
  filter,
  onFilter,
  onOpen,
}: {
  state: StoreState;
  filter: FilterId;
  onFilter: (f: FilterId) => void;
  onOpen: (item: StoreItem) => void;
}) {
  const items = useMemo(
    () => (filter === "all" ? GRID_ITEMS : GRID_ITEMS.filter((item) => item.category === filter)),
    [filter],
  );
  const progress = collectionProgress(state);
  const hint = filter === "all" ? "آیتم‌های گنجینه برای سفر یادگیری‌ات" : categoryById(filter).hint;

  return (
    <div className={s.vitrine}>
      <FeaturedDrop state={state} onOpen={onOpen} />

      <CollectionBar owned={progress.owned} total={progress.total} />

      <div className={s.filters} role="group" aria-label="دسته‌بندی آیتم‌ها">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={s.filter}
            type="button"
            aria-pressed={filter === f.id}
            data-active={filter === f.id}
            onClick={() => onFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className={s.hint}>{hint}</p>

      <div className={s.grid}>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} state={state} onOpen={onOpen} />
        ))}
      </div>

      <p className={s.localNote}>
        این فروشگاه فعلاً نمایشی است؛ قیمت‌ها با جمِ نمونه‌اند و خرید واقعی انجام نمی‌شود.
      </p>
    </div>
  );
}

/* ویترین هفته — آیتم محدود با شمارش معکوس */
function FeaturedDrop({ state, onOpen }: { state: StoreState; onOpen: (item: StoreItem) => void }) {
  const item = FEATURED;
  const [now, setNow] = useState<number | null>(null);
  const [endsAt, setEndsAt] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.now() + LIMITED_MS;
    const refresh = () => {
      setEndsAt(end);
      setNow(Date.now());
    };
    const first = window.setTimeout(refresh, 0);
    const id = window.setInterval(refresh, 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  if (!item.limited) return null;
  const owned = itemStatus(state, item).kind === "owned";
  const left = item.limited.left;
  const total = item.limited.total;
  const leftPct = Math.max(4, Math.round((left / total) * 100));

  return (
    <button
      className={s.featured}
      type="button"
      data-tone={item.tone}
      onClick={() => onOpen(item)}
      aria-label={`ویترین هفته: ${item.name} — نسخهٔ محدود، ${fa(item.price)} جم، ${fa(left)} از ${fa(total)} باقی مانده`}
    >
      <div className={s.featuredArt} aria-hidden="true">
        <StoreArt item={item} />
      </div>
      <div className={s.featuredBody}>
        <span className={s.featuredKicker}>
          <svg aria-hidden="true">
            <use href="#i-sparkle" />
          </svg>
          ویترین هفته · نسخهٔ محدود
        </span>
        <b className={s.featuredName}>{item.name}</b>
        <span className={s.featuredTag}>{item.tagline}</span>

        <span className={s.featuredMeta}>
          <svg aria-hidden="true">
            <use href="#i-clock" />
          </svg>
          {now !== null && endsAt !== null
            ? `${countdownLabel(endsAt - now)} مانده`
            : "در حال شمارش…"}
        </span>

        <span className={s.scarcity}>
          <span className={s.scarcityTrack} aria-hidden="true">
            <span className={s.scarcityFill} style={{ width: `${leftPct}%` }} />
          </span>
          <span className={s.scarcityText}>
            {fa(left)} از {fa(total)} نسخه باقی مانده
          </span>
        </span>

        <span className={s.featuredCta}>
          {owned ? (
            <>
              <svg aria-hidden="true">
                <use href="#i-check" />
              </svg>
              در کلکسیونتت هست
            </>
          ) : (
            <>
              دیدن و خرید
              <UiIcon name="gem" className={s.gemIc} />
              <b>{faGroup(item.price)}</b>
            </>
          )}
        </span>
      </div>
    </button>
  );
}

function CollectionBar({ owned, total }: { owned: number; total: number }) {
  const pct = Math.round((owned / total) * 100);
  return (
    <section className={s.collection} aria-label="پیشرفت کلکسیون">
      <div className={s.collectionHead}>
        <span className={s.collectionTitle}>کیف سفر تو</span>
        <span className={s.collectionCount}>
          <b>{fa(owned)}</b> از {fa(total)} آیتم
        </span>
      </div>
      <div
        className={s.collectionTrack}
        role="progressbar"
        aria-label="آیتم‌های کلکسیون"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={owned}
      >
        <span className={s.collectionFill} style={{ width: `${pct}%` }} />
      </div>
    </section>
  );
}

function ItemCard({
  item,
  state,
  onOpen,
}: {
  item: StoreItem;
  state: StoreState;
  onOpen: (item: StoreItem) => void;
}) {
  const status = itemStatus(state, item);
  const owned = status.kind === "owned";
  const short = status.kind === "short";

  return (
    <button
      className={s.card}
      type="button"
      data-tone={item.tone}
      data-owned={owned}
      onClick={() => onOpen(item)}
      aria-label={`${item.name} — ${owned ? "در کلکسیونتت هست" : `${fa(item.price)} جم${short ? "، جم کافی نداری" : ""}`}`}
    >
      <div className={s.cardArt}>
        <StoreArt item={item} />
        <span className={s.rarity} data-rarity={item.rarity}>
          {RARITY[item.rarity].label}
        </span>
        {owned && (
          <span className={s.cardOwned} aria-hidden="true">
            <svg>
              <use href="#i-check" />
            </svg>
          </span>
        )}
      </div>

      <div className={s.cardBody}>
        <b className={s.cardName}>{item.name}</b>
        <span className={s.cardTag}>{item.tagline}</span>
        <span className={s.cardFoot}>
          {owned ? (
            <span className={s.ownedText}>در کلکسیونتت هست</span>
          ) : (
            <span className={s.price} data-short={short}>
              <UiIcon name="gem" className={s.gemIc} />
              <b>{faGroup(item.price)}</b>
              <i>جم</i>
            </span>
          )}
          {short && <span className={s.shortTag}>کم داری</span>}
        </span>
      </div>
    </button>
  );
}

/* ---------- فروشگاه جم ---------- */

function GemStore({ state }: { state: StoreState }) {
  const [picked, setPicked] = useState<string | null>(null);
  const pickedPack = picked ? GEM_PACKS.find((p) => p.id === picked) ?? null : null;

  return (
    <div className={s.gemStore}>
      <section className={s.wallet} aria-label="موجودی جم">
        <span className={s.walletGem} aria-hidden="true">
          <UiIcon name="gem" />
        </span>
        <div className={s.walletText}>
          <span className={s.walletLabel}>موجودی فعلی</span>
          <b className={s.walletValue}>
            {faGroup(state.gems)} <i>جم</i>
          </b>
        </div>
      </section>

      <h2 className={s.gemTitle}>کیسهٔ جمت را پر کن</h2>
      <p className={s.gemLead}>
        جم‌ها خرج قاب‌های ویژه، جلوه‌ها، تم‌های مسیر و کارت‌های کلکسیونی می‌شوند. بسته‌های
        بزرگ‌تر جم هدیهٔ بیشتری دارند.
      </p>

      <ul className={s.packs}>
        {GEM_PACKS.map((pack) => (
          <li key={pack.id}>
            <PackCard pack={pack} picked={picked === pack.id} onPick={() => setPicked(pack.id)} />
          </li>
        ))}
      </ul>

      {pickedPack && (
        <p className={s.packNotice} role="status">
          بستهٔ «{pickedPack.name}» انتخاب شد. پرداخت آنلاین هنوز فعال نیست؛ در این مرحله فقط
          نمایش بسته‌ها و هدیه‌ها ممکن است.
        </p>
      )}

      <p className={s.localNote}>
        قیمت‌ها به تومان و نمایشی‌اند؛ هیچ پرداختی در این صفحه انجام نمی‌شود.
      </p>
    </div>
  );
}

function PackCard({
  pack,
  picked,
  onPick,
}: {
  pack: GemPack;
  picked: boolean;
  onPick: () => void;
}) {
  const total = packTotal(pack);
  const bonusPct = packBonusPercent(pack);

  return (
    <article className={s.pack} data-picked={picked} data-featured={pack.id === "trove"}>
      <div className={s.packArt} aria-hidden="true">
        <PackArt id={pack.id} />
      </div>

      <div className={s.packBody}>
        <div className={s.packTop}>
          <b className={s.packName}>{pack.name}</b>
          {pack.badge && <span className={s.packBadge}>{pack.badge}</span>}
        </div>
        <span className={s.packTag}>{pack.tagline}</span>

        <div className={s.packAmount}>
          <span className={s.packGems}>
            <UiIcon name="gem" className={s.gemIc} />
            <b>{faGroup(total)}</b> جم
          </span>
          {pack.bonus > 0 && (
            <span className={s.packBonus}>
              {fa(pack.gems)} + {fa(pack.bonus)} هدیه ({fa(bonusPct)}٪)
            </span>
          )}
        </div>

        <div className={s.packFoot}>
          <span className={s.packPrice}>
            <span className={s.packToman}>
              <b>{faGroup(pack.priceToman)}</b> تومان
            </span>
            <i>هر جم ≈ {faGroup(packTomanPerGem(pack))} تومان</i>
          </span>
          <button
            className={s.packBtn}
            type="button"
            aria-pressed={picked}
            onClick={onPick}
            aria-label={`انتخاب بستهٔ ${pack.name}`}
          >
            {picked ? "انتخاب شد" : "انتخاب بسته"}
          </button>
        </div>
      </div>
    </article>
  );
}

/* تصویر برداری بسته‌های جم: از یک جم تا گنجینهٔ پر */
function PackGem({ x, y, s: scale = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -20 L14 -10 L9 12 L-9 12 L-14 -10 Z" className={s.packGemShape} />
      <path d="M0 -20 L5 -10 L0 12 L-5 -10 Z" className={s.packGemFacet} />
      <path d="M-14 -10 H14" className={s.packGemLine} />
    </g>
  );
}

function PackArt({ id }: { id: string }) {
  switch (id) {
    case "pouch":
      return (
        <svg viewBox="0 0 96 84" className={s.packArtSvg}>
          <PackGem x={48} y={44} />
        </svg>
      );
    case "satchel":
      return (
        <svg viewBox="0 0 96 84" className={s.packArtSvg}>
          <PackGem x={34} y={40} s={0.82} />
          <PackGem x={60} y={36} s={0.9} />
          <PackGem x={48} y={62} s={0.9} />
        </svg>
      );
    case "chest":
      return (
        <svg viewBox="0 0 96 84" className={s.packArtSvg}>
          <PackGem x={30} y={22} s={0.62} />
          <PackGem x={66} y={20} s={0.62} />
          <PackGem x={48} y={28} s={0.72} />
          <rect x="16" y="40" width="64" height="34" rx="8" className={s.packChest} />
          <rect x="16" y="40" width="64" height="12" rx="6" className={s.packChestRim} />
          <rect x="42" y="50" width="12" height="16" rx="3" className={s.packChestLock} />
        </svg>
      );
    default:
      /* گنجینهٔ لئو: صندوق باز با تاج و جم‌های درخشان */
      return (
        <svg viewBox="0 0 96 84" className={s.packArtSvg}>
          <path d="M26 14 L34 4 L42 12 L48 2 L54 12 L62 4 L70 14 Z" className={s.packCrown} />
          <PackGem x={26} y={30} s={0.6} />
          <PackGem x={70} y={28} s={0.6} />
          <PackGem x={48} y={22} s={0.75} />
          <rect x="14" y="42" width="68" height="34" rx="8" className={s.packChest} />
          <rect x="14" y="42" width="68" height="12" rx="6" className={s.packChestRim} />
          <rect x="41" y="52" width="14" height="17" rx="3" className={s.packChestLock} />
          <path d="M20 24 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" className={s.packSpark} />
          <path d="M78 18 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" className={s.packSpark} />
        </svg>
      );
  }
}

/* ---------- صفحهٔ جزئیات آیتم ---------- */

type BuyOutcome = { item: StoreItem; gemsLeft: number } | null;

function ItemDetail({
  item,
  state,
  onBack,
  onGetGems,
}: {
  item: StoreItem;
  state: StoreState;
  onBack: () => void;
  onGetGems: () => void;
}) {
  const status = itemStatus(state, item);
  const owned = status.kind === "owned";
  const short = status.kind === "short";
  const [outcome, setOutcome] = useState<BuyOutcome>(null);
  const [now, setNow] = useState<number | null>(null);
  const [endsAt, setEndsAt] = useState<number | null>(null);

  useEffect(() => {
    if (!item.limited) return;
    const end = Date.now() + LIMITED_MS;
    const refresh = () => {
      setEndsAt(end);
      setNow(Date.now());
    };
    const first = window.setTimeout(refresh, 0);
    const id = window.setInterval(refresh, 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [item.limited]);

  const buy = () => {
    const result = storeBuyItem(item.id);
    if (result.ok) setOutcome({ item, gemsLeft: result.state.gems });
  };

  return (
    <article className={s.detail} data-tone={item.tone} aria-labelledby="store-item-title">
      <div className={s.detailBar}>
        <button className={s.back} type="button" onClick={onBack}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.2 5.6 15.6 12 9.2 18.4" />
          </svg>
          گنجینه
        </button>
        <span className={s.rarity} data-rarity={item.rarity}>
          {RARITY[item.rarity].label}
        </span>
      </div>

      <div className={s.detailHero}>
        <StoreArt item={item} />
      </div>

      {outcome && <SuccessPanel outcome={outcome} onBack={onBack} />}

      <div className={s.detailInfo}>
        <p className={s.detailCat}>{categoryById(item.category).label}</p>
        <h1 id="store-item-title" className={s.detailTitle}>
          {item.name}
        </h1>
        <p className={s.detailTag}>{item.tagline}</p>
        <p className={s.detailDesc}>{item.description}</p>
      </div>

      {item.limited && (
        <div className={s.limitedBox}>
          <div className={s.limitedRow}>
            <span className={s.limitedLabel}>نسخهٔ محدود</span>
            <span className={s.limitedLeft}>
              <b>{fa(item.limited.left)}</b> از {fa(item.limited.total)} نسخه باقی مانده
            </span>
          </div>
          <div className={s.limitedTrack} aria-hidden="true">
            <span
              className={s.limitedFill}
              style={{ width: `${Math.max(4, Math.round((item.limited.left / item.limited.total) * 100))}%` }}
            />
          </div>
          <p className={s.limitedTime}>
            <svg aria-hidden="true">
              <use href="#i-clock" />
            </svg>
            {now !== null && endsAt !== null
              ? `${countdownLabel(endsAt - now)} تا پایان نمایش`
              : "نمایش محدود"}
          </p>
        </div>
      )}

      <PreviewSection item={item} />

      <div className={s.buyBar}>
        {owned ? (
          <div className={s.ownedBar} role="status">
            <span className={s.ownedBarIc}>
              <svg aria-hidden="true">
                <use href="#i-check" />
              </svg>
            </span>
            <div className={s.ownedBarText}>
              <b>در کلکسیونتت هست</b>
              <span>می‌توانی از همین حالا از آن استفاده کنی.</span>
            </div>
          </div>
        ) : (
          <>
            <div className={s.buyPrice}>
              <span className={s.buyPriceLabel}>قیمت</span>
              <span className={s.buyPriceValue}>
                <UiIcon name="gem" className={s.gemIc} />
                <b>{faGroup(item.price)}</b>
                <i>جم</i>
              </span>
            </div>
            {short ? (
              <button className={`ll-btn ll-btn--primary ${s.buyBtn}`} type="button" onClick={onGetGems}>
                {shortfallText(status.shortfall)}
              </button>
            ) : (
              <button className={`ll-btn ll-btn--primary ${s.buyBtn}`} type="button" onClick={buy}>
                خرید و افزودن به کلکسیون
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}

/* پیام خرید موفق — نمایشی، بدون تراکنش واقعی */
function SuccessPanel({ outcome, onBack }: { outcome: NonNullable<BuyOutcome>; onBack: () => void }) {
  const rays = Array.from({ length: 10 });
  return (
    <section className={s.success} role="status" aria-live="polite">
      <div className={s.successBadge} aria-hidden="true">
        {rays.map((_, i) => (
          <span key={i} className={s.successRay} style={{ "--i": i } as React.CSSProperties} />
        ))}
        <span className={s.successCheck}>
          <svg>
            <use href="#i-check" />
          </svg>
        </span>
      </div>
      <div className={s.successText}>
        <b className={s.successTitle}>خرید موفق!</b>
        <span className={s.successLead}>
          «{outcome.item.name}» به کلکسیونت اضافه شد. موجودی تازه: {faGroup(outcome.gemsLeft)} جم.
        </span>
      </div>
      <button className={s.successBtn} type="button" onClick={onBack}>
        دیدن در گنجینه
      </button>
    </section>
  );
}

/* پیش‌نمایش زندهٔ آیتم پیش از خرید */
function PreviewSection({ item }: { item: StoreItem }) {
  if (item.preview === "card") {
    return (
      <section className={s.preview} aria-labelledby="preview-title">
        <h2 id="preview-title" className={s.previewTitle}>
          پیش‌نمایش
        </h2>
        <CollectibleStage item={item}>
          <StoreArt item={item} />
        </CollectibleStage>
        <p className={s.previewNote}>
          کارت کلکسیونی از مجموعهٔ چهار نقش لئو؛ با هر نقش، یک بخش از سفر یادگیری‌ات را به یاد می‌آوری.
        </p>
      </section>
    );
  }
  if (item.preview === "stamp") {
    return (
      <section className={s.preview} aria-labelledby="preview-title">
        <h2 id="preview-title" className={s.previewTitle}>
          پیش‌نمایش
        </h2>
        <p className={s.previewNote}>
          مهرهای سفری در کیف سفرت جمع می‌شوند؛ هر مهر یادگار یک موقعیت از سفر است.
        </p>
      </section>
    );
  }
  if (item.preview === "theme") {
    return (
      <section className={s.preview} aria-labelledby="preview-title">
        <h2 id="preview-title" className={s.previewTitle}>
          پیش‌نمایش روی مسیر
        </h2>
        <ThemeDemo item={item} />
        <p className={s.previewNote}>مسیر یادگیری با این تم این‌طور دیده می‌شود.</p>
      </section>
    );
  }
  if (item.preview === "frame") {
    return (
      <section className={s.preview} aria-labelledby="preview-title">
        <h2 id="preview-title" className={s.previewTitle}>
          پیش‌نمایش روی پروفایل
        </h2>
        <div className={s.framePreviewRow}>
          <FrameOnAvatar item={item} />
          <p className={s.previewNote}>دور عکس پروفایلت، بالای مسیر یادگیری این‌طور دیده می‌شود.</p>
        </div>
      </section>
    );
  }
  return <EffectPreview item={item} />;
}

/* جلوه‌ها: دکمهٔ اجرای پیش‌نمایش یک انفجار کوتاه را روی صحنه بازی می‌کند */
function EffectPreview({ item }: { item: StoreItem }) {
  const [playing, setPlaying] = useState(false);
  const [particles, setParticles] = useState<EffectParticle[]>([]);
  const runSeq = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = () => {
    const run = ++runSeq.current;
    const count = 18;
    const falling = item.id === "fx-starfall" || item.id === "fx-leaf";
    const next: EffectParticle[] = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const dist = 58 + ((i * 37) % 44);
      return {
        id: run * 100 + i,
        dx: falling ? -40 - ((i * 29) % 70) : Math.cos(angle) * dist,
        dy: falling ? 56 + ((i * 23) % 44) : Math.sin(angle) * dist,
        rot: ((i * 47) % 140) - 70,
        delay: (i % 6) * 28,
        kind: i % 3,
      };
    });
    setParticles(next);
    setPlaying(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(false), FX_MS);
  };

  return (
    <section className={s.preview} aria-labelledby="preview-title">
      <h2 id="preview-title" className={s.previewTitle}>
        پیش‌نمایش جلوه
      </h2>
      <EffectStage item={item} playing={playing} particles={particles} />
      <button className={s.playBtn} type="button" onClick={play}>
        <svg aria-hidden="true">
          <use href="#i-play" />
        </svg>
        {playing ? "در حال اجرا…" : "اجرای پیش‌نمایش"}
      </button>
      <p className={s.previewNote}>
        جلوه هنگام تمام‌شدن درس، دور دایرهٔ همان درس اجرا می‌شود.
      </p>
    </section>
  );
}
