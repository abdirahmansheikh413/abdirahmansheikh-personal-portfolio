import { useEffect, useRef } from "react";
import styles from "./SignalWord.module.css";

type SignalWordProps = {
  word: string;
  /** 0 is pure noise, 1 is a clear signal. */
  clarity: number;
  /** Line color as [r, g, b] when noisy and when clear. */
  from?: number[];
  to?: number[];
  /** The words split over lines, for wide screens. */
  wide?: string[];
  /** The words split over lines, for phones. */
  narrow?: string[];
  /** Space kept clear at each side, as a share of the width. */
  inset?: number;
  /** Color of the thin lines between letters. Defaults to the letter color, fainter. */
  line?: string;
  /** Send pulses of light along the lines. */
  pulses?: boolean;
  className?: string;
};

const white = [255, 255, 255];

/**
 * A word drawn only with horizontal signal lines. Lines swell where a letter is,
 * so the word can be read once the noise settles. The pointer stirs it up again.
 * Movement is slow and never flashes, and drawing stops when nothing is changing.
 */
export const SignalWord = ({
  word,
  clarity,
  from = white,
  to = white,
  wide,
  narrow,
  inset = 0,
  line,
  pulses = false,
  className,
}: SignalWordProps) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(clarity);
  const pulsing = useRef(pulses);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = clarity;
    wake.current();
  }, [clarity]);

  useEffect(() => {
    pulsing.current = pulses;
    wake.current();
  }, [pulses]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let STEP = 4;
    let width = 0;
    let height = 0;
    let gap = 9;
    let rows = 0;
    let columns = 0;
    let ink = new Float32Array(0);
    let level = new Float32Array(0);
    let packets: { row: number; x: number; speed: number; red: boolean }[] = [];
    let frame = 0;
    let time = 0;
    let shown = target.current;
    let stir = 0;
    let visible = true;
    let gone = false;
    /** Noise drifts for a few seconds after a change, then holds still. */
    let until = 0;
    const pointer = { x: 0, y: 0 };

    /** Stretch the word to fill the box, then record how much ink each line crosses. */
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      gap = Math.max(4.5, Math.min(width < 560 ? (narrow ? 5.5 : 7) : wide ? 7.5 : 9, height / 34));
      STEP = width < 560 ? 2 : 4;
      rows = Math.floor(height / gap);
      columns = Math.ceil(width / STEP) + 1;

      const mask = document.createElement("canvas");
      mask.width = columns;
      mask.height = rows * 3;
      const pen = mask.getContext("2d", { willReadFrequently: true });
      if (!pen) return;
      pen.font = `800 200px ${getComputedStyle(el).fontFamily}`;
      const lines = (width < 560 ? narrow : wide) ?? [word];
      const slot = mask.height / lines.length;
      lines.forEach((text, i) => {
        const size = pen.measureText(text);
        const w = size.actualBoundingBoxLeft + size.actualBoundingBoxRight;
        const h = size.actualBoundingBoxAscent + size.actualBoundingBoxDescent;
        pen.setTransform(
          (mask.width * (1 - inset * 2)) / w,
          0,
          0,
          (slot * 0.88) / h,
          mask.width * inset,
          slot * (i + 0.06),
        );
        pen.fillText(text, size.actualBoundingBoxLeft, size.actualBoundingBoxAscent);
      });
      const pixels = pen.getImageData(0, 0, mask.width, mask.height).data;
      ink = new Float32Array(rows * columns);
      level = new Float32Array(rows * columns);
      packets = Array.from({ length: Math.min(9, Math.round(width / 110)) }, (_, i) => ({
        row: Math.floor(((i * 0.618 + 0.13) % 1) * rows),
        x: ((i * 0.37) % 1) * width,
        speed: 70 + ((i * 53) % 80),
        red: i % 4 === 1,
      }));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
          let sum = 0;
          for (let k = 0; k < 3; k++) sum += pixels[((r * 3 + k) * columns + c) * 4 + 3];
          ink[r * columns + c] = sum / 765;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const noise = (1 - shown) ** 1.4;
      const mix = from.map((v, i) => Math.round(v + (to[i] - v) * shown));
      const letters = `rgb(${mix.join(",")})`;
      ctx.lineWidth = 1;
      const top = new Float32Array(columns);
      const bottom = new Float32Array(columns);
      const reach = Math.min(150, width * 0.22);
      for (let r = 0; r < rows; r++) {
        const base = (r + 0.5) * gap;
        const a = Math.sin(r * 12.9898) * 43.7;
        for (let c = 0; c < columns; c++) {
          const x = c * STEP;
          let n = noise;
          if (stir > 0.002) {
            const dx = (x - pointer.x) / reach;
            const dy = (base - pointer.y) / reach;
            n += stir * 0.5 * Math.exp(-(dx * dx + dy * dy) * 2);
          }
          let y = base;
          let at = c;
          if (n > 0.002) {
            const wave =
              Math.sin(x * 0.021 + a + time * 1.1) * Math.sin(x * 0.0067 - a * 1.7 + time * 0.6) +
              0.55 * Math.sin(x * 0.083 + a * 2.3 - time * 1.6) * Math.sin(x * 0.013 + a);
            y += wave * n * Math.min(64, height * 0.2);
            at = Math.max(0, Math.min(columns - 1, Math.round(c + (Math.sin(a * 3.1) * n * width * 0.16) / STEP)));
          }
          const amount = ink[r * columns + at];
          const half = amount < 0.04 ? 0 : 0.5 + amount * (gap * 0.4 - 0.5);
          level[r * columns + c] = y;
          top[c] = y - half;
          bottom[c] = y + half;
        }
        ctx.beginPath();
        ctx.moveTo(0, level[r * columns]);
        for (let c = 1; c < columns; c++) ctx.lineTo(c * STEP, level[r * columns + c]);
        ctx.strokeStyle = line ?? letters;
        ctx.globalAlpha = line ? 1 : 0.45;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.moveTo(0, top[0]);
        for (let c = 1; c < columns; c++) ctx.lineTo(c * STEP, top[c]);
        for (let c = columns - 1; c >= 0; c--) ctx.lineTo(c * STEP, bottom[c]);
        ctx.fillStyle = letters;
        ctx.fill();
      }
      if (!pulsing.current || still) return;
      const tail = Math.round(150 / STEP);
      for (const p of packets) {
        const head = Math.round(p.x / STEP);
        ctx.strokeStyle = p.red ? "#ff4f6d" : "#6d9bff";
        for (let k = 0; k < tail; k++) {
          const c = head - k;
          if (c < 1 || c >= columns) continue;
          const amount = ink[p.row * columns + c];
          ctx.globalAlpha = (1 - k / tail) ** 1.5;
          ctx.lineWidth = Math.max(2.5, amount * gap * 0.8);
          ctx.beginPath();
          ctx.moveTo((c - 1) * STEP, level[p.row * columns + c - 1]);
          ctx.lineTo(c * STEP + 0.5, level[p.row * columns + c]);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      frame = 0;
      if (gone || !width) return;
      shown = still ? target.current : shown + (target.current - shown) * 0.09;
      if (Math.abs(target.current - shown) < 0.002) shown = target.current;
      stir *= 0.965;
      if (stir < 0.002) stir = 0;
      time += 1 / 60;
      if (pulsing.current) {
        for (const p of packets) {
          p.x += p.speed / 60;
          if (p.x > width + 160) {
            p.x = 0;
            p.row = (p.row + 7) % rows;
          }
        }
      }
      draw();
      if (
        !still &&
        visible &&
        (shown !== target.current || (shown < 0.995 && performance.now() < until) || stir > 0 || pulsing.current)
      )
        start();
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      until = performance.now() + 4000;
      start();
    };
    until = performance.now() + 4000;

    const move = (e: PointerEvent) => {
      if (still) return;
      const box = el.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      stir = Math.min(1, stir + 0.12);
      start();
    };
    const refresh = () => {
      if (gone) return;
      measure();
      start();
    };

    const resize = new ResizeObserver(refresh);
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    watch.observe(el);
    el.addEventListener("pointermove", move);
    document.fonts.load(`800 40px ${getComputedStyle(el).fontFamily}`, word).then(refresh, refresh);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      el.removeEventListener("pointermove", move);
    };
    // Colors, wide, narrow, line and inset are constants at every call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word]);

  return <canvas ref={canvas} className={`${styles.canvas} ${className ?? ""}`} aria-hidden="true" />;
};
