"use client";

import { useRequireProfile } from "../../hooks/useRequireProfile";
import type { ToolMeta } from "../../lib/tools";
import { ToolIcon } from "../ToolIcon";
import { TextCheck } from "./TextCheck";
import { Dictionary } from "./Dictionary";
import { Flashcards } from "./Flashcards";
import { Pronunciation } from "./Pronunciation";
import ui from "../../components/Ui.module.css";
import styles from "./tools-ui.module.css";

/* پوستهٔ صفحهٔ هر ابزار: بازگشت به «امروز»، عنوان و بدنهٔ همان ابزار. */
export function ToolView({ tool }: { tool: ToolMeta }) {
  const { ready, profile } = useRequireProfile();

  if (!ready || !profile) {
    return <div className={ui.empty}>در حال آماده‌سازی…</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <span className={styles.headIcon}>
          <ToolIcon name={tool.slug} size={22} />
        </span>
        <div className={styles.headText}>
          <h1 className={styles.title}>{tool.name}</h1>
          {tool.summary ? (
            <p className={styles.lead}>{tool.summary}</p>
          ) : null}
        </div>
      </header>

      {tool.slug === "text" ? <TextCheck /> : null}
      {tool.slug === "dictionary" ? <Dictionary /> : null}
      {tool.slug === "cards" ? <Flashcards /> : null}
      {tool.slug === "pronounce" ? <Pronunciation /> : null}
    </div>
  );
}
