"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ExpressionId } from "@/types/character";
import { GrinchPortrait } from "./GrinchPortrait";

interface Props {
  expression: ExpressionId;
  /** desktop only: push the Grinch to the right so the set stays readable */
  side?: boolean;
  /**
   * "hidden": mounted but out of sight below the screen (so the layout is measured); "peek": the head comes up
   * over the bottom edge as far as the eyes, goes back down, comes up again, irritated, without ever changing
   * its face; "stand" (default): he is in his place. Going from "peek" to "stand" lifts the whole head up.
   */
  phase?: "hidden" | "peek" | "stand";
}

// the peek, over the 5.2 s of the "eyes" stage: up (c'est qui ?), stare, down, gone, up again (higher), shaking his head
const PEEK_TIMES = [0, 0.25, 0.44, 0.56, 0.65, 0.81, 1]; // up in 1.3 s, stare, down, gone, back up in 0.8 s
const SHAKE_TIMES = [0, 0.81, 0.86, 0.91, 0.95, 0.98, 1];

// the portrait is a rectangle with its own dark background: fade its top edge so it never shows against a dimmed scene
const TOP_FADE = "linear-gradient(to bottom, transparent 0%, #000 14%)";
const EYES_AT = 0.49; // the eyes sit about half way down the portrait
const EYES_ABOVE_EDGE = 46; // px of face visible under the eyes while he peeks

/** The Grinch as a foreground presence, in a pool of darkness. */
export function GrinchStage({
  expression,
  side = false,
  phase = "stand",
}: Props) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [dy, setDy] = useState(0);
  const [hide, setHide] = useState(1600); // off screen until measured: the tuft must never show early

  // how far down the head must sit for its eyes to be just above the bottom edge of the screen
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const eyes = Math.max(
        0,
        window.innerHeight - (r.top + r.height * EYES_AT) - EYES_ABOVE_EDGE,
      );
      setDy(eyes);
      setHide(eyes + r.height * 0.68); // far enough down that the whole head is off screen
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const place = side
    ? "md:left-auto md:right-[-4%] md:translate-x-0 md:w-[min(70vw,1000px)]"
    : "md:w-[min(96vw,1240px)]";
  const low = phase === "hidden" || phase === "peek";
  const peeking = phase === "peek" && !reduce;

  return (
    <div
      ref={box}
      className={`pointer-events-none absolute bottom-[clamp(150px,22dvh,220px)] left-1/2 z-10 w-[168vw] max-w-[1240px] -translate-x-1/2 md:bottom-[-7%] ${place}`}
    >
      <motion.div
        initial={
          phase === "stand"
            ? { opacity: 0, y: 90, scale: 0.94 }
            : { opacity: 1, y: hide }
        }
        animate={
          peeking
            ? {
                opacity: 1,
                y: [hide, dy, dy, hide, hide, dy - 18, dy - 18],
                rotate: [0, 0, 0, -2.5, 2.5, -2, 0],
                scale: 1,
              }
            : {
                opacity: 1,
                y: phase === "hidden" ? hide : low ? dy : 0,
                rotate: 0,
                scale: 1,
              }
        }
        transition={
          peeking
            ? {
                y: { duration: 5.2, times: PEEK_TIMES, ease: "easeInOut" },
                rotate: {
                  duration: 5.2,
                  times: SHAKE_TIMES,
                  ease: "easeInOut",
                },
              }
            : {
                y: { duration: reduce ? 0.01 : 1.6, ease: [0.22, 0.9, 0.3, 1] },
                opacity: { duration: reduce ? 0.01 : 1.1 },
                scale: { duration: 1 },
              }
        }
      >
        <div
          aria-hidden
          className="absolute inset-[-8%] bg-[radial-gradient(ellipse_42%_54%_at_50%_50%,rgba(5,11,7,0.94),transparent_100%)]"
        />
        <div
          className="relative"
          style={{ WebkitMaskImage: TOP_FADE, maskImage: TOP_FADE }}
        >
          <GrinchPortrait expression={expression} />
        </div>
      </motion.div>
    </div>
  );
}
