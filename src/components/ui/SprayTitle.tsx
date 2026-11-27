"use client";

import { motion, useReducedMotion } from "framer-motion";

/** stage levels, see scenes/intro-stages.ts */
const L = { title: 1, glitch: 3, strike: 4, beat: 5, tag: 6 } as const;

const STROKES = [
  {
    d: "M4 46 C60 30 150 20 216 12",
    width: 9,
    delay: 0.3,
    seconds: 1.2,
    p: [
      [4, 46],
      [60, 30],
      [150, 20],
      [216, 12],
    ],
  },
  {
    d: "M10 20 C70 34 150 44 212 42",
    width: 7,
    delay: 1.5,
    seconds: 0.95,
    p: [
      [10, 20],
      [70, 34],
      [150, 44],
      [212, 42],
    ],
  },
] as const;

/** paint runs down from under the letters: letter index -> drips (x in % of the letter, length px, start after the letter (s), run time (s)) */
const DRIP_TOP = 80;
const DRIPS: Record<number, { x: number; h: number; at: number; s: number }[]> =
  {
    0: [{ x: 38, h: 30, at: 0.9, s: 1.6 }],
    1: [
      { x: 22, h: 16, at: 0.6, s: 1.1 },
      { x: 74, h: 40, at: 1.3, s: 2 },
    ],
    2: [{ x: 50, h: 24, at: 0.8, s: 1.4 }],
    4: [
      { x: 30, h: 46, at: 1.1, s: 2.2 },
      { x: 78, h: 18, at: 0.7, s: 1.2 },
    ],
    5: [{ x: 55, h: 28, at: 1.0, s: 1.6 }],
    6: [{ x: 48, h: 36, at: 1.4, s: 1.9 }],
    7: [
      { x: 28, h: 20, at: 0.7, s: 1.2 },
      { x: 72, h: 32, at: 1.2, s: 1.7 },
    ],
    8: [{ x: 50, h: 44, at: 1.5, s: 2.1 }],
    9: [
      { x: 40, h: 22, at: 0.9, s: 1.4 },
      { x: 80, h: 38, at: 1.6, s: 1.9 },
    ],
  };

const bezier = (
  p: readonly (readonly [number, number])[],
  t: number,
): [number, number] => {
  const u = 1 - t;
  const f = (i: 0 | 1) =>
    u * u * u * p[0][i] +
    3 * u * u * t * p[1][i] +
    3 * u * t * t * p[2][i] +
    t * t * t * p[3][i];
  return [f(0), f(1)];
};
// deterministic scatter so the spray mist never changes between renders
const jitter = (i: number, k: number) =>
  Math.sin(i * 12.9898 + k * 78.233) * 0.5 + 0.5;

/**
 * "OPÉRATION SECRET SANTA", seen alone first. Then it breaks (glitch), green spray crosses out
 * SANTA, a beat of silence, and "The Grinch" is scrawled letter by letter.
 */
