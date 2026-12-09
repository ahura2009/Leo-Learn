import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SITE } from "@/lib/site";
import { CtaLink } from "@/components/ui/CtaLink";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "محصول",
    links: [
      { label: "دغدغه‌ها", href: "#features" },
      { label: "روش کار", href: "#how" },
      { label: "سناریوها", href: "#scenarios" },
      { label: "اشتراک‌ها", href: "#pricing" },
    ],
  },
  {
    title: "یادگیری",
    links: [
      { label: "مسیر یادگیری", href: "#path" },
      { label: "آشنایی با لئو", href: "#leo" },
      { label: "سؤالات متداول", href: "#faq" },
    ],
  },
  {
    title: "حساب و قوانین",
    links: [
      { label: "قوانین استفاده", href: "/rules" },
      { label: "حریم خصوصی", href: "/privacy" },
      { label: "بازگشت وجه", href: "/refund" },
      { label: "پشتیبانی", href: "/support" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* برند — ستون پهن */}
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

        {/* ستون‌های لینک */}
        <nav className={styles.columns} aria-label="لینک‌های پانوشت">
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
