"use client";

import styles from "./Philosophy.module.css";

export function Philosophy() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className="text-label">Filosofia</span>

        <blockquote className={styles.quote}>
          &ldquo;Cada sorriso é único. Nosso compromisso é tratá-lo com a
          dedicação e precisão que ele merece.&rdquo;
        </blockquote>

        <div className={styles.attribution}>
          <div className={styles.line} />
          <p>Dr. Rafael Mendes</p>
          <div className={styles.line} />
        </div>
      </div>
    </section>
  );
}
