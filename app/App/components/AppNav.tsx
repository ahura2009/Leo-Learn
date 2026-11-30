"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AppNav.module.css";

/* منوی اپ، دسته‌بندی‌شده. روی دسکتاپ ستونِ کناری راست و روی باریک‌تر
   نوار پایین — همان لندینگ، فقط جای دیگر. «امروز» تنها می‌آید و بقیه
   زیر تیترهای مربوط: یادگیری، ابزارها و حساب. */

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

type NavGroup = {
  /** تیتر گروه؛ گروه اول تیتر ندارد. */
  title?: string;
  /** اگر تیتر به صفحه‌ای مثل فهرست ابزارها برود. */
  href?: string;
  /** رنگ آیکون‌های همین گروه. */
  tone?: "learn" | "tools" | "account";
  items: NavItem[];
};

const groups: NavGroup[] = [
  {
    items: [{ href: "/App", label: "امروز", icon: "home" }],
  },
  {
    title: "یادگیری",
    tone: "learn",
    items: [
      { href: "/App/review", label: "تمرین", icon: "repeat" },
      { href: "/App/practice", label: "سناریوها", icon: "pin" },
      { href: "/App/grammar", label: "گرامر", icon: "grammar" },
      { href: "/App/tools/cards", label: "فلش‌کارت‌ها", icon: "cards" },
      { href: "/App/tools/pronounce", label: "تلفظ", icon: "speaker" },
    ],
  },
  {
    title: "ابزارها",
    href: "/App/tools",
    tone: "tools",
    items: [
      { href: "/App/tools/text", label: "بررسی متن", icon: "text" },
      { href: "/App/tools/dictionary", label: "دیکشنری", icon: "dictionary" },
    ],
  },
  {
    title: "حساب",
    tone: "account",
    items: [
      { href: "/App/progress", label: "پیشرفت", icon: "chart" },
      { href: "/App/achievements", label: "دستاوردها", icon: "trophy" },
      { href: "/App/profile", label: "پروفایل", icon: "user" },
      { href: "/App/settings", label: "تنظیمات", icon: "settings" },
      { href: "/App/subscription", label: "اشتراک", icon: "spark" },
    ],
  },
];

/* آیکون‌های منو — از صفحهٔ «امروز» هم استفاده می‌شوند تا همه‌جا
   یک مجموعه باشد. */
export function NavIcon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.05,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "home") {
    return (
      <svg {...common}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
      </svg>
    );
  }
  if (name === "repeat") {
    return (
      <svg {...common}>
        <path d="M20 12a8 8 0 1 1-2.4-5.7" />
        <path d="M20 4.2v4.2h-4.2" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s-6.5-5.4-6.5-10.3a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" />
        <circle cx="12" cy="10.4" r="2.4" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }
  if (name === "grammar") {
    return (
      <svg {...common}>
        <path d="M12 6.6C10.2 5.2 7.8 4.6 5 4.6v13c2.8 0 5.2.6 7 2" />
        <path d="M12 6.6c1.8-1.4 4.2-2 7-2v13c-2.8 0-5.2.6-7 2" />
        <path d="M12 6.6v13" />
      </svg>
    );
  }
  if (name === "cards") {
    return (
      <svg {...common}>
        <rect x="3.5" y="6.5" width="17" height="13" rx="2.5" />
        <path d="M6.5 3.5h11" />
      </svg>
    );
  }
  if (name === "speaker") {
    return (
      <svg {...common}>
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    );
  }
  if (name === "text") {
    return (
      <svg {...common}>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4" />
        <path d="M9 12h6" />
        <path d="M9 16h4" />
      </svg>
    );
  }
  if (name === "dictionary") {
    return (
      <svg {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
        <path d="M9 8h6" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="M12 3.5 14 9.5l6 2-6 2-2 6-2-6-6-2 6-2z" />
      </svg>
    );
  }
  if (name === "settings") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3.1" />
        <path d="M19.2 14.4a1.6 1.6 0 0 0 .32 1.77l.06.06a1.9 1.9 0 1 1-2.69 2.69l-.06-.06a1.6 1.6 0 0 0-1.77-.32 1.6 1.6 0 0 0-.97 1.47V20a1.9 1.9 0 1 1-3.8 0v-.08a1.6 1.6 0 0 0-1.05-1.47 1.6 1.6 0 0 0-1.77.32l-.06.06a1.9 1.9 0 1 1-2.69-2.69l.06-.06a1.6 1.6 0 0 0 .32-1.77 1.6 1.6 0 0 0-1.47-.97H4a1.9 1.9 0 1 1 0-3.8h.08a1.6 1.6 0 0 0 1.47-1.05 1.6 1.6 0 0 0-.32-1.77l-.06-.06a1.9 1.9 0 1 1 2.69-2.69l.06.06a1.6 1.6 0 0 0 1.77.32h.08A1.6 1.6 0 0 0 10.8 4.6V4a1.9 1.9 0 1 1 3.8 0v.08a1.6 1.6 0 0 0 .97 1.47 1.6 1.6 0 0 0 1.77-.32l.06-.06a1.9 1.9 0 1 1 2.69 2.69l-.06.06a1.6 1.6 0 0 0-.32 1.77v.08a1.6 1.6 0 0 0 1.47.97H20a1.9 1.9 0 1 1 0 3.8h-.08a1.6 1.6 0 0 0-1.47.97z" />
      </svg>
    );
  }
  if (name === "trophy") {
    return (
      <svg {...common}>
        <path d="M7.5 3.8h9v5.4a4.5 4.5 0 0 1-9 0z" />
        <path d="M7.5 5.4H4.6v1.2a3.2 3.2 0 0 0 3.2 3.2" />
        <path d="M16.5 5.4h2.9v1.2a3.2 3.2 0 0 1-3.2 3.2" />
        <path d="M12 13.7v3" />
        <path d="M8.6 20h6.8l-.7-3.3H9.3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function AppNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/App") return /\/App\/?$/.test(pathname);
    /* فهرست ابزارها فقط روی خودش روشن است، نه روی صفحهٔ هر ابزار. */
    if (href === "/App/tools") return /\/App\/tools\/?$/.test(pathname);
    return pathname.includes(href);
  };

  return (
    <nav className={styles.nav} aria-label="منوی اپ">
      {groups.map((group) => (
        <div
          key={group.title ?? "main"}
          className={styles.group}
          role={group.title ? "group" : undefined}
          aria-label={group.title}
        >
          {group.title ? (
            group.href ? (
              <Link
                href={group.href}
                className={`${styles.sectionLink} ${
                  isActive(group.href) ? styles.sectionActive : ""
                }`}
                aria-current={isActive(group.href) ? "page" : undefined}
              >
                {group.title}
              </Link>
            ) : (
              <span className={styles.sectionLabel}>{group.title}</span>
            )
          ) : null}

          <ul className={styles.list}>
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.item} ${
                    isActive(item.href) ? styles.active : ""
                  }`}
                  data-tone={group.tone ?? "learn"}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <span className={styles.iconTile} aria-hidden="true">
                    <NavIcon name={item.icon} />
                  </span>
                  <span className={styles.label}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
