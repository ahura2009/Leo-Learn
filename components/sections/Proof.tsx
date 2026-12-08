import { Reveal } from "@/components/ui/Reveal";
import { scenarioMeta } from "@/app/App/lib/scenarios";
import { fa } from "@/lib/fa";
import styles from "./Proof.module.css";

/* بلوک اثبات — زیر هیرو و قبل از هر ادعای دیگر.
   چون هنوز کاربر و نقل‌قول واقعی وجود ندارد، اینجا فقط عددهای واقعی
   و یک ردیف «چه چیزی هنوز نیست» می‌آید. هیچ نظر، ستاره یا لوگوی ساختگی
   در این بخش نیست. */

const total = scenarioMeta.length;
const ready = scenarioMeta.filter((item) => item.available).length;

const facts = [
  {
    value: fa(ready),
    label: "درس کامل",
    hint: "سفارش در کافه · ۱۱ دقیقه",
  },
  {
    value: fa(total),
    label: "موقعیت در نقشهٔ راه",
    hint: "یکی‌یکی منتشر می‌شوند",
  },
  {
    value: "۴",
    label: "ابزار مستقل",
    hint: "بررسی متن، دیکشنری، فلش‌کارت، تلفظ",
  },
  {
    value: "۰",
    label: "ادعای بدون پشتوانه",
    hint: "بدون نظر ساختگی، بدون عدد ساختگی",
  },
];

export function Proof() {
  return (
    <section className={styles.proof} aria-labelledby="proof-title">
      <Reveal className={styles.inner}>
        <div className={styles.head}>
          <h2 id="proof-title" className={styles.title}>
            نسخهٔ اول، بدون اغراق
          </h2>
          <p className={styles.lead}>
            لئو لرن تازه شروع کرده. این‌ها چیزهایی است که همین حالا کار
            می‌کند — و چیزهایی که هنوز نیست.
          </p>
        </div>

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.value}>{fact.value}</dt>
              <dd className={styles.label}>
                {fact.label}
                <span className={styles.hint}>{fact.hint}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className={styles.honest}>
          <strong>هنوز نیست:</strong> چت آزاد با لئو، ضبط صدا و بازخورد تلفظ،
          و سناریوهای بعدی. هر کدام که آماده شد، همین‌جا اعلام می‌شود.
        </p>
      </Reveal>
    </section>
  );
}
