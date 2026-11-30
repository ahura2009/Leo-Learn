"use client";

import Link from "next/link";
import { useRequireProfile } from "../hooks/useRequireProfile";
import {
  grammarGroups,
  grammarTopics,
  groupLabel,
  type GrammarTopic,
} from "../lib/grammar";
import ui from "../components/Ui.module.css";
import styles from "./grammar.module.css";

/* فهرست گرامر — هر موضوع یک کارت است: نام و سطح.
   کل کارت به صفحهٔ همان موضوع می‌رود. */

function TopicCard({ topic }: { topic: GrammarTopic }) {
  return (
    <li className={styles.item}>
      <Link
        href={`/App/grammar/${topic.slug}`}
        className={styles.card}
        aria-label={`${topic.fa} — ${topic.level}`}
      >
        <span className={styles.names}>
          <span className={styles.name}>{topic.name}</span>
          <span className={styles.nameFa}>{topic.fa}</span>
        </span>
        <span
          className={`${styles.levelChip} ${styles[`level${topic.level}`]}`}
        >
          {topic.level}
        </span>
      </Link>
    </li>
  );
}

export default function GrammarPage() {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <span className={ui.eyebrow}>گرامر</span>
        <h1 className={styles.title}>قواعد گرامر</h1>
        <p className={styles.lead}>
          بیست‌وهفت موضوع در پنج سطح، از زمان‌های پایه تا ساختارهای پیشرفته.
          موضوع‌ها بر اساس قاعده گروه‌بندی شده‌اند.
        </p>
      </header>

      {grammarGroups.map((group) => {
        const items = grammarTopics.filter((topic) => topic.group === group);
        if (items.length === 0) return null;

        return (
          <section key={group} className={styles.group} aria-labelledby={group}>
            <h2 id={group} className={styles.groupTitle}>
              {groupLabel[group]}
            </h2>
            <ul className={styles.list}>
              {items.map((topic) => (
                <TopicCard key={topic.slug} topic={topic} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
