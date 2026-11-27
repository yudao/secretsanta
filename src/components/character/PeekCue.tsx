"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ExpressionId } from "@/types/character";
import { GrinchPortrait } from "./GrinchPortrait";

export interface Cue {
  id: number;
  kind: "fail" | "win";
}

const FAIL_FACES: readonly ExpressionId[] = [
  "angry",
  "laughing",
  "disappointed",
];

/**
 * A transition between a game and its result: the Grinch's head comes up over the bottom edge of the
 * screen, down to the eyes, reacts, and ducks away. No text: the games keep the whole screen.
 */
export function PeekCue({ cue }: { cue: Cue | null }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      <AnimatePresence>
        {cue && (
          <motion.div
            key={cue.id}
            className="absolute left-1/2 -translate-x-1/2"
            // eyes end up 58 px above the bottom edge of the screen
            style={{
              width: "min(130vw, 760px)",
              bottom: "calc(58px - 0.34 * min(130vw, 760px))",
            }}
            initial={{ y: "80%" }}
            animate={{ y: ["80%", "0%", "0%", "80%"] }}
            transition={{
              duration: cue.kind === "win" ? 2.1 : 1.5,
              times: [0, 0.3, 0.72, 1],
              ease: "easeInOut",
            }}
          >
            <GrinchPortrait
              expression={
                cue.kind === "win"
                  ? "surprised"
                  : FAIL_FACES[cue.id % FAIL_FACES.length]
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
