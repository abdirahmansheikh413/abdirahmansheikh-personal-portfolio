import type { ReactNode } from "react";
import { BigWord } from "./BigWord";
import styles from "./Chapter.module.css";

type ChapterProps = {
  word: string;
  /** Color of the word, as any CSS color. */
  ink?: string;
  statement: string;
  className?: string;
  children?: ReactNode;
};

/** One step of the pitch: a full-width word, a statement, then the proof. */
export const Chapter = ({ word, ink, statement, className, children }: ChapterProps) => (
  <section className={`${styles.chapter} ${className ?? ""}`} aria-labelledby={`chapter-${word}`}>
    <h2 id={`chapter-${word}`}>
      <span className={styles.word} style={{ color: ink }}>
        <BigWord lines={[word]} />
      </span>
      <span className={styles.statement}>{statement}</span>
    </h2>
    {children}
  </section>
);
