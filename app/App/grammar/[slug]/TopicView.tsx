"use client";

import { useRequireProfile } from "../../hooks/useRequireProfile";
import { groupLabel, type GrammarTopic } from "../../lib/grammar";
import { levelLabel } from "../../lib/types";
import ui from "../../components/Ui.module.css";
import styles from "./topic.module.css";

/* بدنهٔ صفحهٔ موضوع — سمت کلاینت، چون دروازهٔ پروفایل همین‌جاست.
   صفحه فقط شناسنامهٔ موضوع و دکمهٔ شروع را نشان می‌دهد. */

export function TopicView({ topic }: { topic: GrammarTopic }) {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div className={styles.titleRow}>
          <h1 className={styles.title} dir="ltr">
            {topic.name}
          </h1>
          <span className={styles.levelChip}>{topic.level}</span>
        </div>
        <p className={styles.subtitle}>
          {topic.fa} · {levelLabel[topic.level]} · {groupLabel[topic.group]}
        </p>
      </header>

      <div className={styles.actions}>
        <button type="button" className={ui.button} disabled>
          شروع مرور
        </button>
      </div>
    </div>
  );
}
