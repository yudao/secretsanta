"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { soundtrack } from "@/lib/audio/soundtrack";
import { SnowCanvas } from "./SnowCanvas";
import { SpinningName } from "./SpinningName";
import { Starfield } from "./Starfield";
import { usePreload } from "./usePreload";
import { asset } from "@/lib/asset";

const KNOCK_SPACING = 0.55;
const SEQUENCE_S = 4.2; // three knocks, then the door swings open, then the camera steps through

// The door leaf inside the picture (fractions of the 3:2 image): hinges on the left, a rounded top.
const LEAF = { x0: 0.372, x1: 0.662, apex: 0.19, shoulder: 0.3, bottom: 0.835 };
const archPoints = (): string[] => {
  const cx = (LEAF.x0 + LEAF.x1) / 2;
  const rx = (LEAF.x1 - LEAF.x0) / 2;
  const ry = LEAF.shoulder - LEAF.apex;
  const pts: string[] = [];
  for (let a = 180; a >= 0; a -= 10) {
    const r = (a * Math.PI) / 180;
    pts.push(
      `${((cx + rx * Math.cos(r)) * 100).toFixed(2)}% ${((LEAF.shoulder - ry * Math.sin(r)) * 100).toFixed(2)}%`,
    );
  }
  pts.push(
    `${LEAF.x1 * 100}% ${LEAF.bottom * 100}%`,
    `${LEAF.x0 * 100}% ${LEAF.bottom * 100}%`,
  );
  return pts;
};
const ARCH = archPoints();
const LEAF_CLIP = `polygon(${ARCH.join(",")})`;
// everything around the leaf: the wall stays put, the leaf area is a hole the night shows through
const WALL_CLIP = `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${ARCH.join(",")}, ${ARCH[0]})`;
const HINGE_X = `${LEAF.x0 * 100}%`;
const CENTER = { x: ((LEAF.x0 + LEAF.x1) / 2) * 100, y: 51 };
// the screen jolts on each knock (fractions of the first 1.9 s of the sequence)
const SHAKE = {
  x: [0, -8, 8, 0, 0, -8, 8, 0, 0, -8, 8, 0, 0],
  at: [
    0, 0.02, 0.045, 0.063, 0.289, 0.309, 0.334, 0.352, 0.579, 0.599, 0.624,
    0.642, 1,
  ],
};

/**
 * First screen, in the order the player experiences it:
 *  1. a starry night, "Une envie de paillettes dans ta vie, <un prénom au hasard> ?", and a loading line (the intro's assets load now);
 *  2. when everything is ready the old door fades in;
 *  3. then, last, the "Frapper à la porte" button;
 *  4. three knocks, a creak, and the door leaf swings open on the light (the wall stays put, the night
 *     behind is the intro's own sky, so there is no cut). The tap is also the user gesture
 *     browsers require before any sound.
 */
