import styles from "./Traces.module.css";

/** Each trace: where it starts, runs, turns at 45 degrees and ends, on a 1400 by 600 board. */
const traces = [
  "M1400 40 H1130 L1050 120 H700",
  "M1400 80 H1150 L1070 160 H860 L800 220 H420",
  "M1400 120 H1170 L1090 200 H980",
  "M1400 300 H1240 L1160 380 H900 L840 440 H560",
  "M1400 340 H1260 L1180 420 H1010",
  "M1400 380 H1280 L1160 500 H760 L700 560 H300",
  "M1400 560 H1240 L1200 520 H1060",
  "M0 520 H120 L180 460 H360",
  "M0 60 H200 L250 110 H560",
];
const ends = traces.map((d) => {
  const start = d.match(/L\d+ (\d+) H\d+$/);
  const x = d.match(/H(\d+)$/);
  return [Number(x?.[1]), Number(start?.[1])];
});
const live = [1, 5, 8];

/** Circuit lines behind a color band. A few pulses run along them when the page opens, then it rests. */
export const Traces = ({ className }: { className?: string }) => (
  <svg
    className={`${styles.board} ${className ?? ""}`}
    viewBox="0 0 1400 600"
    preserveAspectRatio="xMaxYMid slice"
    aria-hidden="true"
  >
    {traces.map((d, i) => (
      <g key={d}>
        <path d={d} />
        <circle cx={ends[i][0]} cy={ends[i][1]} r={7} />
      </g>
    ))}
    {live.map((i, n) => (
      <path key={i} d={traces[i]} pathLength={1000} className={styles.pulse} style={{ animationDelay: `${n * 0.7}s` }} />
    ))}
  </svg>
);
