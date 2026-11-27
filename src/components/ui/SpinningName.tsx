"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FIRST_NAME, SPINNING_NAMES, type SpinningEntry } from "@/data/names";

/** Starts on the first name, leaves it after a moment, then changes at random forever, sliding up like a slot
 * machine (the first name never returns). Never the same one twice in a row. Some names are crossed out. */
const FIRST_HOLD_MS = 2600;
const SPIN_MS = 1100;
export function SpinningName() {
  const reduce = useReducedMotion();
  // the first name is fixed so the server and the browser render the same HTML; the shuffle starts after mount
  const [entry, setEntry] = useState<SpinningEntry>(FIRST_NAME);
  const last = useRef(-1);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const spin = () => {
      let i = Math.floor(Math.random() * SPINNING_NAMES.length);
      if (i === last.current) i = (i + 1) % SPINNING_NAMES.length;
      last.current = i;
      setEntry(SPINNING_NAMES[i]);
      timer = setTimeout(spin, SPIN_MS);
    };
    timer = setTimeout(spin, FIRST_HOLD_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span
      aria-hidden
      className="relative mt-1 block h-[1.3em] overflow-hidden text-gold"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={entry.name}
          className="block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
        >
          <span className="relative inline-block">
            {entry.name}
            {entry.struck && (
              <motion.span
                className="absolute -left-[4%] top-[54%] h-[3px] rounded-full bg-danger shadow-[0_0_8px_rgba(200,75,69,0.8)]"
                initial={{ width: 0 }}
                animate={{ width: "108%" }}
                transition={{
                  delay: reduce ? 0 : 0.3,
                  duration: reduce ? 0 : 0.28,
                  ease: "easeOut",
                }}
              />
            )}
          </span>
          {entry.emoji && (
            <span className="ml-2 not-italic">{entry.emoji}</span>
          )}{" "}
          ?
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
