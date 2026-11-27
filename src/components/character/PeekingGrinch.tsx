"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { AMBIENT_MUTTERS } from "@/data/mutters";
import { pickLine } from "@/engine/reactions";
import { revealTimes, splitWords } from "@/engine/transcript";
import type { CSSProperties } from "react";
import type { ExpressionId } from "@/types/character";
import { GrinchPortrait } from "./GrinchPortrait";

type Edge = "left" | "right" | "bottom" | "top";
interface Peek {
  id: number;
  edge: Edge;
  /** position along the edge, in % */
  at: number;
  text: string;
  face: ExpressionId;
}

const HEAD_W = "min(74vw, 500px)"; // width of the portrait box
const EDGES: readonly Edge[] = [
  "left",
  "right",
  "bottom",
  "top",
  "left",
  "right",
  "bottom",
];
const FACES: readonly ExpressionId[] = [
  "thinking",
  "suspicious",
  "angry",
  "laughing",
  "welcome",
  "disappointed",
];

// where the head box sits when peeking, and how it enters (head half out of the screen). The head is turned so that its
// neck points to the screen edge: the edge cuts it there, and the body is clearly just off screen.
const PLACE: Record<
  Edge,
  {
    box: string;
    from: { x?: string; y?: string };
    to: { x?: string; y?: string };
    tilt: number;
  }
> = {
  left: {
    box: "left-0 -translate-y-1/2",
    from: { x: "-100%" },
    to: { x: "-40%" },
    tilt: 72,
  },
  right: {
    box: "right-0 -translate-y-1/2",
    from: { x: "100%" },
    to: { x: "40%" },
    tilt: -72,
  },
  bottom: {
    box: "bottom-0 -translate-x-1/2",
    from: { y: "100%" },
    to: { y: "40%" },
    tilt: 0,
  },
  top: {
    box: "top-0 -translate-x-1/2",
    from: { y: "-100%" },
    to: { y: "-40%" },
    tilt: 180,
  },
};

/**
 * The bubble never follows the head blindly: it sits beside the head on the sides, and is centered on the
 * screen above/below the head, with a width capped to what is left. It can never be cut by the screen edge.
 */
function bubbleStyle(p: Peek): CSSProperties {
  const beside = `calc(${HEAD_W} * 0.38)`;
  if (p.edge === "left")
    return {
      left: beside,
      top: `clamp(12vh, calc(${p.at}% - 9vh), 70vh)`,
      maxWidth: `calc(100vw - ${beside} - 14px)`,
    };
  if (p.edge === "right")
    return {
      right: beside,
      top: `clamp(12vh, calc(${p.at}% - 9vh), 70vh)`,
      maxWidth: `calc(100vw - ${beside} - 14px)`,
    };
  if (p.edge === "bottom")
    return { left: 14, right: 14, bottom: `calc(${HEAD_W} * 0.44)` };
  return { left: 14, right: 14, top: `calc(${HEAD_W} * 0.44)` };
}

/**
 * The Grinch is everywhere in his lair: his head pops in from the edges of the screen, mutters something
 * funny in a bubble that stays on screen, and ducks out again somewhere else. Decorative: the chests are the content.
 */
export function PeekingGrinch({
  forced,
  active = true,
}: {
  forced?: string | null;
  /** off while the dialogue dock covers the screen */ active?: boolean;
}) {
  const reduce = useReducedMotion();
  const [peek, setPeek] = useState<Peek | null>(null);
  const last = useRef<number | null>(null);
  const counter = useRef(0);

  useEffect(() => {
    if (!active) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      timer = setTimeout(
        () => {
          if (!alive) return;
          const { text, index } = pickLine(
            AMBIENT_MUTTERS,
            last.current,
            Math.random,
          );
          last.current = index;
          const edge = EDGES[Math.floor(Math.random() * EDGES.length)];
          setPeek({
            id: ++counter.current,
            edge,
            at:
              edge === "left" || edge === "right"
                ? 28 + Math.random() * 44
                : 30 + Math.random() * 40,
            text,
            face: FACES[Math.floor(Math.random() * FACES.length)],
          });
          timer = setTimeout(
            () => {
              if (!alive) return;
              setPeek(null);
              next();
            },
            (revealTimes(splitWords(text)).at(-1) ?? 0) + 2800,
          );
        },
        3500 + Math.random() * 3500,
      );
    };
    next();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [active]);

  // right after a slam he bursts in from the bottom, furious
  const forcedPeek = useMemo<Peek | null>(
    () =>
      forced
        ? { id: -1, edge: "bottom", at: 50, text: forced, face: "angry" }
        : null,
    [forced],
  );
  const shown = forcedPeek ?? peek;
  const place = shown ? PLACE[shown.edge] : null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {shown && place && (
          <motion.div
            key={shown.id}
            className="absolute inset-0"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1 }}
          >
            <motion.div
              className={`absolute ${place.box}`}
              style={{
                width: HEAD_W,
                ...(shown.edge === "left" || shown.edge === "right"
                  ? { top: `${shown.at}%` }
                  : { left: `${shown.at}%` }),
              }}
              initial={reduce ? { opacity: 0 } : { ...place.from, opacity: 1 }}
              animate={reduce ? { opacity: 1 } : { ...place.to, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { ...place.from, opacity: 1 }}
              transition={{ type: "spring", stiffness: 190, damping: 17 }}
            >
              <div style={{ transform: `rotate(${place.tilt}deg)` }}>
                <GrinchPortrait expression={shown.face} />
              </div>
            </motion.div>
            <div
              className="absolute flex justify-center"
              style={bubbleStyle(shown)}
            >
              <p className="w-max max-w-full border-2 border-gold/70 bg-bg px-4 py-3 text-center font-display text-[1.3rem] italic leading-snug text-ink shadow-[0_8px_30px_rgba(0,0,0,0.7)] sm:max-w-[26rem] sm:text-[1.65rem]">
                {splitWords(shown.text).map((w, i, all) => (
                  <span
                    key={`${shown.id}-${i}`}
                    className="word-in"
                    style={{ animationDelay: `${revealTimes(all)[i]}ms` }}
                  >
                    {w}{" "}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
