import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTuneIn } from "../helpers/useTuneIn";
import { SignalWord } from "./SignalWord";
import styles from "./SignalHero.module.css";

const twoLines = ["Abdi", "rahman"];

/** His name, arriving as noise and settling into signal, with a dial to do it yourself. */
export const SignalHero = ({ className }: { className?: string }) => {
  const [clarity, tune] = useTuneIn();
  const value = Math.round(clarity * 100);

  return (
    <div className={`${styles.hero} ${className ?? ""}`}>
      <div className={styles.word}>
        <SignalWord word="Abdirahman" narrow={twoLines} clarity={clarity} />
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
            aria-label="Tune the name from noise to signal"
            onChange={(e) => tune(Number(e.target.value) / 100)}
          />
          <span>Signal</span>
        </label>
        <p>
          Drag the dial. <Link to="/story">There’s a reason I start here.</Link>
        </p>
      </div>
    </div>
  );
};
