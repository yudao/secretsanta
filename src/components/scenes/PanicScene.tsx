"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GrinchStage } from "@/components/character/GrinchStage";
import { useDialogue } from "@/components/character/useDialogue";
import { SecurityAlert } from "@/components/ui/SecurityAlert";
import { PANIC_LINES } from "@/data/dialogue";
import { DialogueDock } from "./DialogueDock";

/** The hidden lamp was touched: alarm, panic, and the Grinch (who loves cheaters) hands over the whole list. */
export function PanicScene({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const { index, line, expression, echo, shown, ready, isLast, advance } =
    useDialogue(PANIC_LINES);

  return (
    <motion.div
      className="fixed inset-0 z-[55] overflow-hidden bg-bg/90"
      initial={{ opacity: 0 }}
      animate={
        reduce ? { opacity: 1 } : { opacity: 1, x: [0, -9, 9, -7, 7, -4, 4, 0] }
      }
      transition={{ duration: 0.6 }}
    >
      <GrinchStage expression={expression} />
      <DialogueDock
        line={line}
        index={index}
        total={PANIC_LINES.length}
        shown={shown}
        ready={ready}
        echo={echo}
        isLast={isLast}
        onNext={advance}
        onLast={onDone}
      />
      <SecurityAlert show={index === 0} />
    </motion.div>
  );
}
