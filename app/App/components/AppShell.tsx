"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";
import { messageFor } from "../lib/auth/types";
import { useAuth } from "./AuthProvider";
import { useApp } from "./AppProvider";
import { AppNav } from "./AppNav";
import { Avatar } from "./Avatar";
import { LevelBadge } from "./LevelBadge";
import styles from "./AppShell.module.css";

/* شل اپ: هدر بالا، ستون ناوبری راست، محتوا وسط.
   صفحه‌های درس، onboarding و احراز هویت بدون ناوبری و بدون قاب
   نمایش داده می‌شوند. تا نشست روشن نشود، محتوای حساب‌دار رندر نمی‌شود. */

const barePaths = [
  "/App/onboarding",
  "/lesson",
  "/App/sign-in",
  "/App/sign-up",
  "/App/verify",
  "/App/forgot-password",
  "/App/reset-password",
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile } = useApp();
  const { status, error, refresh } = useAuth();

  const bare = barePaths.some((path) => pathname.includes(path));

  /* چون تا روشن‌شدن نشست، صفحهٔ فرزند رندر نمی‌شود، خود شل باید
     مهمان را به ورود بفرستد. */
  useEffect(() => {
    if (!bare && status === "anonymous") router.replace("/App/sign-in");
  }, [bare, status, router]);

  if (bare) {
    return <div className={styles.bare}>{children}</div>;
  }

  if (status === "loading" || status === "anonymous") {
    return (
      <StatusScreen
        title="در حال بررسی نشست…"
        text="یک لحظه؛ در حال بررسی ورود تو."
        loading
      />
    );
  }

  if (status === "unavailable") {
    return (
      <StatusScreen
        title="سرور احراز هویت در دسترس نیست"
        text={messageFor(error)}
        onRetry={refresh}
      />
    );
  }

  return (
    <div className={styles.shell}>
      <aside className={styles.side}>
        <div className={styles.sideTop}>
          <Link href="/" className={styles.brand} aria-label="لئو لرن">
            <span className={styles.brandMark}>
              <Logo className={styles.brandLogo} />
            </span>
            <span className={styles.brandText}>
              <strong className={styles.brandFa}>لئو لرن</strong>
              <span className={styles.brandEn}>Leo Learn</span>
            </span>
          </Link>

          {profile ? (
            <Link href="/App/profile" className={styles.who}>
              <span className={styles.whoAvatar}>
                <Avatar id={profile.avatar} name={profile.name} size={38} />
              </span>

              <span className={styles.whoText}>
                <strong className={styles.whoName}>{profile.name}</strong>
                <LevelBadge level={profile.level} size="sm" />
              </span>

              <svg
                className={styles.whoChevron}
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </Link>
          ) : null}
        </div>

        <AppNav />
      </aside>

      <main className={styles.main}>
        {/* کلید = مسیر: با هر جابه‌جایی، محتوای صفحه از نو سوار می‌شود و
            انیمیشن ورود صفحه و تیتر دوباره پخش می‌شود. */}
        <div key={pathname} className={styles.route}>
          {children}
        </div>
      </main>
    </div>
  );
}

function StatusScreen({
  title,
  text,
  loading = false,
  onRetry,
}: {
  title: string;
  text: string;
  loading?: boolean;
  onRetry?: () => void;
}) {
  return (
    <div className={styles.status}>
      <div className={styles.statusCard}>
        {loading ? (
          <span className={styles.statusSpinner} aria-hidden="true" />
        ) : (
          <span className={styles.statusIcon} aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3.6 21 20H3z" />
              <path d="M12 9.4v4.4" />
              <path d="M12 16.8h.01" />
            </svg>
          </span>
        )}

        <h1 className={styles.statusTitle}>{title}</h1>
        <p className={styles.statusText}>{text}</p>

        <div className={styles.statusActions}>
          {onRetry ? (
            <button type="button" className={styles.retry} onClick={onRetry}>
              تلاش دوباره
            </button>
          ) : null}
          <Link href="/App/sign-in" className={styles.statusLink}>
            صفحهٔ ورود
          </Link>
        </div>
      </div>
    </div>
  );
}
