import type { CSSProperties } from "react";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { siteData } from "../helpers/siteData";
import { useScrollReveal } from "../helpers/useScrollReveal";
import styles from "./ApproachLine.module.css";

/** A signal runs from the business problem to the outcome, lighting each stage on the way. */
export const ApproachLine = ({ className }: { className?: string }) => {
  const reveal = useScrollReveal({ threshold: 0.4 });
  const [run, setRun] = useState(0);

  return (
    <figure className={`${styles.figure} ${className ?? ""}`}>
      <ol key={run} ref={reveal} className={styles.line}>
        {siteData.approach.map((stage, i) => (
          <li key={stage} style={{ "--step": i } as CSSProperties}>
            <i aria-hidden="true" />
            <span>{stage}</span>
          </li>
        ))}
      </ol>
      <figcaption>
        Every project I take on runs this path, from the business problem to a system that handles it without a person in
        the loop.
        <button type="button" onClick={() => setRun(run + 1)}>
          <RotateCcw size={16} aria-hidden="true" /> Run it again
        </button>
      </figcaption>
    </figure>
  );
};
