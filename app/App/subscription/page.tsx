"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRequireProfile } from "../hooks/useRequireProfile";
import ui from "../components/Ui.module.css";
import styles from "./subscription.module.css";

import { PLANS, FOUNDERS, ALL_PLANS } from "@/lib/plans";

/* اشتراک — پلن‌ها از lib/plans می‌آیند تا لندینگ و اپ یک قیمت و یک فهرست
   امکانات داشته باشند. انتخاب پلن فقط در همین صفحه ثبت می‌شود؛ پرداخت
   آنلاین هنوز فعال نیست و فعال‌سازی هم از مسیر پشتیبانی انجام نمی‌شود. */

/* ---------- نوار پیشنهاد ---------- */

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const fa = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

type Option = { id: string; label: string; hint?: string; scores: Record<string, number> };

const LEVELS: Option[] = [
  {
    id: "a1",
    label: "مبتدی",
    hint: "A1–A2",
    scores: { monthly: 3, quarterly: 2, annual: 0, founders: -1 },
  },
  {
    id: "b1",
    label: "متوسط",
    hint: "B1",
    scores: { monthly: 1, quarterly: 2, annual: 2, founders: 1 },
  },
  {
    id: "b2",
    label: "پیشرفته",
    hint: "B2+",
    scores: { monthly: 0, quarterly: 1, annual: 2, founders: 3 },
  },
];

const TIMES: Option[] = [
  {
    id: "t10",
    label: "۱۰ دقیقه",
    scores: { monthly: 3, quarterly: 2, annual: 0, founders: 0 },
  },
  {
    id: "t20",
    label: "۲۰ دقیقه",
    scores: { monthly: 1, quarterly: 3, annual: 1, founders: 1 },
  },
  {
    id: "t45",
    label: "۴۵ دقیقه",
    scores: { monthly: 0, quarterly: 1, annual: 3, founders: 3 },
  },
];

const GOALS: Option[] = [
  {
    id: "travel",
    label: "سفر",
    scores: { monthly: 3, quarterly: 2, annual: 0, founders: 0 },
  },
  {
    id: "work",
    label: "کار",
    scores: { monthly: 1, quarterly: 1, annual: 3, founders: 2 },
  },
  {
    id: "exam",
    label: "آزمون",
    scores: { monthly: 0, quarterly: 2, annual: 3, founders: 3 },
  },
];

const SESSIONS: Option[] = [
  {
    id: "s2",
    label: "۲ جلسه",
    scores: { monthly: 3, quarterly: 2, annual: 0, founders: 0 },
  },
  {
    id: "s4",
    label: "۴ جلسه",
    scores: { monthly: 1, quarterly: 3, annual: 2, founders: 1 },
  },
  {
    id: "s7",
    label: "هر روز",
    scores: { monthly: 0, quarterly: 1, annual: 3, founders: 3 },
  },
];

const BUDGETS: Option[] = [
  {
    id: "b200",
    label: "زیر ۲۰۰ هزار",
    hint: "در ماه",
    scores: { monthly: 3, quarterly: 2, annual: 1, founders: 0 },
  },
  {
    id: "b500",
    label: "تا ۵۰۰ هزار",
    hint: "در ماه",
    scores: { monthly: 2, quarterly: 3, annual: 2, founders: 0 },
  },
  {
    id: "bno",
    label: "محدودیت ندارد",
    scores: { monthly: 0, quarterly: 1, annual: 2, founders: 3 },
  },
];

const SCORED_IDS = ["monthly", "quarterly", "annual", "founders"];

function findOption(list: Option[], id: string | null) {
  return list.find((option) => option.id === id) ?? null;
}

/* ---------- جدول مقایسه ---------- */

const COLUMNS = [
  { id: "free", label: "رایگان" },
  { id: "monthly", label: "ماهانه" },
  { id: "quarterly", label: "سه‌ماهه" },
  { id: "annual", label: "سالانه" },
  { id: "founders", label: "بنیان‌گذاران" },
];

