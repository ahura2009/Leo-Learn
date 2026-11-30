"use client";

import Link from "next/link";
import { useState } from "react";
import { useRequireProfile } from "../hooks/useRequireProfile";
import ui from "../components/Ui.module.css";
import styles from "./subscription.module.css";

/* اشتراک — پلن‌ها و قیمت‌ها.
   قیمت‌ها از طرح قیمت‌گذاری استراتژی می‌آیند. انتخاب پلن فقط در همین
   صفحه ثبت می‌شود؛ پرداخت و فعال‌سازی از مسیر پشتیبانی انجام می‌شود. */

type PaidPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  note?: string;
  features?: string[];
  featured?: boolean;
};

const GRID_PLANS: PaidPlan[] = [
  {
    id: "monthly",
    name: "ماهانه",
    price: "۱۲۹٬۰۰۰",
    period: "هر ماه",
    features: [
      "همهٔ سناریوها",
      "گفتگوی نامحدود با سقف استفادهٔ منصفانه",
      "بازخورد تلفظ",
    ],
  },
  {
    id: "annual",
    name: "سالانه",
    price: "۷۹۰٬۰۰۰",
    period: "هر سال",
    note: "معادل ۶۵٬۸۰۰ تومان در ماه · ۴۹٪ صرفه‌جویی",
    features: ["همهٔ امکانات پرو", "چند دستگاه"],
    featured: true,
  },
  {
    id: "founders",
    name: "بنیان‌گذاران",
    price: "۱٬۴۹۰٬۰۰۰",
    period: "مادام‌العمر",
    note: "محدود به ۱٬۰۰۰ نفر",
    features: [
      "دسترسی دائمی به نسخهٔ ۱",
      "نشان بنیان‌گذار",
      "دسترسی زودتر به محتوا",
    ],
  },
];

const QUARTERLY: PaidPlan = {
  id: "quarterly",
  name: "سه ماهه",
  price: "۲۹۹٬۰۰۰",
  period: "هر سه ماه",
  note: "میانگین ۹۹٬۷۰۰ تومان در ماه",
};

const FREE_FEATURES = [
  "۳ سناریوی اول",
  "۱ گفتگوی آزاد در روز",
  "مرور واژهٔ محدود ماهانه",
];

const COMPARISON = [
  { label: "سناریوها", free: "۳ سناریوی اول", paid: "همهٔ سناریوها" },
  {
    label: "گفتگوی آزاد",
    free: "۱ در روز",
    paid: "نامحدود با سقف استفادهٔ منصفانه",
  },
  { label: "بازخورد تلفظ", free: "—", paid: "دارد" },
];

