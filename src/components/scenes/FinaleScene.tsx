"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { GrinchDialogue } from "@/components/character/GrinchDialogue";
import { GrinchPortrait } from "@/components/character/GrinchPortrait";
import { useDialogue } from "@/components/character/useDialogue";
import { Button } from "@/components/ui/Button";
import { Credits } from "@/components/ui/Credits";
import { ShareList } from "@/components/ui/ShareList";
import type { Gift } from "@/types/gift";
import { FINALE_LAST, FINALE_LINES } from "@/data/dialogue";
import { DialogueDock } from "./DialogueDock";
import { asset } from "@/lib/asset";

type Phase = "talk" | "closing" | "reopen" | "bye" | "end";
const LAST_LINE = [FINALE_LAST];
// iris radius (vmax) after each line: the circle tightens around his head while he talks
const TALK_RADIUS = [92, 70, 52, 38];
const FACE_AT = "50% 44%";

/** On the end card, he patrols the bottom edge, eyes just above it, and keeps an eye on you. */
function Watcher() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      <div
        className="grinch-patrol absolute -translate-x-1/2"
        style={{
          ["--w" as string]: "min(130vw, 760px)",
          width: "var(--w)",
          bottom: "calc(58px - 0.34 * var(--w))",
        }}
      >
        <motion.div
          initial={{ y: "90%" }}
          animate={{ y: "0%" }}
          transition={{ delay: 2.6, duration: 1.4, ease: "easeOut" }}
        >
          <div className="grinch-sway relative origin-bottom">
            <GrinchPortrait expression="suspicious" />
            <motion.p
              className="absolute left-1/2 w-max -translate-x-1/2 border border-gold/60 bg-deep px-4 py-2 font-display text-[1.2rem] italic leading-snug text-ink after:absolute after:left-1/2 after:top-full after:-ml-2 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-gold/60 sm:text-[1.4rem]"
              style={{ bottom: "calc(100% - 0.1 * var(--w))" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 4.1, duration: 0.5 }}
            >
              « Je vous ai à l&apos;œil. »
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * "That's all folks": the iris of an old cartoon tightens around the Grinch's head as he talks, closes on his
 * last words, reopens on a grimace and one last gag, and closes for good on the end card.
 */
export function FinaleScene({
  loot,
  onRestart,
}: {
  loot: readonly Gift[];
  onRestart: () => void;
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("talk");
  const talk = useDialogue(FINALE_LINES, phase === "talk");
  const last = useDialogue(LAST_LINE, phase === "reopen");

  useEffect(() => {
    const at = (ms: number, fn: () => void) =>
      setTimeout(fn, reduce ? ms / 4 : ms);
    if (phase === "closing") {
      const t = at(2000, () => setPhase("reopen")); // the iris shuts, a beat of black, then it reopens
      return () => clearTimeout(t);
    }
    if (phase === "bye") {
      const t = at(2100, () => setPhase("end"));
      return () => clearTimeout(t);
    }
  }, [phase, reduce]);

  useEffect(() => {
    if (phase !== "reopen" || !last.ready) return;
    const t = setTimeout(() => setPhase("bye"), reduce ? 800 : 2600);
    return () => clearTimeout(t);
  }, [phase, last.ready, reduce]);

  const radius =
    phase === "talk"
      ? TALK_RADIUS[Math.min(talk.index, TALK_RADIUS.length - 1)]
      : phase === "reopen"
        ? 64
        : 0;
  const closing = phase === "closing" || phase === "bye";

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden bg-black">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={{ clipPath: `circle(0vmax at ${FACE_AT})` }}
        animate={{ clipPath: `circle(${radius}vmax at ${FACE_AT})` }}
        transition={{
          duration: reduce ? 0.2 : closing ? 1.25 : 0.95,
          ease: closing ? "easeIn" : "easeOut",
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${asset("/scenes/lair-hall.webp")})` }}
        />
        <div className="absolute left-1/2 top-[44%] w-[150vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2">
          <GrinchPortrait
            expression={phase === "reopen" ? last.expression : talk.expression}
          />
        </div>
      </motion.div>

      {phase === "talk" && (
        <DialogueDock
          line={talk.line}
          index={talk.index}
          total={FINALE_LINES.length}
          shown={talk.shown}
          ready={talk.ready}
          echo={talk.echo}
          isLast={talk.isLast}
          onNext={talk.advance}
          onLast={() => setPhase("closing")}
        />
      )}

      {phase === "reopen" && (
        <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-black via-black/80 to-transparent px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24">
          <GrinchDialogue
            line={last.line}
            index={0}
            total={1}
            shown={last.shown}
            onAdvance={last.advance}
          />
        </div>
      )}

      {phase === "end" && <Watcher />}

      {phase === "end" && (
        <motion.div
          className="absolute inset-0 z-30 flex flex-col items-center justify-center-safe gap-5 overflow-y-auto px-6 pb-40 text-center sm:pb-52"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6 }}
        >
          <p className="font-display text-[clamp(2rem,9vw,4rem)] font-semibold uppercase tracking-[0.12em] text-ink">
            THE GRINCH
            <span className="mt-1 block text-[0.5em] tracking-[0.3em] text-ink-2">
              Les dossiers
            </span>
          </p>
          <p className="text-[0.7rem] uppercase tracking-[0.46em] text-gold">
            Opération terminée
          </p>
          <p className="mt-4 font-display text-xl italic text-ink-2">
            Parce que même le Grinch mérite des cadeaux.
          </p>
          <ShareList gifts={loot} className="mt-6 w-full max-w-xs" />
          <Button variant="ghost" onClick={onRestart}>
            Rejouer
          </Button>
          <Credits />
        </motion.div>
      )}
    </div>
  );
}
