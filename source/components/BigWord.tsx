import type { CSSProperties, PointerEvent } from "react";
import styles from "./BigWord.module.css";

type BigWordProps = {
  /** One entry per line. */
  lines: string[];
  /** Largest size to use, as any CSS length. Without it the word fills the width. */
  max?: string;
  className?: string;
};

/** Advance widths in Funnel Display at weight 800, in hundredths of an em. */
const widths: Record<string, number> = {
  0: 57,
  1: 57,
  2: 57,
  3: 57,
  4: 57,
  5: 57,
  6: 57,
  7: 57,
  8: 57,
  9: 57,
  A: 73,
  C: 70,
  O: 77,
  P: 66,
  R: 72,
  S: 65,
  W: 101,
  a: 60,
  b: 65,
  c: 54,
  d: 65,
  e: 57,
  h: 62,
  i: 26,
  j: 26,
  k: 59,
  l: 26,
  m: 99,
  n: 66,
  o: 59,
  p: 65,
  r: 43,
  s: 52,
  t: 39,
  u: 66,
};

const measure = (text: string) => [...text].reduce((sum, letter) => sum + (widths[letter] ?? 62) / 100, 0);

const follow = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

/** Solid type sized to fill its container. Color runs through it once on arrival, then follows the pointer. */
export const BigWord = ({ lines, max, className }: BigWordProps) => {
  const fit = 99 / Math.max(...lines.map(measure));
  return (
    <span className={`${styles.box} ${className ?? ""}`}>
      <span
        className={styles.word}
        style={{ "--size": max ? `min(${fit.toFixed(2)}cqi, ${max})` : `${fit.toFixed(2)}cqi` } as CSSProperties}
        onPointerMove={follow}
      >
        {lines.map((text) => (
          <span key={text}>{text} </span>
        ))}
      </span>
    </span>
  );
};
