"use client";

import styles from "./CustomCursor.module.css";

export function CustomCursor() {
  return (
    <div className={styles.cursorLayer} aria-hidden="true">
      <span className={styles.glow} />
      <span className={styles.dot} />
    </div>
  );
}
