import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "../helpers/siteData";
import styles from "./PatchPanel.module.css";

const projects = siteData.projects;
/** Right-hand order, so the cables cross the way they do on a real panel. */
const rightOrder = [2, 0, 4, 1, 5, 3];
const ROW = 100;

const cable = (from: number, to: number) => {
  const y1 = from * ROW + ROW / 2;
  const y2 = to * ROW + ROW / 2;
  const sag = 34 + Math.abs(y2 - y1) * 0.12;
  return `M0 ${y1} C 34 ${y1 + sag}, 66 ${y2 + sag}, 100 ${y2}`;
};

export const PatchPanel = ({ className }: { className?: string }) => {
  const [active, setActive] = useState(0);
  const current = projects[active];

  const jack = (index: number, side: "job" | "name") => (
    <li key={projects[index].id}>
      <button
        type="button"
        className={`${styles.jack} ${side === "name" ? styles.right : ""}`}
        aria-pressed={index === active}
        onClick={() => setActive(index)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
      >
        <span>{projects[index][side]}</span>
        <i aria-hidden="true" />
      </button>
    </li>
  );

  return (
    <div className={`${styles.panel} ${className ?? ""}`}>
      <div className={styles.heads}>
        <p>The job</p>
        <p>What I built for it</p>
      </div>
      <div className={styles.bay}>
        <ul>{projects.map((_, i) => jack(i, "job"))}</ul>
        <div className={styles.cables}>
          <svg viewBox={`0 0 100 ${ROW * projects.length}`} preserveAspectRatio="none" aria-hidden="true">
            {projects.map((p, i) => (
              <path
                key={p.id}
                d={cable(i, rightOrder.indexOf(i))}
                pathLength={1}
                style={{ animationDelay: `${i * 90}ms` }}
              />
            ))}
            <path
              key={`live-${current.id}`}
              className={styles.live}
              d={cable(active, rightOrder.indexOf(active))}
              pathLength={1}
            />
          </svg>
        </div>
        <ul>{rightOrder.map((i) => jack(i, "name"))}</ul>
      </div>
      <div className={styles.readout} aria-live="polite">
        <p className={styles.name}>{current.name}</p>
        <p>{current.short}</p>
        <a
          href={current.link?.href ?? `#${current.id}`}
          {...(current.link ? { target: "_blank", rel: "noopener" } : {})}
        >
          {current.link?.label ?? "See how it works"}
          {current.link && <ArrowUpRight size={18} aria-hidden="true" />}
        </a>
      </div>
    </div>
  );
};