export function SprayTitle({ level }: { level: number }) {
  const reduce = useReducedMotion();
  const glitch = level === L.glitch && !reduce;
  const struck = level >= L.strike;
  const dead = level >= L.beat;
  const tagged = level >= L.tag;
  const word = "The Grinch".split("");

  return (
    <motion.h1
      className="relative mx-auto inline-block px-2 text-ink"
      animate={
        glitch
          ? {
              x: [0, -10, 12, -6, 9, 0],
              skewX: [0, -6, 5, -3, 0, 0],
              opacity: [1, 0.35, 1, 0.55, 1, 0.2, 1],
            }
          : { x: 0, skewX: 0, opacity: 1 }
      }
      transition={{
        duration: glitch ? 1.1 : 0.2,
        times: glitch ? [0, 0.2, 0.4, 0.6, 0.8, 1] : undefined,
      }}
    >
      <span className="sr-only">
        Opération Secret Santa, barré : The Grinch
      </span>

      <motion.span
        aria-hidden
        className="block text-[0.62rem] font-medium uppercase tracking-[0.5em] text-gold sm:text-[0.75rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: level >= L.title ? 1 : 0 }}
        transition={{ duration: 1.6 }}
      >
        Opération
      </motion.span>

      <motion.span
        aria-hidden
        className="relative mt-2 block whitespace-nowrap font-display text-[clamp(2.1rem,9.2vw,5.2rem)] font-semibold uppercase leading-none [text-shadow:0_2px_30px_rgba(0,0,0,0.85)]"
        initial={{ opacity: 0, letterSpacing: "0.3em" }}
        animate={{ opacity: level >= L.title ? 1 : 0, letterSpacing: "0.1em" }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      >
        Secret{" "}
        <span
          className={`relative inline-block transition-opacity duration-700 ${dead ? "opacity-40" : "opacity-100"}`}
        >
          Santa
          {glitch && (
            <>
              <motion.span
                className="absolute inset-0 text-glow mix-blend-screen"
                animate={{
                  x: [-9, 7, -5, 8, 0],
                  opacity: [0, 0.9, 0.3, 0.9, 0],
                }}
                transition={{ duration: 1.1 }}
              >
                Santa
              </motion.span>
              <motion.span
                className="absolute inset-0 text-noel mix-blend-screen"
                animate={{
                  x: [8, -7, 6, -9, 0],
                  opacity: [0, 0.8, 0.3, 0.8, 0],
                }}
                transition={{ duration: 1.1 }}
              >
                Santa
              </motion.span>
            </>
          )}
          {struck && (
            <svg
              viewBox="0 0 220 60"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-x-3 -inset-y-1 h-[130%] w-[calc(100%+1.5rem)] overflow-visible"
            >
              <defs>
                <filter id="spray" x="-10%" y="-40%" width="120%" height="180%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.85"
                    numOctaves="2"
                    result="n"
                  />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
                  <feGaussianBlur stdDeviation="0.7" />
                </filter>
              </defs>
              <g
                filter="url(#spray)"
                fill="none"
                stroke="#9ccb43"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 5px rgba(156,203,67,0.8))" }}
              >
                {STROKES.map((s) => (
                  <motion.path
                    key={s.d}
                    d={s.d}
                    strokeWidth={s.width}
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      delay: reduce ? 0 : s.delay,
                      duration: s.seconds,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </g>
              {/* the mist: dots sprayed along each stroke, in step with the paint */}
              {!reduce &&
                STROKES.flatMap((s, k) =>
                  Array.from({ length: 34 }, (_, i) => {
                    const t = i / 33;
                    const [x, y] = bezier(s.p, t);
                    return (
                      <motion.circle
                        key={`${k}-${i}`}
                        cx={x + (jitter(i, k) - 0.5) * 14}
                        cy={y + (jitter(i, k + 5) - 0.5) * 16}
                        r={0.6 + jitter(i, k + 9) * 1.9}
                        fill="#b9e66a"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.9, 0] }}
                        transition={{
                          delay: s.delay + t * s.seconds,
                          duration: 0.8,
                        }}
                      />
                    );
                  }),
                )}
            </svg>
          )}
        </span>
      </motion.span>

      <span
        aria-hidden
        className="font-spray relative mt-1 block -rotate-[5deg] text-[clamp(2.3rem,10.5vw,5.2rem)] leading-none tracking-wide text-grinch [text-shadow:0_0_16px_rgba(156,203,67,0.75),0_0_2px_#b9e66a]"
      >
        {word.map((ch, i) => (
          <motion.span
            key={i}
            className="relative inline-block"
            initial={{ opacity: 0, scale: 1.5, filter: "blur(8px)" }}
            animate={
              tagged
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0 }
            }
            transition={{ delay: reduce ? 0 : i * 0.24, duration: 0.35 }}
          >
            {ch === " " ? "\u00a0" : ch}
            {tagged &&
              (DRIPS[i] ?? []).map((d) => (
                <motion.span
                  key={d.x}
                  aria-hidden
                  className="absolute w-[3px] -translate-x-1/2 rounded-b-full bg-grinch shadow-[0_0_6px_rgba(156,203,67,0.7)]"
                  style={{ left: `${d.x}%`, top: `${DRIP_TOP}%` }}
                  initial={{ height: reduce ? d.h : 0 }}
                  animate={{ height: d.h }}
                  transition={{
                    delay: reduce ? 0 : i * 0.24 + d.at,
                    duration: d.s,
                    ease: "easeIn",
                  }}
                >
                  <span className="absolute -bottom-[3px] left-1/2 h-[7px] w-[6px] -translate-x-1/2 rounded-full bg-grinch" />
                </motion.span>
              ))}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );
}
