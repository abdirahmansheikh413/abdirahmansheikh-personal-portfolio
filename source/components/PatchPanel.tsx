import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../helpers/siteData";
import { BigWord } from "./BigWord";
import styles from "./PatchPanel.module.css";

const projects = siteData.projects;
/** Right-hand order, so the cables cross the way they do on a real panel. */
const rightOrder = [2, 0, 3, 1];
const ROW = 92;
const TURN = 3600;

const cable = (index: number, width: number) => {
  const y1 = index * ROW + ROW / 2;
  const y2 = rightOrder.indexOf(index) * ROW + ROW / 2;
  const sag = 20 + Math.abs(y2 - y1) * 0.12;
  return `M0 ${y1} C ${width * 0.34} ${y1 + sag}, ${width * 0.66} ${y2 + sag}, ${width} ${y2}`;
};

/** Jobs on the left, projects on the right. Cycles by itself until someone uses it. */
export const PatchPanel = ({ className }: { className?: string }) => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [width, setWidth] = useState(140);
  const cables = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const box = cables.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % projects.length), TURN);
    return () => window.clearInterval(timer);
  }, [playing]);

  const choose = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  const current = projects[active];

  const jack = (index: number, side: "job" | "name") => (
    <li key={projects[index].id}>
      <button
        type="button"
        className={`${styles.jack} ${side === "name" ? styles.right : ""}`}
        aria-pressed={index === active}
        onClick={() => choose(index)}
        onPointerEnter={(e) => e.pointerType === "mouse" && choose(index)}
      >
        <span>{projects[index][side]}</span>
        <i aria-hidden="true" />
      </button>
    </li>
  );

  return (
    <div className={`${styles.panel} ${className ?? ""}`}>
      <div className={styles.board}>
        <div className={styles.heads}>
          <p>The job</p>
          <p>What I built for it</p>
        </div>
        <div className={styles.bay}>
          <ul>{projects.map((_, i) => jack(i, "job"))}</ul>
          <div ref={cables} className={styles.cables}>
            <svg width={width} height={ROW * projects.length} aria-hidden="true">
              {projects.map((p, i) => (
                <path key={p.id} d={cable(i, width)} style={{ animationDelay: `${i * 90}ms` }} />
              ))}
              <g key={current.id}>
                <path className={styles.live} d={cable(active, width)} pathLength={1} />
                {[0, 0.6, 1.2].map((begin) => (
                  <circle key={begin} r={4} className={styles.pulse}>
                    <animateMotion
                      dur="1.8s"
                      begin={`${begin}s`}
                      repeatCount="indefinite"
                      path={cable(active, width)}
                    />
                  </circle>
                ))}
              </g>
            </svg>
          </div>
          <ul>{rightOrder.map((i) => jack(i, "name"))}</ul>
        </div>
      </div>
      <div className={styles.result}>
        <div key={current.id} className={styles.screen}>
          {current.image ? (
            <img src={current.image.src} alt="" width={current.image.width} height={current.image.height} />
          ) : (
            <div className={styles.drawn}>
              <BigWord lines={[current.word ?? current.name]} />
            </div>
          )}
        </div>
        <div className={styles.readout} aria-live={playing ? "off" : "polite"}>
          <p className={styles.name}>{current.name}</p>
          <p>{current.short}</p>
          <div className={styles.foot}>
            <Link to={`/projects#${current.id}`}>
              How I built it <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <button type="button" className={styles.toggle} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? "Pause" : "Play"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
