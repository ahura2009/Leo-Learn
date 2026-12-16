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

        {/* نوع قسمت‌ها */}
        <symbol id="k-listening" viewBox="0 0 24 24">
          <path d="M4.2 14.4v-2.6a7.8 7.8 0 0 1 15.6 0v2.6" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <rect x="2.5" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
          <rect x="16.4" y="12.4" width="5.1" height="7.8" rx="2.5" fill="currentColor" />
        </symbol>
        <symbol id="k-vocabulary" viewBox="0 0 24 24">
          <rect x="4.2" y="3.6" width="15.6" height="16.8" rx="3.6" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M8.3 16.8 12 7.2l3.7 9.6M9.9 13.9h4.2" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="k-grammar" viewBox="0 0 24 24">
          <rect x="7" y="3.4" width="13.4" height="17.2" rx="2.8" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M4 8.2h4.6M4 12h4.6M4 15.8h4.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11.4 8.6h5.8M11.4 12h5.8M11.4 15.4h3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="k-conversation" viewBox="0 0 24 24">
          <path d="M3.2 8.2A4 4 0 0 1 7.2 4.2h5.4a4 4 0 0 1 4 4v2.4a4 4 0 0 1-4 4h-2.4l-3.4 3v-3.1a4 4 0 0 1-3.6-4z" fill="currentColor" />
          <path d="M18.2 10.4a3.3 3.3 0 0 1 3 3.3v1.7a3.3 3.3 0 0 1-3.3 3.3h-.1v2.2l-2.6-2.3" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="k-review" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.2 12a8.8 8.8 0 0 1 8.8-8.8 9.6 9.6 0 0 1 6.6 2.7L20.8 8" />
            <path d="M20.8 3.2v4.8H16" />
            <path d="M20.8 12a8.8 8.8 0 0 1-8.8 8.8 9.6 9.6 0 0 1-6.6-2.7L3.2 16" />
            <path d="M8 16H3.2v4.8" />
          </g>
        </symbol>
        <symbol id="k-test" viewBox="0 0 24 24">
          <path d="M6.2 21V4.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.2 5.2c2.5-1.5 4.8-1.5 7.1-.2 1.7.9 3.4 1 5.3.1v8.3c-1.9.9-3.6.8-5.3-.1-2.3-1.2-4.6-1.2-7.1.3z" fill="currentColor" />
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
      </defs>
    </svg>
  );
}
