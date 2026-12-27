import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { SignalWord } from "./SignalWord";
import styles from "./Chapter.module.css";

type ChapterProps = {
  /** The chapter name, drawn in signal lines. */
  word: string;
  /** How clear the word gets: Problem never quite settles. */
  clarity?: number;
  color?: number[];
  line?: string;
  statement: string;
  className?: string;
  children?: ReactNode;
};

const white = [255, 255, 255];

/** One part of the story: a word that tunes in when you reach it, a statement, then the proof. */
export const Chapter = ({
  word,
  clarity = 1,
  color = white,
  line = "#2c55c4",
  statement,
  className,
  children,
}: ChapterProps) => {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.35 });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <section className={`${styles.chapter} ${className ?? ""}`} aria-labelledby={`chapter-${word}`}>
      <div ref={box} className={styles.word}>
        <SignalWord word={word} clarity={seen ? clarity : 0.1} from={color} to={color} line={line} />
      </div>
      <h2 id={`chapter-${word}`}>
        <span>{word}: </span>
        {statement}
      </h2>
      {children}
    </section>
  );
};
