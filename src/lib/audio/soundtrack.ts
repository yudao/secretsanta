// Soundtrack, credited in the app (Sascha Ende and Kevin MacLeod, CC BY 4.0).
//  - carol  : "Jingle Bells" (Kevin MacLeod), the calm Christmas opening, with the bells
//  - rock   : what the carol turns into once things go wrong: "Jingle Bells Rock" by Sascha Ende (ende.app, CC BY 4.0),
//             plays once under the intro; when it ends, the background theme follows
//  - sneaky : "Sneaky Snitch", the background theme of every screen after the intro
// The opening ends like a record stopped on a turntable (pitch falls, vinyl crackle), then heavy knocks.
// Tracks that share a file share one audio element: switching between them never restarts the music.

import { asset } from "@/lib/asset";
export type TrackId = "carol" | "rock" | "sneaky";

const SRC: Record<TrackId, string> = {
  carol: asset("/audio/jingle-bells.mp3"),
  rock: asset("/audio/jingle-rock.mp3"),
  sneaky: asset("/audio/sneaky-snitch.mp3"),
};
const VOLUME: Record<TrackId, number> = {
  carol: 0.55,
  rock: 0.5,
  sneaky: 0.42,
};

// One audio element per file for the whole page life. In dev, a hot reload re-evaluates this module: keeping the
// elements on globalThis means the new instance drives the same ones instead of starting a second copy of the music.
const globalEls = globalThis as typeof globalThis & {
  __gfAudio?: Map<string, HTMLAudioElement>;
};
const sharedEls = (globalEls.__gfAudio ??= new Map<string, HTMLAudioElement>());

export class Soundtrack {
  private els = sharedEls;
  private fades = new Map<string, ReturnType<typeof setInterval>>();
  private desired: TrackId | null = null;
  private enabled = true;
  private gestureBound = false;
  private fadeInMs = 1600;
  private ctx: AudioContext | null = null;

  /** Loads every track now, so the intro never waits. `onTrack` fires once per file. */
  preload(onTrack?: () => void): Promise<void> {
    const files = [...new Set(Object.values(SRC))];
    return Promise.all(
      files.map(
        (src) =>
          new Promise<void>((resolve) => {
            const el = this.ensure(src);
            let finished = false;
            const done = () => {
              if (finished) return;
              finished = true;
              onTrack?.();
              resolve();
            };
            if (el.readyState >= 4) return done();
            el.addEventListener("canplaythrough", done, { once: true });
            el.addEventListener("error", done, { once: true });
            setTimeout(done, 15000); // never trap the player on a slow connection
            el.load();
          }),
      ),
    ).then(() => undefined);
  }

  /**
   * Call synchronously inside the first tap. Browsers (Safari, Brave, Chrome with strict settings) only let a
   * media element play later, from a timer, if it was already played once during a gesture. So every track is
   * started silently and paused right away: the rock at the break and the theme at the dialogue then start on cue.
   */
  unlock(): void {
    for (const src of new Set(Object.values(SRC))) {
      const el = this.ensure(src);
      // muted (not just volume 0: iOS ignores volume), so not a note leaks while the gate is knocking
      el.muted = true;
      el.volume = 0;
      el.play().then(
        () => {
          if (this.desired === null || SRC[this.desired] !== src) {
            el.pause();
            el.currentTime = 0;
          }
          el.muted = false;
        },
        () => {
          el.muted = false;
        },
      );
    }
    this.audio();
  }

  /** Start (or crossfade to) a track. */
  play(id: TrackId, fadeMs = 1600): void {
    this.desired = id;
    this.fadeInMs = fadeMs;
    this.apply();
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    this.apply();
  }

  get running(): boolean {
    return [...this.els.values()].some((e) => !e.paused);
  }

  /** Knocks on wood. `heavy`: deep thuds, as if something big knocked back from inside. */
  knock({ times = 3, spacing = 0.5, delay = 0, heavy = false } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    for (let i = 0; i < times; i++)
      this.thump(ctx, ctx.currentTime + delay + i * spacing, heavy);
  }

