"use client";

import type { ReactNode } from "react";
import { splitWords } from "@/engine/transcript";
import type { DialogueLine } from "@/types/character";

interface Props {
  line: DialogueLine;
  index: number;
  total: number;
  /** words already on screen: the line is typed out word by word */
  shown: number;
  /** what the player just said to get this line, shown small above it */
  echo?: string | null;
  onAdvance?: () => void;
  avatar?: ReactNode;
}

/** One line at a time, subtitled, tap to advance. Solid plate, no glass effect. */
export function GrinchDialogue({
  line,
  index,
  total,
  shown,
  echo,
  onAdvance,
  avatar,
}: Props) {
  // the quotes belong to the first and last word: they appear and close with the speech
  const words = splitWords(line.text);
  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Dialogue du Grinch"
      onClick={onAdvance}
      className="mx-auto w-full max-w-xl cursor-pointer select-none border-t border-gold/40 bg-bg/80 px-5 pb-4 pt-4"
    >
      <div className="mb-2 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.36em] text-gold">
        <span className="flex items-center gap-3">
          {avatar}
          Le Grinch
        </span>
        <span aria-hidden className="tabular-nums text-ink-2">
          {index + 1}/{total}
        </span>
      </div>
      <p
        aria-hidden
        className="mb-1 min-h-[1.2rem] text-[0.82rem] italic text-gold/90"
      >
        {echo ? `Vous : « ${echo} »` : ""}
      </p>
      <div className="min-h-[5.6rem]">
        <span className="sr-only">{line.text}</span>
        <p
          aria-hidden
          className="font-display text-[1.45rem] italic leading-snug text-ink sm:text-[1.7rem]"
        >
          {words.map((w, i) => (
            <span
              key={`${line.text}-${i}`}
              className={`transition-opacity duration-200 ${i < shown ? "opacity-100" : "opacity-0"}`}
            >
              {i === 0 ? "« " : ""}
              {w}
              {i === words.length - 1 ? " »" : " "}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