const COMPARISON: { label: string; values: string[] }[] = [
  {
    label: 'مدت دسترسی',
    values: ['همیشگی', '۱ ماه', '۳ ماه', '۱ سال', 'مادام‌العمر'],
  },
  {
    label: 'درس‌ها',
    values: ['سفارش در کافه', 'به‌همراه سناریوهای تازه', 'به‌همراه سناریوهای تازه', 'به‌همراه سناریوهای تازه', 'به‌همراه سناریوهای تازه'],
  },
  {
    label: 'چهار ابزار',
    values: ['دارد', 'دارد', 'دارد', 'دارد', 'دارد'],
  },
  {
    label: 'مرور فاصله‌دار واژه',
    values: ['دارد', 'دارد', 'دارد', 'دارد', 'دارد'],
  },
  {
    label: 'پشتیبانی مستقیم',
    values: ['—', 'دارد', 'دارد', 'دارد', 'دارد'],
  },
  {
    label: 'قیمت (تومان)',
    values: ['۰', '۳۴۹٬۰۰۰', '۹۶۹٬۰۰۰', '۲٬۹۹۰٬۰۰۰', '۹٬۹۰۰٬۰۰۰'],
  },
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

function ChoiceGroup({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: Option[];
  value: string | null;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.option}
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
          >
            {option.label}
            {option.hint ? <span className={styles.optionHint}>{option.hint}</span> : null}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function SubscriptionPage() {
  const { ready, profile } = useRequireProfile();
  const [selected, setSelected] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [goal, setGoal] = useState<string | null>(null);
  const [sessions, setSessions] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [advised, setAdvised] = useState(false);

  const answered = [level, time, goal, sessions, budget].filter(Boolean).length;

  const recommended = useMemo(() => {
    if (!advised) return [];
    const answers = [
      findOption(LEVELS, level),
      findOption(TIMES, time),
      findOption(GOALS, goal),
      findOption(SESSIONS, sessions),
      findOption(BUDGETS, budget),
    ];
    if (answers.some((answer) => !answer)) return [];

    const totals = SCORED_IDS.map((id) => ({
      id,
      score: answers.reduce((sum, answer) => sum + (answer?.scores[id] ?? 0), 0),
    }));

    totals.sort(
      (a, b) => b.score - a.score || SCORED_IDS.indexOf(a.id) - SCORED_IDS.indexOf(b.id),
    );

    return totals.slice(0, 2).map((entry) => entry.id);
  }, [advised, level, time, goal, sessions, budget]);

  const resetAnswers = () => {
    setLevel(null);
    setTime(null);
    setGoal(null);
    setSessions(null);
    setBudget(null);
    setAdvised(false);
  };

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  const chosen = ALL_PLANS.find((plan) => plan.id === selected) ?? null;
  const recommendedNames = recommended
    .map((id) => ALL_PLANS.find((plan) => plan.id === id)?.name)
    .filter(Boolean);

  const choose = (id: string) =>
    setSelected((current) => (current === id ? null : id));

  const rankOf = (id: string) => recommended.indexOf(id);

  return (
    <div className={ui.page}>
      <header className={ui.head}>
        <h1 className={ui.title}>پلن‌ها و قیمت‌ها</h1>
        <p className={ui.lead}>
          پلن رایگان همین حالا کار می‌کند. پرداخت آنلاین هنوز فعال نیست و
          قیمت پلن‌های دیگر فقط برای اطلاع است.
        </p>
      </header>

      {/* ---------- نوار پیشنهاد ---------- */}
      <section className={styles.toolbar} aria-labelledby="toolbar-heading">
        <h2 id="toolbar-heading" className={styles.toolbarTitle}>
          کدام پلن برای شما؟
        </h2>

        <div className={styles.groups}>
          <ChoiceGroup legend="سطح" options={LEVELS} value={level} onChange={setLevel} />
          <ChoiceGroup
            legend="زمان در روز"
            options={TIMES}
            value={time}
            onChange={setTime}
          />
          <ChoiceGroup legend="هدف" options={GOALS} value={goal} onChange={setGoal} />
          <ChoiceGroup
            legend="جلسه در هفته"
            options={SESSIONS}
            value={sessions}
            onChange={setSessions}
          />
          <ChoiceGroup legend="بودجه" options={BUDGETS} value={budget} onChange={setBudget} />
        </div>

        <div className={styles.advise}>
          <button
            type="button"
            className={ui.button}
            disabled={answered < 5}
            onClick={() => setAdvised(true)}
          >
            پیشنهاد پلن
          </button>
          <span className={styles.progress}>{fa(answered)} از ۵ پاسخ</span>
          {advised ? (
            <button type="button" className={ui.ghost} onClick={resetAnswers}>
              شروع دوباره
            </button>
          ) : null}
        </div>

        <p
          className={`${styles.result}${advised && recommendedNames.length > 0 ? ` ${styles.resultReady}` : ""}`}
          aria-live="polite"
        >
          {advised && recommendedNames.length > 0 ? (
            <>
              پیشنهاد ما: <strong>{recommendedNames.join(" و ")}</strong>
            </>
          ) : advised ? (
            "برای دیدن پیشنهاد، هر پنج گزینه را انتخاب کن."
          ) : answered < 5 ? (
            "پاسخ‌ها را انتخاب کن و «پیشنهاد پلن» را بزن."
          ) : (
            "همهٔ پاسخ‌ها انتخاب شد؛ دکمهٔ «پیشنهاد پلن» را بزن."
          )}
        </p>
      </section>

      {chosen ? (
        <div className={styles.panel} role="status" aria-live="polite">
          <div>
            <p className={styles.panelTitle}>پلن {chosen.name} انتخاب شد</p>
            <p className={styles.panelText}>
              پرداخت آنلاین هنوز فعال نیست؛ همین‌که باز شود، از همین صفحه
              خبر می‌دهیم. انتخاب فعلی جایی ذخیره نمی‌شود.
            </p>
          </div>
          <Link href="/support" className={ui.button}>
            وضعیت پرداخت
          </Link>
        </div>
      ) : null}

      {/* ---------- پلن‌ها ---------- */}
      <section className={styles.section} aria-labelledby="plans-heading">
        <h2 id="plans-heading" className={styles.sectionTitle}>
          پلن‌ها
        </h2>

        <ul className={styles.plans}>
          {PLANS.map((plan) => {
            const isSelected = selected === plan.id;
            const rank = rankOf(plan.id);
            return (
              <li key={plan.id} className={styles.item}>
                <article
                  className={`${styles.card}${
                    rank === 0 ? ` ${styles.recommend}` : ""
                  }${rank === 1 ? ` ${styles.recommendAlt}` : ""}`}
                  data-selected={isSelected ? "true" : undefined}
                >
                  <div className={styles.cardTop}>
                    <h3 className={styles.name}>{plan.name}</h3>
                    {rank === 0 ? (
                      <span className={styles.tag}>پیشنهاد اصلی</span>
                    ) : rank === 1 ? (
                      <span className={styles.tagAlt}>پیشنهاد دوم</span>
                    ) : null}
                  </div>

                  <Price value={plan.price} gold={rank === 0} />
                  <p className={styles.period}>{plan.period}</p>
                  <p className={`${styles.note}${rank === 0 ? ` ${styles.noteGold}` : ""}`}>
                    {plan.note}
                  </p>

                  <FeatureList items={plan.features} />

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
      </section>

      {/* ---------- بنیان‌گذاران: کارت + توضیح بیرون از کارت ---------- */}
      <section className={styles.founders} aria-labelledby="founders-heading">
        <article
          className={`${styles.card} ${styles.foundersCard}${
            rankOf(FOUNDERS.id) === 0 ? ` ${styles.recommend}` : ""
          }${rankOf(FOUNDERS.id) === 1 ? ` ${styles.recommendAlt}` : ""}`}
          data-selected={selected === FOUNDERS.id ? "true" : undefined}
        >
          <div className={styles.cardTop}>
            <h3 className={styles.name}>{FOUNDERS.name}</h3>
            {rankOf(FOUNDERS.id) === 0 ? (
              <span className={styles.tag}>پیشنهاد اصلی</span>
            ) : rankOf(FOUNDERS.id) === 1 ? (
              <span className={styles.tagAlt}>پیشنهاد دوم</span>
            ) : (
              <span className={styles.tag}>محدود</span>
            )}
          </div>

          <Price value={FOUNDERS.price} gold={rankOf(FOUNDERS.id) === 0} />
          <p className={styles.period}>{FOUNDERS.period}</p>
          <p
            className={`${styles.note}${
              rankOf(FOUNDERS.id) === 0 ? ` ${styles.noteGold}` : ""
            }`}
          >
            {FOUNDERS.note}
          </p>

          <FeatureList items={FOUNDERS.features} />

          <div className={styles.foot}>
            {selected === FOUNDERS.id ? (
              <span className={styles.chosen}>
                <Check />
                انتخاب‌شده
              </span>
            ) : null}
            <SelectButton
              id={FOUNDERS.id}
              selected={selected === FOUNDERS.id}
              onSelect={choose}
            />
          </div>
        </article>

        <div className={styles.foundersInfo}>
          <h2 id="founders-heading" className={styles.foundersTitle}>
            پلن بنیان‌گذاران چیست؟
          </h2>
          <p className={styles.foundersText}>
            یک پرداخت یک‌باره به‌جای اشتراک ماهانه: با ۹٬۹۰۰٬۰۰۰ تومان، دسترسی
            مادام‌العمر به همهٔ نسخه‌های لئولرن را می‌گیری و دیگر لازم نیست هر ماه یا هر سال
            تمدید کنی. این پلن برای ۱۰۰ نفر اول باز است و شامل همهٔ امکانات پلن
            سالانه به‌همراه نشان بنیان‌گذار و دسترسی زودتر به محتوای تازه است.
          </p>
          <p className={styles.foundersText}>
            <strong>برای چه کسانی است؟</strong> کسانی که تصمیمشان قطعی است و
            می‌خواهند یک‌بار برای همیشه هزینه کنند؛ کسانی که می‌خواهند محتوای جدید
            را پیش از بقیه ببینند؛ و کسانی که می‌خواهند بخشی از ساخت لئولرن باشند.
            اگر تازه شروع کرده‌ای یا هنوز مطمئن نیستی، پلن ماهانه انتخاب
            کم‌ریسک‌تری است.
          </p>
          <p className={styles.foundersNote}>
            دسترسی مادام‌العمر به همهٔ نسخه‌هاست؛ لازم نیست دوباره خرید کنی.
          </p>
        </div>
      </section>

      {/* ---------- جدول مقایسه ---------- */}
      <section className={styles.compare} aria-labelledby="compare-heading">
        <h2 id="compare-heading" className={styles.sectionTitle}>
          مقایسهٔ کامل پلن‌ها
        </h2>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className={styles.srOnly}>
              مقایسهٔ امکانات پلن رایگان، ماهانه، سه‌ماهه، سالانه و بنیان‌گذاران
            </caption>
            <thead>
              <tr>
                <th scope="col">امکان</th>
                {COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    scope="col"
                    className={rankOf(column.id) === 0 ? styles.colRecommend : undefined}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td
                      key={COLUMNS[index].id}
                      className={
                        rankOf(COLUMNS[index].id) === 0 ? styles.colRecommend : undefined
                      }
                    >
                      {value === "—" ? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className={styles.srOnly}>شامل نمی‌شود</span>
                        </>
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={styles.footNote}>* گفتگوی نامحدود با سقف استفادهٔ منصفانه.</p>
      </section>
    </div>
  );
}