  /** A digital glitch: stuttering bursts of noise and blips. */
  glitch({ delay = 0, seconds = 1.4 } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    for (let i = 0; i < 16; i++) {
      const t = t0 + Math.random() * seconds;
      const len = Math.floor(ctx.sampleRate * (0.025 + Math.random() * 0.07));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      const crush = 4 + Math.floor(Math.random() * 20); // sample-and-hold: a bit-crushed texture
      for (let j = 0; j < len; j++)
        d[j] = j % crush === 0 ? Math.random() * 2 - 1 : (d[j - 1] ?? 0);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 400 + Math.random() * 5000;
      band.Q.value = 1.5;
      const g = ctx.createGain();
      g.gain.value = 0.18 + Math.random() * 0.2;
      src.connect(band).connect(g).connect(ctx.destination);
      src.start(t);
      if (i % 4 === 0) {
        const o = ctx.createOscillator();
        o.type = "square";
        o.frequency.value = 180 + Math.random() * 1400;
        const og = ctx.createGain();
        og.gain.setValueAtTime(0.1, t);
        og.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        o.connect(og).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.07);
      }
    }
  }

  /** An alarm: a square wave sweeping up and down. */
  siren({ seconds = 2.4 } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, t);
    for (let k = 0; k * 0.42 < seconds; k++)
      osc.frequency.linearRampToValueAtTime(
        k % 2 ? 520 : 880,
        t + (k + 1) * 0.42,
      );
    const low = ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 2200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.08);
    g.gain.setValueAtTime(0.14, t + seconds - 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + seconds);
    osc.connect(low).connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + seconds);
  }

  /** Spray can: a hiss of filtered noise with a slightly stuttering flow. */
  spray({ delay = 0, seconds = 1 } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const len = Math.floor(ctx.sampleRate * (seconds + 0.2));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const high = ctx.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = 2600;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 6200;
    band.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.05);
    for (let k = 0.12; k < seconds - 0.1; k += 0.09)
      g.gain.setValueAtTime(0.38 + Math.random() * 0.14, t + k);
    g.gain.setValueAtTime(0.4, t + seconds - 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + seconds + 0.12);
    src.connect(high).connect(band).connect(g).connect(ctx.destination);
    src.start(t);
  }

  /** The ball rattling inside a spray can before use. */
  rattle({ delay = 0, seconds = 0.32 } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    for (let i = 0; i < 8; i++) {
      const t =
        ctx.currentTime + delay + (i / 8) * seconds + Math.random() * 0.02;
      const len = Math.floor(ctx.sampleRate * 0.014);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < len; j++)
        d[j] = (Math.random() * 2 - 1) * (1 - j / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 3200 + Math.random() * 1500;
      band.Q.value = 2.5;
      const g = ctx.createGain();
      g.gain.value = 0.55;
      src.connect(band).connect(g).connect(ctx.destination);
      src.start(t);
    }
  }

  /** An old hinge: a wavering, nasal creak that rises and falls. */
  creak({ delay = 0, seconds = 1.6 } = {}): void {
    if (!this.enabled) return;
    const ctx = this.audio();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(95, t);
    osc.frequency.linearRampToValueAtTime(175, t + seconds * 0.55);
    osc.frequency.linearRampToValueAtTime(120, t + seconds);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 11;
    const wobble = ctx.createGain();
    wobble.gain.value = 9;
    lfo.connect(wobble).connect(osc.frequency);
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.setValueAtTime(700, t);
    band.frequency.linearRampToValueAtTime(1300, t + seconds);
    band.Q.value = 6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.32, t + 0.25);
    g.gain.setValueAtTime(0.32, t + seconds - 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + seconds);
    osc.connect(band).connect(g).connect(ctx.destination);
    osc.start(t);
    lfo.start(t);
    osc.stop(t + seconds);
    lfo.stop(t + seconds);
  }

  /** Record stopped on a turntable: the pitch falls to nothing, with vinyl crackle. */
  vinylStop(): void {
    const src = SRC.carol;
    const el = this.els.get(src);
    this.desired = null;
    if (this.enabled) this.crackle();
    if (!el || el.paused) return;
    this.clearFade(src);
    (el as HTMLAudioElement & { preservesPitch: boolean }).preservesPitch =
      false;
    const start = el.playbackRate;
    const began = performance.now();
    const id = setInterval(() => {
      const t = Math.min(1, (performance.now() - began) / 1500);
      el.playbackRate = Math.max(0.07, start * Math.pow(0.07 / start, t * t));
      el.volume = VOLUME.carol * (1 - Math.max(0, t - 0.6) / 0.4);
      if (t >= 1) {
        clearInterval(id);
        el.pause();
        el.playbackRate = 1;
        el.currentTime = 0;
        el.volume = 0;
        this.fades.delete(src);
      }
    }, 30);
    this.fades.set(src, id);
  }

  private apply() {
    const wanted = this.enabled && this.desired ? SRC[this.desired] : null;
    for (const src of new Set(Object.values(SRC))) {
      const el = this.els.get(src);
      if (src === wanted && this.desired) {
        const e = this.ensure(src);
        const id = this.desired;
        e.play().then(
          // the answer may come late: only fade up if this track is still the one wanted
          () =>
            this.desired === id && this.fadeTo(src, VOLUME[id], this.fadeInMs),
          () => this.bindGesture(),
        );
      } else if (el && !el.paused) {
        this.fadeTo(src, 0, 600, () => el.pause());
      }
    }
  }

  private ensure(src: string): HTMLAudioElement {
    let el = this.els.get(src);
    if (!el) {
      el = new Audio(src);
      el.loop = src !== SRC.rock; // the rock plays once; when it ends, the background theme takes over
      if (src === SRC.rock)
        el.addEventListener(
          "ended",
          () => this.desired === "rock" && this.play("sneaky"),
        );
      el.preload = "auto";
      el.volume = 0;
      this.els.set(src, el);
    }
    return el;
  }

  private bindGesture() {
    if (this.gestureBound) return;
    this.gestureBound = true;
    const go = () => {
      window.removeEventListener("pointerdown", go);
      window.removeEventListener("keydown", go);
      this.gestureBound = false;
      this.apply();
    };
    window.addEventListener("pointerdown", go, { once: true });
    window.addEventListener("keydown", go, { once: true });
  }

  private clearFade(src: string) {
    const f = this.fades.get(src);
    if (f) clearInterval(f);
    this.fades.delete(src);
  }

  private fadeTo(src: string, target: number, ms: number, done?: () => void) {
    const el = this.els.get(src);
    if (!el) return;
    this.clearFade(src);
    const from = el.volume;
    const steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    this.fades.set(
      src,
      setInterval(() => {
        i++;
        el.volume = Math.min(
          1,
          Math.max(0, from + ((target - from) * i) / steps),
        );
        if (i >= steps) {
          this.clearFade(src);
          done?.();
        }
      }, 50),
    );
  }

  private audio(): AudioContext | null {
    if (this.ctx) {
      void this.ctx.resume();
      return this.ctx;
    }
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    this.ctx = new Ctor();
    void this.ctx.resume();
    return this.ctx;
  }

  private thump(ctx: AudioContext, t: number, heavy: boolean) {
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(heavy ? 1 : 0.85, t + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, t + (heavy ? 0.55 : 0.3));
    out.connect(ctx.destination);
    const body = ctx.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(heavy ? 120 : 190, t);
    body.frequency.exponentialRampToValueAtTime(heavy ? 42 : 80, t + 0.14);
    body.connect(out);
    body.start(t);
    body.stop(t + 0.6);
    // the click of knuckles on old wood
    const len = Math.floor(ctx.sampleRate * 0.04);
    const noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++)
      d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = heavy ? 500 : 1100;
    band.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.value = heavy ? 0.5 : 0.7;
    src.connect(band).connect(g).connect(out);
    src.start(t);
  }

  /** Vinyl crackle synthesized on the fly: sparse pops over a thin hiss, fading out. */
  private crackle() {
    const ctx = this.audio();
    if (!ctx) return;
    const seconds = 2.4;
    const buffer = ctx.createBuffer(
      1,
      Math.floor(ctx.sampleRate * seconds),
      ctx.sampleRate,
    );
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const hiss = (Math.random() * 2 - 1) * 0.05;
      const pop =
        Math.random() < 0.0011
          ? (Math.random() * 2 - 1) * (0.5 + Math.random() * 0.5)
          : 0;
      data[i] = hiss + pop;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const high = ctx.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = 900;
    const gain = ctx.createGain();
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.9, t + 0.06);
    gain.gain.setValueAtTime(0.9, t + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    src.connect(high).connect(gain).connect(ctx.destination);
    src.start(t);
  }
}

export const soundtrack = new Soundtrack();
