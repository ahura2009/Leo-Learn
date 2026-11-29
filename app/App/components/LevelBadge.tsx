import { LEVELS, levelLabel, type Level } from "../lib/types";
import styles from "./LevelBadge.module.css";

/* نشان سطح — یک قرص رنگی با کد سطح (A1…C2) و شش پارهٔ پله‌ای.
   رنگ هر سطح از A1 تا C2 عوض می‌شود (سبز → فیروزه‌ای → آبی → بنفش →
   کهربایی → سرخ) و پاره‌ها می‌گویند کاربر کجای این نردبان ایستاده. */

export function LevelBadge({
  level,
  label = false,
  size = "md",
}: {
  level: Level;
  /** نام فارسی سطح کنار کد بیاید. */
  label?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const index = LEVELS.indexOf(level);

  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      data-level={level}
      aria-label={`سطح ${level}${label ? `، ${levelLabel[level]}` : ""}`}
    >
      <span className={styles.code}>{level}</span>

      <span className={styles.meter} aria-hidden="true">
        {LEVELS.map((step, i) => (
          <span
            key={step}
            className={`${styles.seg} ${i <= index ? styles.segOn : ""}`}
          />
        ))}
      </span>

      {label ? <span className={styles.name}>{levelLabel[level]}</span> : null}
    </span>
  );
}
