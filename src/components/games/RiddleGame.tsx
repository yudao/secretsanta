"use client";

import { useState } from "react";
import { useLater } from "./useLater";
import type { GameProps } from "./types";

type Choice = { label: string; correct: boolean };
type Config = {
  rounds: readonly { riddle: string; choices: readonly Choice[] }[];
};

export function RiddleGame({
  config,
  onSolve,
  onMistake,
  disabled,
}: GameProps<Config>) {
  const later = useLater();
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<readonly number[]>([]);
  const [won, setWon] = useState<number | null>(null);
  const current = config.rounds[round];
  const last = round === config.rounds.length - 1;

  const pick = (i: number) => {
    if (disabled || won !== null || wrong.includes(i)) return;
    if (current.choices[i].correct) {
      setWon(i);
      later(() => {
        if (last) return onSolve();
        setRound((r) => r + 1);
        setWrong([]);
        setWon(null);
      }, 850);
    } else {
      setWrong((w) => [...w, i]);
      onMistake();
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      {config.rounds.length > 1 && (
        <p className="mb-3 text-center text-[0.65rem] uppercase tracking-[0.3em] text-ink-2">
          Énigme {round + 1} / {config.rounds.length}
        </p>
      )}
      <p
        key={round}
        className="font-display text-[1.3rem] italic leading-snug text-ink"
      >
        « {current.riddle} »
      </p>
      <div className="mt-6 flex flex-col gap-2">
        {current.choices.map((c, i) => (
          <button
            key={`${round}-${c.label}`}
            type="button"
            onClick={() => pick(i)}
            disabled={disabled || won !== null || wrong.includes(i)}
            className={`min-h-14 border px-4 text-left text-[0.95rem] transition-colors ${
              won === i
                ? "border-glow bg-deep text-glow"
                : wrong.includes(i)
                  ? "border-danger/50 text-ink-2 line-through opacity-60"
                  : "border-ink-2/30 bg-bg-2 text-ink hover:border-gold/70"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
