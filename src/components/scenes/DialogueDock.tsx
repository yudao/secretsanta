"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { GrinchDialogue } from "@/components/character/GrinchDialogue";
import type { DialogueLine } from "@/types/character";

interface Props {
  line: DialogueLine;
  index: number;
  total: number;
  shown: number;
  /** the whole line is on screen: only then can the player answer */
  ready: boolean;
  echo?: string | null;
  isLast: boolean;
  onNext: () => void;
  /** what the last-line reply does (start the operation, open the dossier...); defaults to onNext */
  onLast?: () => void;
  avatar?: ReactNode;
}

/**
 * Dialogue plate. The only button is the player's own pre-written line, and it appears only once the
 * Grinch has finished speaking: no "Suivant", never an answer before the question is over.
 */
export function DialogueDock({
  line,
  index,
  total,
  shown,
  ready,
  echo,
  isLast,
  onNext,
  onLast,
  avatar,
}: Props) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 bg-gradient-to-t from-bg via-bg/80 to-transparent px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-24">
      <GrinchDialogue
        line={line}
        index={index}
        total={total}
        shown={shown}
        echo={echo}
        onAdvance={onNext}
        avatar={avatar}
      />
      <div className="flex min-h-[4.75rem] w-full max-w-xl items-stretch">
        {ready ? (
          <motion.button
            key={line.text}
            type="button"
            onClick={isLast ? (onLast ?? onNext) : onNext}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.35 }}
            className={`group flex min-h-[4.75rem] w-full items-center gap-3 border px-4 py-3 text-left font-display text-[1.45rem] italic leading-snug sm:text-[1.65rem] text-ink transition-colors hover:bg-grinch hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-glow ${
              isLast ? "border-gold bg-deep" : "border-gold/60 bg-deep/60"
            }`}
          >
            <span className="font-sans text-[0.6rem] font-medium not-italic uppercase tracking-[0.3em] text-gold group-hover:text-bg">
              Vous
            </span>
            <span className="flex-1">« {line.reply} »</span>
            {isLast && (
              <span aria-hidden className="font-sans not-italic text-gold">
                →
              </span>
            )}
          </motion.button>
        ) : null}
      </div>
    </div>
  );
}
