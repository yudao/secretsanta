"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { soundtrack } from "@/lib/audio/soundtrack";

export interface Slate {
  kicker: string;
  title: string;
}

/** timings (s): the picture goes dark, the place is named and left on screen, then the light comes back */
const TOTAL = 4.8;
const COVER_AT = 0.9; // fully black from here
const SWAP_AT = 3.9; // the new place is mounted as the black starts to lift

interface Props {
  slate: Slate;
  /** the screen is fully black: hide the old place for good */
  onBlack: () => void;
  /** still black, and the card has had its time: mount the new place now */
  onCovered: () => void;
  onDone: () => void;
}

/**
 * Location card between two places, like in a film: the camera pushes forward, cut to black, the place
 * is named letter by letter, then the new place fades in. The scene swap happens under the black.
 */
export function SceneSlate({ slate, onBlack, onCovered, onDone }: Props) {
  // the timers run once; they call whatever the parent passed last
  const cb = useRef({ onBlack, onCovered, onDone });
  useEffect(() => {
    cb.current = { onBlack, onCovered, onDone };
  });

  useEffect(() => {
    soundtrack.knock({ times: 1, heavy: true });
    soundtrack.creak({ delay: 0.25, seconds: 1.3 });
    const black = setTimeout(() => cb.current.onBlack(), COVER_AT * 1000);
    const covered = setTimeout(() => cb.current.onCovered(), SWAP_AT * 1000);
    const done = setTimeout(() => cb.current.onDone(), TOTAL * 1000);
    return () => {
      clearTimeout(black);
      clearTimeout(covered);
      clearTimeout(done);
    };
  }, []);

  return (
    <motion.div
      role="status"
      aria-label={`${slate.kicker} : ${slate.title}`}
      className="fixed inset-0 z-[65] flex flex-col items-center justify-center gap-4 bg-black px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{
        duration: TOTAL,
        times: [0, COVER_AT / TOTAL, SWAP_AT / TOTAL, 1],
        ease: "easeInOut",
      }}
    >
      <motion.span
        aria-hidden
        className="text-[0.7rem] font-medium uppercase tracking-[0.5em] text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: COVER_AT, duration: 0.7 }}
      >
        {slate.kicker}
      </motion.span>
      <motion.span
        aria-hidden
        className="h-px w-24 origin-center bg-gold/70"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: COVER_AT + 0.1, duration: 0.8 }}
      />
      <span
        aria-hidden
        className="font-display text-[clamp(2rem,9vw,4rem)] font-semibold uppercase tracking-[0.12em] text-ink"
      >
        {slate.title.split(" ").map((word, w, words) => {
          // letters appear one after the other; a line may only break between words, never inside one
          const before = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0);
          return (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      delay: COVER_AT + 0.2 + (before + i) * 0.06,
                      duration: 0.5,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              {w < words.length - 1 && " "}
            </span>
          );
        })}
      </span>
    </motion.div>
  );
}
