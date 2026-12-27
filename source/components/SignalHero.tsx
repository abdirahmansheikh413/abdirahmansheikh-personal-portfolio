import type { CSSProperties } from "react";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTuneIn } from "../helpers/useTuneIn";
import { SignalWord } from "./SignalWord";
import styles from "./SignalHero.module.css";

const headline = "Clear since 2015";
const wide = ["Clear", "since 2015"];
const narrow = ["Clear", "since", "2015"];

/** The headline, arriving as noise and settling into signal, with a dial to do it yourself. */
export const SignalHero = ({ className }: { className?: string }) => {
  const [clarity, tune] = useTuneIn();
  const [playing, setPlaying] = useState(true);
  const value = Math.round(clarity * 100);

  return (
    <div className={`${styles.hero} ${className ?? ""}`}>
      <h1 className={styles.spoken}>{headline}</h1>
      <div className={styles.word}>
        <SignalWord word={headline} wide={wide} narrow={narrow} clarity={clarity} line="#2c55c4" pulses={playing} />
      </div>
      <div className={styles.dial}>
        <label>
          <span>Noise</span>
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            style={{ "--at": `${value}%` } as CSSProperties}
            aria-label="Tune the headline from noise to signal"
            onChange={(e) => tune(Number(e.target.value) / 100)}
          />
          <span>Signal</span>
        </label>
        <button type="button" className={styles.pause} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
};
