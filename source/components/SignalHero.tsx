import type { CSSProperties } from "react";
import { useState } from "react";
import { Pause, Play, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useTuneIn } from "../helpers/useTuneIn";
import { SignalWord } from "./SignalWord";
import { openSearch } from "./SiteSearch";
import styles from "./SignalHero.module.css";

const twoLines = ["Abdi", "rahman"];
const tries = ["Python", "Stripe", "n8n", "Salesforce"];

/** His name, arriving as noise and settling into signal, with a dial to do it yourself. */
export const SignalHero = ({ className }: { className?: string }) => {
  const [clarity, tune] = useTuneIn();
  const [playing, setPlaying] = useState(true);
  const value = Math.round(clarity * 100);

  return (
    <div className={`${styles.hero} ${className ?? ""}`}>
      <div className={styles.word}>
        <SignalWord word="Abdirahman" narrow={twoLines} clarity={clarity} line="#2c55c4" pulses={playing} />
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
          <button type="button" className={styles.pause} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>
          <Link to="/story">There’s a reason I start with noise</Link>
        </p>
      </div>
      <div className={styles.search}>
        <button type="button" className={styles.box} onClick={() => openSearch()}>
          <Search size={22} aria-hidden="true" />
          Type a skill, see where I used it
        </button>
        <p>
          Try
          {tries.map((t) => (
            <button key={t} type="button" onClick={() => openSearch(t)}>
              {t}
            </button>
          ))}
        </p>
      </div>
    </div>
  );
};
