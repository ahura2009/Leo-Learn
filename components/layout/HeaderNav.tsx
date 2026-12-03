"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const navItems = [
  { label: "فلش‌کارت‌ها", href: "/App/tools/cards" },
  { label: "گرامر", href: "/App/grammar" },
  { label: "تمرین", href: "/App/practice" },
  { label: "دیکشنری", href: "/App/tools/dictionary" },
];

export function HeaderNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav id="site-menu" className={styles.nav} aria-label="منوی اصلی">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navLink} ${
              isActive ? styles.navLinkActive : ""
            }`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate?.()}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
