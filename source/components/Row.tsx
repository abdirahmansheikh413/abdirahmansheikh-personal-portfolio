import type { ReactNode } from "react";
import { useScrollReveal } from "../helpers/useScrollReveal";
import styles from "./Row.module.css";

type RowProps = {
  id?: string;
  title: string;
  /** Small lines under the title. */
  meta?: string[];
  className?: string;
  children: ReactNode;
};

/**
 * One entry in a list: title on the left, detail on the right.
 * The rule above it draws across like a cable being run, then lands in a jack.
 * The text itself is always visible, so nothing depends on the animation.
 */
export const Row = ({ id, title, meta = [], className, children }: RowProps) => {
  const reveal = useScrollReveal({ threshold: 0.05 });

  return (
    <article id={id} className={`${styles.row} ${className ?? ""}`}>
      <div ref={reveal} className={styles.rule} aria-hidden="true">
        <i />
        <b />
      </div>
      <header>
        <h3>{title}</h3>
        {meta.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </header>
      <div className={styles.detail}>{children}</div>
    </article>
  );
};