function Check() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Price({ value, gold = false }: { value: string; gold?: boolean }) {
  return (
    <p className={`${styles.price}${gold ? ` ${styles.priceGold}` : ""}`}>
      <span className={styles.priceNum}>{value}</span>
      <span className={styles.unit}>تومان</span>
    </p>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className={styles.features}>
      {items.map((item) => (
        <li key={item} className={styles.feature}>
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SelectButton({
  id,
  selected,
  onSelect,
}: {
  id: string;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      className={`${selected ? ui.button : ui.ghost} ${styles.cta}`}
      aria-pressed={selected}
      onClick={() => onSelect(id)}
    >
      {selected ? "برداشتن انتخاب" : "انتخاب پلن"}
    </button>
  );
}

export default function SubscriptionPage() {
  const { ready, profile } = useRequireProfile();
  const [selected, setSelected] = useState<string | null>(null);

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const chosen =
    [...GRID_PLANS, QUARTERLY].find((plan) => plan.id === selected) ?? null;

  const choose = (id: string) =>
    setSelected((current) => (current === id ? null : id));

  return (
    <div className={ui.page}>
      <header className={ui.head}>
        <span className={ui.eyebrow}>اشتراک</span>
        <h1 className={ui.title}>پلن‌ها و قیمت‌ها</h1>
        <p className={ui.lead}>
          پنج گزینهٔ اشتراک داری: رایگان، ماهانه، سه ماهه، سالانه و
          بنیان‌گذاران. هر کدام مشخص می‌کند در اپ به چه بخش‌هایی دسترسی داری.
        </p>
      </header>

      {chosen ? (
        <div className={styles.panel} role="status" aria-live="polite">
          <div>
            <p className={styles.panelTitle}>پلن {chosen.name} انتخاب شد</p>
            <p className={styles.panelText}>
              پرداخت و فعال‌سازی از طریق پشتیبانی انجام می‌شود.
            </p>
          </div>
          <Link href="/App/settings/support" className={ui.button}>
            هماهنگی فعال‌سازی
          </Link>
        </div>
      ) : null}

      <section className={styles.section} aria-labelledby="plans-heading">
        <h2 id="plans-heading" className={styles.sectionTitle}>
          پلن‌ها
        </h2>

        <ul className={styles.plans}>
          <li className={styles.item}>
            <article className={styles.card}>
              <div className={styles.cardTop}>
                <h3 className={styles.name}>رایگان</h3>
              </div>
              <Price value="۰" />
              <p className={styles.period}>برای همیشه</p>
              <FeatureList items={FREE_FEATURES} />
              <div className={styles.foot}>
                <Link href="/App" className={`${ui.ghost} ${styles.cta}`}>
                  ادامه با پلن رایگان
                </Link>
              </div>
            </article>
          </li>

          {GRID_PLANS.map((plan) => {
            const isSelected = selected === plan.id;
            return (
              <li key={plan.id} className={styles.item}>
                <article
                  className={`${styles.card}${
                    plan.featured ? ` ${styles.featured}` : ""
                  }`}
                  data-selected={isSelected ? "true" : undefined}
                >
                  <div className={styles.cardTop}>
                    <h3 className={styles.name}>{plan.name}</h3>
                    {plan.featured ? (
                      <span className={styles.tag}>پیشنهاد</span>
                    ) : null}
                  </div>

                  <Price value={plan.price} gold={plan.featured} />
                  <p className={styles.period}>{plan.period}</p>
                  {plan.note ? (
                    <p
                      className={`${styles.note}${
                        plan.featured ? ` ${styles.noteGold}` : ""
                      }`}
                    >
                      {plan.note}
                    </p>
                  ) : null}

                  {plan.features ? <FeatureList items={plan.features} /> : null}

                  <div className={styles.foot}>
                    {isSelected ? (
                      <span className={styles.chosen}>
                        <Check />
                        انتخاب‌شده
                      </span>
                    ) : null}
                    <SelectButton
                      id={plan.id}
                      selected={isSelected}
                      onSelect={choose}
                    />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <article
          className={styles.quarterly}
          data-selected={selected === QUARTERLY.id ? "true" : undefined}
        >
          <div className={styles.quarterlyHead}>
            <h3 className={styles.quarterlyName}>{QUARTERLY.name}</h3>
            {selected === QUARTERLY.id ? (
              <span className={styles.chosen}>
                <Check />
                انتخاب‌شده
              </span>
            ) : null}
          </div>

          <div className={styles.quarterlyPrice}>
            <Price value={QUARTERLY.price} />
            <span className={styles.period}>{QUARTERLY.period}</span>
          </div>

          <p className={styles.note}>{QUARTERLY.note}</p>

          <SelectButton
            id={QUARTERLY.id}
            selected={selected === QUARTERLY.id}
            onSelect={choose}
          />
        </article>
      </section>

      <section className={styles.compare} aria-labelledby="compare-heading">
        <h2 id="compare-heading" className={styles.sectionTitle}>
          دسترسی رایگان و پلن‌های پولی
        </h2>

        <table className={styles.table}>
          <caption className={styles.srOnly}>
            مقایسهٔ دسترسی پلن رایگان با پلن‌های پولی
          </caption>
          <thead>
            <tr>
              <th scope="col">امکان</th>
              <th scope="col">رایگان</th>
              <th scope="col">پلن‌های پولی</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {row.free === "—" ? (
                    <>
                      <span aria-hidden="true">—</span>
                      <span className={styles.srOnly}>شامل نمی‌شود</span>
                    </>
                  ) : (
                    row.free
                  )}
                </td>
                <td>{row.paid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
