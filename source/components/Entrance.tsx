import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import styles from "./Entrance.module.css";

/** Systems that start out unconnected: label, then position as a share of the screen. */
const systems: [string, number, number][] = [
  ["CRM", 0.16, 0.24],
  ["APIs", 0.4, 0.12],
  ["Cloud", 0.82, 0.22],
  ["Data", 0.14, 0.76],
  ["Email", 0.6, 0.88],
  ["AI", 0.86, 0.72],
];

const KEY = "entrance-seen";

/** Plays once per visit, only when Home is the first page, and never with reduced motion. Add ?intro to replay it. */
const shouldPlay = (path: string) => {
  if (typeof window === "undefined" || path !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (new URLSearchParams(window.location.search).has("intro")) return true;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
};

/** Scattered systems get connected, and the page opens from the point where they meet. */
export const Entrance = () => {
  const { pathname } = useLocation();
  const [stage, setStage] = useState<"play" | "skip" | "done">(() => (shouldPlay(pathname) ? "play" : "done"));
  const [size] = useState(() =>
    typeof window === "undefined" ? { w: 0, h: 0 } : { w: window.innerWidth, h: window.innerHeight },
  );
  const playing = stage !== "done";

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* Storage is blocked, so the entrance simply does not play. */
    }
  }, []);

  // Holds the color sweep through the name until the page is visible.
  useLayoutEffect(() => {
    if (!playing) return;
    const root = document.documentElement;
    root.style.setProperty("--arrive", "1.35s");
    const timer = window.setTimeout(() => root.style.removeProperty("--arrive"), 3400);
    return () => window.clearTimeout(timer);
    // Runs for the first render only, so skipping does not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!playing) return;
    const skip = () => setStage((s) => (s === "play" ? "skip" : s));
    const end = window.setTimeout(() => setStage("done"), stage === "skip" ? 220 : 2200);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => {
      window.clearTimeout(end);
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, [playing, stage]);

  if (!playing) return null;

  const { w, h } = size;
  const cx = w / 2;
  const cy = h / 2;

  return (
    <div className={`${styles.entrance} ${stage === "skip" ? styles.skip : ""}`} aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
        {systems.map(([label, fx, fy], i) => {
          const x = fx * w;
          const y = fy * h;
          const bend = (cx - x) * 0.55;
          const d = `M${x} ${y} C ${x + bend} ${y}, ${cx - bend * 0.5} ${cy}, ${cx} ${cy}`;
          return (
            <g key={label} style={{ "--i": i } as CSSProperties}>
              <path className={styles.cable} d={d} pathLength={1} />
              <path className={styles.signal} d={d} pathLength={1} />
              <circle className={styles.jack} cx={x} cy={y} r={7} />
              <text className={styles.label} x={x} y={fy < 0.5 ? y - 20 : y + 34}>
                {label}
              </text>
            </g>
          );
        })}
        <circle className={styles.ring} cx={cx} cy={cy} r={11} />
        <circle className={styles.hub} cx={cx} cy={cy} r={11} />
      </svg>
    </div>
  );
};
