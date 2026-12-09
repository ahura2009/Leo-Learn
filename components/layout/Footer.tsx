import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/brand/Logo";
import { assetPath } from "@/lib/asset-path";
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
   هر ردیف فقط آیکون یا لوگو و نشانی است؛ نام کانال در aria-label می‌آید. */
const { phone, phoneDisplay, telegram, bale, email } = SITE.support;

const strokeIcon = (children: React.ReactNode) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const contactItems = [
  phone
    ? {
        key: "phone",
        label: "تلفن",
        value: fa(phoneDisplay),
        href: `tel:${phone}`,
        ltr: true,
        external: false,
        icon: strokeIcon(
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />,
        ),
      }
    : null,
  email
    ? {
        key: "email",
        label: "ایمیل",
        value: email,
        href: `mailto:${email}`,
        ltr: true,
        external: false,
        icon: strokeIcon(
          <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 6 10-6" />
          </>,
        ),
      }
    : null,
  {
    key: "ticket",
    label: "پشتیبانی",
    value: "ارسال تیکت",
    href: "/support",
    ltr: false,
    external: false,
    icon: strokeIcon(
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />,
    ),
  },
  telegram
    ? {
        key: "telegram",
        label: "تلگرام",
        value: `@${telegram}`,
        href: telegramHref(telegram),
        ltr: true,
        external: true,
        icon: <SocialLogo src="/images/brand/telegram.svg" />,
      }
    : null,
  bale
    ? {
        key: "bale",
        label: "بله",
        value: `@${bale}`,
        href: baleHref(bale),
        ltr: true,
        external: true,
        icon: <SocialLogo src="/images/brand/bale.svg" />,
      }
    : null,
].filter(Boolean) as {
  key: string;
  label: string;
  value: string;
  href: string;
  ltr: boolean;
  external: boolean;
  icon: React.ReactNode;
}[];

/* لوگوی رسمی تلگرام و بله — نشان‌های اصلی، بدون تغییر رنگ. */
function SocialLogo({ src }: { src: string }) {
  return (
    <Image
      src={assetPath(src)}
      alt=""
      width={20}
      height={20}
      unoptimized
      className={styles.socialLogo}
    />
  );
}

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

        {/* ارتباط با ما — روی پس‌زمینهٔ خود فوتر */}
        <div className={styles.contact}>
          <h2 className={styles.columnTitle}>ارتباط با ما</h2>

          <ul className={styles.contactList}>
            {contactItems.map((item) => {
              const body = (
                <>
                  <span className={styles.contactIcon} aria-hidden="true">
                    {item.icon}
                  </span>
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
                    <Link
                      href={item.href}
                      className={styles.contactRow}
                      aria-label={`${item.label}: ${item.value}`}
                    >
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className={styles.contactRow}
                      aria-label={`${item.label}: ${item.value}`}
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
