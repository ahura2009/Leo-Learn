"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

/* CTA واحد لندینگ — یک برچسب، یک مقصد، و ثبت کلیک در یک جا.
   هر جا دکمهٔ اصلی می‌آید از همین استفاده می‌شود تا رویدادها یک‌شکل
   باشند و برچسب‌ها از هم جدا نشوند. */

export function CtaLink({
  href,
  className,
  where,
  children,
}: {
  href: string;
  className?: string;
  /** محل دکمه — برای تفکیک کلیک‌ها در گزارش */
  where: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => track("cta_click", { where })}
    >
      {children}
    </Link>
  );
}
