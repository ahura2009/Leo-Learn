"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Faq.module.css";

/* هر پاسخ فقط چیزی را می‌گوید که در کد اجرا شده — فهرست کامل در
   docs/truth.md. اولین سؤال باز است تا صفحه خالی به نظر نرسد. */

const faqs = [
  {
    q: "چطور شروع کنم؟ باید ثبت‌نام کنم؟",
    a: "نه. درس «سفارش در کافه» بدون ثبت‌نام باز می‌شود و می‌توانی تا آخر بروی؛ پیشرفتش ذخیره نمی‌شود. اگر خواستی ادامه بدهی و پیشرفتت بماند، با شمارهٔ موبایل و رمز حساب می‌سازی و کد پیامکی را تأیید می‌کنی.",
  },
  {
    q: "هر درس چقدر طول می‌کشد و هر روز چقدر وقت لازم است؟",
    a: "درس کافه حدود ۱۱ دقیقه است و از پنج مرحله ساخته شده: گوش کن، انتخاب کن، جمله بساز، گفت‌وگو و نتیجه. ده تا پانزده دقیقه در روز بسه و می‌توانی وسط درس ولش کنی و بعد از همان مرحله ادامه بدهی.",
  },
  {
    q: "لئو کیه و چطور با من تمرین می‌کند؟",
    a: "لئو همراه تمرین است و در هر سناریو نقش همان موقعیت را دارد — در کافه پشت پیشخوان است. در مرحلهٔ گفت‌وگو، جملهٔ تو را با جملهٔ هدف مقایسه می‌کند و اگر جا بمانی با یک جملهٔ کوتاه راهنمایی می‌کند. این گفت‌وگو نوبت‌های از پیش نوشته‌شده دارد؛ چت آزاد با لئو هنوز نیست.",
  },
  {
    q: "صدا هم دارد؟ تلفظم تصحیح می‌شود؟",
    a: "صدا دارد: جمله‌های انگلیسی با موتور صدای مرورگر پخش می‌شوند. ولی ضبط صدا و مقایسهٔ تلفظ هنوز نیست — در نسخهٔ بعدی می‌آید و تا آن موقع ادعایش را نمی‌کنیم.",
  },
  {
    q: "هزینه‌اش چقدر است؟ چطور پرداخت کنم؟",
    a: "الان همه‌چیز رایگان است. پرداخت آنلاین هنوز فعال نشده و هیچ مبلغی گرفته نمی‌شود؛ قیمت پلن‌ها در بخش قیمت‌ها آمده، اما تا باز شدن درگاه، فقط برای اطلاع است.",
  },
  {
    q: "داده‌ام کجا ذخیره می‌شود؟ پیشرفتم روی دستگاه دیگر هست؟",
    a: "حساب و پروفایل روی سرور است؛ پیشرفت درس در مرورگر همین دستگاه ذخیره می‌شود. یعنی روی دستگاه دیگر همان پیشرفت را نمی‌بینی. جزئیات در صفحهٔ حریم خصوصی آمده است.",
  },
  {
    q: "مشکلی داشتم کجا بگویم؟",
    a: "صفحهٔ پشتیبانی وضعیت کانال تماس را می‌گوید و کارهایی را که خودت می‌توانی انجام دهی فهرست می‌کند — از پاک کردن پیشرفت تا حذف حساب.",
  },
];

/* شمارهٔ فارسیِ دو رقمی برای ستون شماره‌ها */
const faDigits = (n: number) =>
  String(n)
    .padStart(2, "0")
    .replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export function Faq() {
  // اولین سؤال از اول باز است؛ بقیه مستقل باز و بسته می‌شوند.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className={styles.eyebrow}>قبل از شروع</span>
          <h2 id="faq-title" className={styles.title}>
            سؤالات متداول
          </h2>
          <p className={styles.lead}>
            هفت پرسشی که بیشتر از همه پرسیده می‌شود — بی‌پرده و مطابق آنچه
            واقعاً در اپ هست.
          </p>
        </Reveal>

        <div className={styles.list}>
          {faqs.map((item, index) => {
            const isOpen = open === index;

            return (
              <Reveal key={item.q} delay={Math.min(index, 5) * 60}>
                <div
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                >
                  <h3 className={styles.questionHeading}>
                    <button
                      type="button"
                      className={styles.question}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                    >
                      <span className={styles.num} aria-hidden="true">
                        {faDigits(index + 1)}
                      </span>

                      <span className={styles.questionText}>{item.q}</span>

                      <span className={styles.icon} aria-hidden="true">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M12 5v14" className={styles.iconBar} />
                          <path d="M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  {/* ارتفاع با 0fr → 1fr باز می‌شود؛ بدون نیاز به اندازه‌گیری JS */}
                  <div
                    className={styles.answerWrap}
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.answerInner}>
                      <p className={styles.answer}>{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