export function EnterGate({
  onOpen,
  onDone,
}: {
  /** the door starts to open: the intro begins underneath */ onOpen: () => void;
  /** the overlay is gone */ onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const { progress, ready } = usePreload();
  const [knocking, setKnocking] = useState(false);
  const [opened, setOpened] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const knock = () => {
    if (knocking) return;
    setKnocking(true);
    soundtrack.unlock(); // inside the tap: every track may then start on cue, from timers
    soundtrack.knock({ times: 3, spacing: KNOCK_SPACING });
    soundtrack.creak({ delay: 1.95, seconds: 1.5 });
    // the intro starts under the door as it opens, so nothing waits and nothing is cut
    timers.current.push(
      setTimeout(
        () => {
          setOpened(true);
          onOpen();
        },
        reduce ? 300 : SEQUENCE_S * 0.45 * 1000,
      ),
      setTimeout(onDone, reduce ? 800 : SEQUENCE_S * 1000),
    );
  };

  const swing = knocking && !reduce;

  return (
    <motion.main
      className={`fixed inset-0 z-[90] flex h-dvh w-full flex-col items-center justify-between overflow-hidden px-6 py-[max(3.5rem,env(safe-area-inset-top))] text-center ${opened ? "bg-transparent" : "bg-[linear-gradient(#04080f_0%,#0a1a1d_52%,#0b100d_100%)]"}`}
      animate={swing ? { x: SHAKE.x } : { x: 0 }}
      transition={{ duration: 1.9, times: SHAKE.at }}
    >
      {!opened && <Starfield />}

      {/* the door scene is a 3:2 box that always covers the screen: the wall is fixed, only the leaf swings */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 aspect-[3/2] w-[max(100vw,150dvh)]"
        style={{
          translate: `-${CENTER.x}% -${CENTER.y}%`,
          perspective: "1300px",
          perspectiveOrigin: `${CENTER.x}% ${CENTER.y}%`,
          transformOrigin: `${CENTER.x}% ${CENTER.y}%`,
        }}
        initial={{ opacity: 0, scale: 1 }}
        animate={
          swing
            ? { opacity: [1, 1, 1, 0], scale: [1.06, 1.06, 1.4, 1.6] }
            : knocking
              ? { opacity: 0 }
              : { opacity: ready ? 1 : 0, scale: ready ? 1.06 : 1 }
        }
        transition={
          swing
            ? {
                duration: SEQUENCE_S,
                times: [0, 0.45, 0.85, 1],
                ease: "easeInOut",
              }
            : {
                opacity: { duration: 2.2 },
                scale: { duration: 20, ease: "linear" },
              }
        }
      >
        {/* what is behind the door: warm light spilling out of the night */}
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_80%,rgba(255,236,170,0.55),transparent_60%)]"
          style={{ clipPath: LEAF_CLIP }}
          initial={{ opacity: 0 }}
          animate={{ opacity: swing ? [0, 0, 0.8, 0.5] : 0 }}
          transition={{ duration: SEQUENCE_S, times: [0, 0.45, 0.8, 1] }}
        />
        <div
          className="absolute inset-0 bg-[length:100%_100%]"
          style={{
            backgroundImage: `url(${asset("/scenes/door.webp")})`,
            clipPath: WALL_CLIP,
          }}
        />
        <motion.div
          className="absolute inset-0 bg-[length:100%_100%]"
          style={{
            backgroundImage: `url(${asset("/scenes/door.webp")})`,
            clipPath: LEAF_CLIP,
            transformOrigin: `${HINGE_X} 50%`,
          }}
          animate={
            swing
              ? {
                  rotateY: [0, 0, -104, -104],
                  filter: [
                    "brightness(1)",
                    "brightness(1)",
                    "brightness(0.35)",
                    "brightness(0.35)",
                  ],
                }
              : { rotateY: 0 }
          }
          transition={{
            duration: SEQUENCE_S,
            times: [0, 0.45, 0.8, 1],
            ease: "easeInOut",
          }}
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg/80"
      />
      {!opened && <SnowCanvas count={40} />}

      <motion.div
        animate={{ opacity: knocking ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <span
          aria-hidden
          className="text-3xl text-gold [text-shadow:0_0_24px_rgba(201,169,110,0.8)]"
        >
          ✦
        </span>
        <p
          aria-label="Une envie de paillettes dans ta vie ?"
          className="font-display text-[clamp(2.2rem,9.8vw,4.8rem)] italic leading-[1.15] text-ink [text-shadow:0_2px_24px_rgba(0,0,0,0.9)]"
        >
          <span aria-hidden className="block">
            Une envie de paillettes
          </span>
          <span aria-hidden className="block">
            dans ta vie,
          </span>
          <SpinningName />
        </p>
      </motion.div>

      <motion.div
        animate={{ opacity: knocking ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex h-28 flex-col items-center justify-end gap-3"
      >
        <AnimatePresence mode="wait" initial={false}>
          {ready ? (
            <motion.button
              key="enter"
              type="button"
              onClick={knock}
              disabled={knocking}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 2.6, duration: 0.9 }}
              className="min-h-14 border border-gold/70 bg-bg/70 px-8 text-[0.8rem] font-medium uppercase tracking-[0.34em] text-ink transition-colors hover:bg-grinch hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-glow"
            >
              Frapper à la porte
            </motion.button>
          ) : (
            <motion.div
              key="load"
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
              role="status"
              aria-live="polite"
            >
              <div className="h-[2px] w-40 bg-ink-2/25">
                <div
                  className="h-full bg-gold transition-[width] duration-300"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <p className="text-[0.6rem] uppercase tracking-[0.32em] text-ink-2">
                Les paillettes se préparent...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-ink-2/80">
          Son activé · montez le volume
        </p>
      </motion.div>

      {swing &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="pointer-events-none absolute z-20 font-display text-5xl font-semibold italic text-gold [text-shadow:0_0_30px_rgba(201,169,110,0.9)]"
            style={{
              left: `${22 + i * 24}%`,
              top: `${30 + (i % 2) * 14}%`,
              rotate: `${(i - 1) * 7}deg`,
            }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0], scale: [0.4, 1.25, 1.1] }}
            transition={{
              delay: i * KNOCK_SPACING,
              duration: 0.6,
              times: [0, 0.2, 1],
            }}
          >
            TOC !
          </motion.span>
        ))}
    </motion.main>
  );
}
