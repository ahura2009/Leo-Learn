import shell from "../shell.module.css";

/* آیکون‌های خطی که یک‌بار در صفحه تعریف می‌شوند و همهٔ کامپوننت‌ها با
   <use href="#..."> صدایشان می‌زنند. آیکون‌های رنگیِ برش‌خورده در UiIcon هستند. */
export function IconSprite() {
  return (
    <svg className={shell.sprite} aria-hidden="true" focusable="false">
      <defs>
        {/* پایه */}
        <symbol id="i-sun" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
          </g>
        </symbol>
        <symbol id="i-moon" viewBox="0 0 24 24">
          <path d="M20.4 14.7A8.7 8.7 0 0 1 9.3 3.6a8.7 8.7 0 1 0 11.1 11.1z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="m5.2 12.6 4.3 4.3L18.8 7.6" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="4.6" y="10.6" width="14.8" height="10.4" rx="3" fill="currentColor" />
          <path d="M8 10.6V8a4 4 0 0 1 8 0v2.6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path d="m12 2.8 2.85 5.8 6.35.9-4.6 4.5 1.1 6.35L12 17.35l-5.7 3 1.1-6.35-4.6-4.5 6.35-.9z" fill="currentColor" />
        </symbol>
        <symbol id="i-sparkle" viewBox="0 0 24 24">
          <path d="M12 1.8c.62 5.3 4.9 9.58 10.2 10.2-5.3.62-9.58 4.9-10.2 10.2-.62-5.3-4.9-9.58-10.2-10.2 5.3-.62 9.58-4.9 10.2-10.2z" fill="currentColor" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.6" />
            <path d="M12 7.2V12l3.3 2" />
          </g>
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M14.8 5.6 8.4 12l6.4 6.4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-hourglass" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 3.5h11M6.5 20.5h11" />
            <path d="M8 3.5c0 4 4 5.6 4 8.5s-4 4.5-4 8.5M16 3.5c0 4-4 5.6-4 8.5s4 4.5 4 8.5" />
          </g>
        </symbol>

        {/* مأموریت‌ها */}
        <symbol id="i-play" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M10.2 8.3 16 12l-5.8 3.7z" fill="currentColor" />
        </symbol>
        <symbol id="i-review" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12a8 8 0 0 1 8-8 8.7 8.7 0 0 1 6 2.5L20 8.4" />
            <path d="M20 3.8v4.6h-4.6" />
            <path d="M20 12a8 8 0 0 1-8 8 8.7 8.7 0 0 1-6-2.5L4 15.6" />
            <path d="M8.6 20h-4.6v-4.6" />
          </g>
        </symbol>
        <symbol id="i-headphones" viewBox="0 0 24 24">
          <path d="M4.2 14.4v-2.6a7.8 7.8 0 0 1 15.6 0v2.6" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <rect x="2.5" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
          <rect x="16.4" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
        </symbol>

        {/* نوع قسمت‌ها — Pictogramهای سادهٔ سفید روی دایرهٔ تیره؛ فقط یک
            جزئیات کوچک هم‌رنگِ روشن‌تر دایره (--k-detail) برای خوانایی. */}

        {/* شنیداری: هدفون */}
        <symbol id="k-listening" viewBox="0 0 24 24">
          <path d="M4 14.6v-2.8a8 8 0 0 1 16 0v2.8" fill="none" stroke="var(--k-main, var(--ll-on-primary))" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="2.4" y="12.4" width="6" height="8.8" rx="3" fill="var(--k-main, var(--ll-on-primary))" />
          <rect x="15.6" y="12.4" width="6" height="8.8" rx="3" fill="var(--k-main, var(--ll-on-primary))" />
          <rect x="4.4" y="14.2" width="2" height="5.2" rx="1" fill="var(--k-detail, var(--ep-lite))" />
          <rect x="17.6" y="14.2" width="2" height="5.2" rx="1" fill="var(--k-detail, var(--ep-lite))" />
        </symbol>

        {/* واژگان: کتاب باز */}
        <symbol id="k-vocabulary" viewBox="0 0 24 24">
          <path d="M12 6.4C10.3 4.9 8 4.2 4.9 4.5a1.5 1.5 0 0 0-1.35 1.5v10.4c0 1 .86 1.7 1.84 1.55 3-.42 5.4.14 6.61 1.55 1.21-1.41 3.61-1.97 6.61-1.55.98.15 1.84-.55 1.84-1.55V6a1.5 1.5 0 0 0-1.35-1.5c-3.1-.3-5.4.4-7.1 1.9z" fill="var(--k-main, var(--ll-on-primary))" />
          <path d="M12 7.2v12.4" fill="none" stroke="var(--k-detail, var(--ep-lite))" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>

        {/* گرامر: دفتر فنری */}
        <symbol id="k-grammar" viewBox="0 0 24 24">
          <rect x="6.2" y="3.4" width="14.4" height="17.2" rx="3.6" fill="var(--k-main, var(--ll-on-primary))" />
          <path d="M3 7.4h5.4M3 12h5.4M3 16.6h5.4" fill="none" stroke="var(--k-main, var(--ll-on-primary))" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10.6 12h6.2" fill="none" stroke="var(--k-detail, var(--ep-lite))" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>

        {/* مکالمه: دو حباب گفت‌وگو */}
        <symbol id="k-conversation" viewBox="0 0 24 24">
          <path d="M2.6 8.6a4.9 4.9 0 0 1 4.9-4.9h5.7a4.9 4.9 0 0 1 4.9 4.9v2.7a4.9 4.9 0 0 1-4.9 4.9h-1.6l-4 3.2v-3.35a4.9 4.9 0 0 1-5-4.75z" fill="var(--k-main, var(--ll-on-primary))" />
          <path d="M19 10.2a3.8 3.8 0 0 1 2.7 3.65v1.8a3.8 3.8 0 0 1-3.8 3.8h-.1v2.5l-3.3-2.75" fill="none" stroke="var(--k-main, var(--ll-on-primary))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>

        {/* مرور: دو فلش چرخشی */}
        <symbol id="k-review" viewBox="0 0 24 24">
          <g fill="none" stroke="var(--k-main, var(--ll-on-primary))" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.1 12a7.9 7.9 0 0 1 13.4-5.6l2 2" />
            <path d="M19.5 3.8v4.6h-4.6" />
            <path d="M19.9 12a7.9 7.9 0 0 1-13.4 5.6l-2-2" />
            <path d="M4.5 20.2v-4.6h4.6" />
          </g>
        </symbol>

        {/* آزمون: جام قهرمانی */}
        <symbol id="k-test" viewBox="0 0 24 24">
          <path d="M6.6 3.4h10.8v4.4a5.4 5.4 0 0 1-10.8 0z" fill="var(--k-main, var(--ll-on-primary))" />
          <path d="M6.8 5.2H4.2a.9.9 0 0 0-.9 1c.15 2.6 1.5 4.1 3.9 4.45M17.2 5.2h2.6a.9.9 0 0 1 .9 1c-.15 2.6-1.5 4.1-3.9 4.45" fill="none" stroke="var(--k-main, var(--ll-on-primary))" strokeWidth="2" strokeLinecap="round" />
          <rect x="10.7" y="12.2" width="2.6" height="3.4" fill="var(--k-main, var(--ll-on-primary))" />
          <rect x="7.2" y="15.2" width="9.6" height="2.5" rx="1.25" fill="var(--k-main, var(--ll-on-primary))" />
          <rect x="5.4" y="18.4" width="13.2" height="2.6" rx="1.3" fill="var(--k-main, var(--ll-on-primary))" />
        </symbol>

        {/* گزینه‌های شیت بیشتر */}
        <symbol id="i-club" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9.2" cy="8.6" r="3.1" />
            <path d="M3.6 19.6c.5-3.1 2.7-4.9 5.6-4.9s5.1 1.8 5.6 4.9" />
            <path d="M15.4 6a3 3 0 0 1 0 5.4" />
            <path d="M17.2 15.1c1.8.7 2.9 2.2 3.2 4.5" />
          </g>
        </symbol>
        <symbol id="i-pron" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.4h3.1l4.5-3.7v12.6l-4.5-3.7H4z" />
            <path d="M15 9a4.3 4.3 0 0 1 0 6" />
            <path d="M17.8 6.4a8.3 8.3 0 0 1 0 11.2" />
          </g>
        </symbol>

        {/* قدرت‌های ویژهٔ جاودانان و نشانه‌های رتبه */}
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 2.6 19.4 5.4v5.4c0 4.7-3 8.5-7.4 10.6-4.4-2.1-7.4-5.9-7.4-10.6V5.4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="m12 7.8 1.3 2.6 2.8.4-2 2 .5 2.8L12 14.3l-2.6 1.3.5-2.8-2-2 2.8-.4z" fill="currentColor" />
        </symbol>
        <symbol id="i-gift" viewBox="0 0 24 24">
          <rect x="3.6" y="9.8" width="16.8" height="4.2" rx="1.3" fill="currentColor" />
          <rect x="5.2" y="15" width="13.6" height="5.6" rx="1.6" fill="currentColor" />
          <path d="M12 9.6C10.4 6.4 8.4 4.8 6.8 5.4 5.2 6 5.6 8.4 7.8 9.2c1.2.4 2.8.3 4.2.2zM12 9.6c1.6-3.2 3.6-4.8 5.2-4.2 1.6.6 1.2 3-1 3.8-1.2.4-2.8.3-4.2.2z" fill="currentColor" />
          <rect x="11" y="15" width="2" height="5.6" fill="var(--ll-surface)" opacity="0.55" />
        </symbol>
        <symbol id="i-crown" viewBox="0 0 24 24">
          <path d="M3.4 7.6 7.6 11.4 12 4.2l4.4 7.2 4.2-3.8-1.6 10.2H5z" fill="currentColor" />
        </symbol>
        <symbol id="i-up" viewBox="0 0 24 24">
          <path d="M12 6.2 18.8 16.4H5.2z" fill="currentColor" />
        </symbol>
        <symbol id="i-down" viewBox="0 0 24 24">
          <path d="M12 17.8 5.2 7.6h13.6z" fill="currentColor" />
        </symbol>

      </defs>
    </svg>
  );
}
