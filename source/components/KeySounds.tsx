import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import styles from "./KeySounds.module.css";

/** One key press for this much scrolling, in pixels. */
const STEP = 90;
/** Fast scrolling still sounds like typing, not a buzz. */
const MIN_GAP = 0.055;
/** Bigger moves are page changes, not scrolling. */
const JUMP = 900;

/** Kept outside the component so the choice lasts while moving between pages. Every new visit starts silent. */
let on = false;
let audio: { ctx: AudioContext; out: GainNode; noise: AudioBuffer } | null = null;
let next = 0;

const start = () => {
  if (!audio) {
    const ctx = new AudioContext();
    const out = ctx.createGain();
    out.gain.value = 0.35;
    out.connect(ctx.destination);
    const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.05), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    audio = { ctx, out, noise };
  }
  void audio.ctx.resume();
};

/** A short filtered burst: the plastic click of a key. */
const click = (at: number, pitch: number, level: number) => {
  if (!audio) return;
  const { ctx, out, noise } = audio;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  filter.type = "bandpass";
  filter.frequency.value = pitch;
  filter.Q.value = 1.4;
  gain.gain.setValueAtTime(level, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.022);
  source.connect(filter).connect(gain).connect(out);
  source.start(at, Math.random() * 0.02, 0.03);
};

/** Key down with a low knock from the board, then a lighter key up. No two are quite the same. */
const press = (at: number) => {
  if (!audio) return;
  const { ctx, out } = audio;
  const vary = 0.88 + Math.random() * 0.24;
  click(at, 2600 * vary, 0.9);
  click(at + 0.045 + Math.random() * 0.015, 3600 * vary, 0.35);
  const body = ctx.createOscillator();
  const gain = ctx.createGain();
  body.type = "triangle";
  body.frequency.setValueAtTime(210 * vary, at);
  body.frequency.exponentialRampToValueAtTime(110 * vary, at + 0.05);
  gain.gain.setValueAtTime(0.5, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.055);
  body.connect(gain).connect(out);
  body.start(at);
  body.stop(at + 0.06);
};

/** A switch for mechanical keyboard sounds while scrolling. Off until the visitor turns it on. */
export const KeySounds = () => {
  const [playing, setPlaying] = useState(on);

  useEffect(() => {
    if (!playing) return;
    let last = window.scrollY;
    let travelled = 0;
    const scroll = () => {
      const moved = Math.abs(window.scrollY - last);
      last = window.scrollY;
      if (moved > JUMP) return;
      travelled += moved;
      if (travelled < STEP || !audio) return;
      travelled %= STEP;
      const now = audio.ctx.currentTime;
      if (now < next) return;
      next = now + MIN_GAP;
      press(now);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [playing]);

  const toggle = () => {
    on = !on;
    setPlaying(on);
    if (!on) return;
    start();
    // A quick burst of typing, so it is clear what the switch does.
    if (audio) [0.05, 0.16, 0.25, 0.39].forEach((t) => press(audio!.ctx.currentTime + t));
  };

  const Icon = playing ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={playing}
      aria-label="Keyboard sounds while scrolling"
      title={playing ? "Turn off keyboard sounds" : "Turn on keyboard sounds while you scroll"}
      onClick={toggle}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
};
