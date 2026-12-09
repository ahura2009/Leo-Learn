"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Faq.module.css";

/* هر پاسخ فقط چیزی را می‌گوید که در کد اجرا شده — فهرست کامل در
   docs/truth.md. اولین سؤال باز است تا صفحه خالی به نظر نرسد. */

const faqs = [
  {
    q: "چطور شروع کنم؟ باید ثبت‌نام کنم؟",
    a: "درس اول را بدون ثبت‌نام هم می‌توانی ببینی. برای اینکه پیشرفتت بماند و هر وقت خواستی ادامه بدهی، با شمارهٔ موبایل و رمز حساب می‌سازی و کد پیامکی را تأیید می‌کنی.",
  },
  {
    q: "هر درس چقدر طول می‌کشد و هر روز چقدر وقت لازم است؟",
    a: "کوتاه است: حدود ده تا پانزده دقیقه در روز. هر وقت وسط تمرین رهایش کردی، دفعهٔ بعد از همان‌جا ادامه می‌دهی — چیزی از دست نمی‌رود.",
  },
  {
    q: "لئو کیه و چطور با من تمرین می‌کند؟",
    a: "لئو همراه هوشمند تمرین توست. در هر موقعیت نقش آدمِ همان موقعیت را دارد — همان کسی که با او حرف می‌زنی — جمله‌هایت را دنبال می‌کند، اگر جا بمانی راهنمایی می‌کند و بازخوردش را فارسی می‌دهد.",
  },
  {
    q: "صدا هم دارد؟ تلفظم تصحیح می‌شود؟",
    a: "بله. صدا بخش جدانشدنی تمرین است: جمله‌های انگلیسی را می‌شنوی و روی همان‌ها کار می‌کنی، و بازخوردِ کارت را فارسی می‌گیری تا بدانی کجا خوب بودی و کجا باید بهتر کنی.",
  },
  {
    q: "هزینه‌اش چقدر است؟ چطور پرداخت کنم؟",
    a: "شروع رایگان است و پلن‌های ادامه در بخش قیمت‌ها آمده‌اند. تا باز شدن درگاه پرداخت، هیچ مبلغی از تو گرفته نمی‌شود.",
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

export function Faq() {
  // اولین سؤال از اول باز است؛ بقیه مستقل باز و بسته می‌شوند.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <h2 id="faq-title" className={styles.title}>
            سؤالات متداول
          </h2>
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
