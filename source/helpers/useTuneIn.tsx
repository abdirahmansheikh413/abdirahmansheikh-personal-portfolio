import { useEffect, useState } from "react";

/** Goes from 0 (noise) to 1 (signal) shortly after the page opens. Returns the value and a setter. */
export const useTuneIn = (duration = 2600) => {
  const [clarity, setClarity] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setClarity(1);
      return;
    }
    let frame = 0;
    let begin = 0;
    const tick = (now: number) => {
      begin ||= now;
      const t = Math.min(1, Math.max(0, (now - begin - 350) / duration));
      setClarity(t * t * (3 - 2 * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, touched]);

  const tune = (value: number) => {
    setTouched(true);
    setClarity(value);
  };
  return [clarity, tune] as const;
};
