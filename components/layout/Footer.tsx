import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SITE, baleHref, telegramHref } from "@/lib/site";
import { fa } from "@/lib/fa";
import styles from "./Footer.module.css";

/* سه گروه لینک، هر کدام یک موضوع روشن:
   خودِ محصول، راهِ شروع، و چیزهایی که باید بدانی. */
const columns = [
  {
    title: "محصول",
    links: [
      { label: "سناریوها", href: "#scenarios" },
      { label: "روش کار", href: "#how" },
      { label: "مسیر یادگیری", href: "#path" },
      { label: "اشتراک‌ها", href: "#pricing" },
    ],
  },
  {
    title: "شروع",
    links: [
      { label: "درس آزمایشی", href: SITE.demoHref },
      { label: "آشنایی با لئو", href: "#leo" },
      { label: "سؤالات متداول", href: "#faq" },
    ],
  },
  {
    title: "قوانین",
    links: [
      { label: "قوانین استفاده", href: "/rules" },
      { label: "حریم خصوصی", href: "/privacy" },
      { label: "بازگشت وجه", href: "/refund" },
    ],
  },
];

/* ستون تماس — فقط کانال‌هایی که در lib/site.ts پر شده‌اند.
   ایمیل عمداً خالی است و در فوتر نمی‌آید. */
const { phone, phoneDisplay, telegram, bale } = SITE.support;

const contactItems = [
  phone
    ? {
        key: "phone",
        name: "تلفن",
        value: fa(phoneDisplay),
        href: `tel:${phone}`,
        ltr: true,
        external: false,
        icon: (
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
        ),
      }
    : null,
  {
    key: "ticket",
    name: "پشتیبانی",
    value: "ارسال تیکت",
    href: "/support",
    ltr: false,
    external: false,
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />,
  },
  telegram
    ? {
        key: "telegram",
        name: "تلگرام",
        value: `@${telegram}`,
        href: telegramHref(telegram),
        ltr: true,
        external: true,
        icon: (
          <>
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </>
        ),
      }
    : null,
  bale
    ? {
        key: "bale",
        name: "بله",
        value: `@${bale}`,
        href: baleHref(bale),
        ltr: true,
        external: true,
        icon: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
      }
    : null,
].filter(Boolean) as {
  key: string;
  name: string;
  value: string;
  href: string;
  ltr: boolean;
  external: boolean;
  icon: React.ReactNode;
}[];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* برند — ستون راست */}
        <div className={styles.brand}>
          {/* لوگو + نام فارسی؛ لوگوی تصویری به‌تنهایی نام «لئو لرن» را نمی‌نویسد. */}
          <div className={styles.logo}>
            <span className={styles.logoMark} aria-hidden="true">
              <Logo className={styles.logoImage} />
            </span>
            <span className={styles.wordmark}>
              <strong className={styles.wordmarkFa}>لئو لرن</strong>
              <span className={styles.wordmarkEn}>Leo Lern</span>
            </span>
          </div>

          <p className={styles.about}>
            با لئو موقعیت‌های واقعی زندگی را تمرین کن — از سفارش در کافه تا
            مصاحبهٔ کاری — و از همان روز اول انگلیسی حرف بزن.
          </p>

          <Link href={SITE.demoHref} className={styles.cta}>
            {SITE.cta}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </Link>
        </div>

        {/* سه گروه لینک، کنار هم و با فاصلهٔ یکسان */}
        <nav className={styles.links} aria-label="لینک‌های پانوشت">
          {columns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h2 className={styles.columnTitle}>{column.title}</h2>

              <ul className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("#") ? (
                      <a href={link.href} className={styles.link}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={styles.link}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* ستون ارتباط با ما — کارت جدا تا از لینک‌ها تفکیک شود */}
        <div className={styles.contact}>
          <h2 className={styles.columnTitle}>ارتباط با ما</h2>

          <ul className={styles.contactList}>
            {contactItems.map((item) => {
              const body = (
                <>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {item.icon}
                    </svg>
                  </span>
                  <span className={styles.contactName}>{item.name}</span>
                  <span
                    className={styles.contactValue}
                    dir={item.ltr ? "ltr" : undefined}
                  >
                    {item.value}
                  </span>
                </>
              );

              return (
                <li key={item.key}>
                  {item.href.startsWith("/") ? (
                    <Link href={item.href} className={styles.contactRow}>
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className={styles.contactRow}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* نوار پایانی */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            © ۲۰۲۶ Leo Lern — همهٔ حقوق محفوظ است.
          </p>

          <a href="#top" className={styles.toTop}>
            بازگشت به بالا
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
