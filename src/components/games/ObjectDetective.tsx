"use client";

import { useState } from "react";
import { useLater } from "./useLater";
import type { GameProps } from "./types";
import { asset } from "@/lib/asset";

type Config = {
  /** the product photo, blurred until clues are opened */
  image: string;
  clues: readonly string[];
  choices: readonly { label: string; correct: boolean }[];
};

export function ObjectDetective({
  config,
  onSolve,
  onMistake,
  disabled,
}: GameProps<Config>) {
  const later = useLater();
  const [unlocked, setUnlocked] = useState(0);
  const [wrong, setWrong] = useState<readonly number[]>([]);
  const [won, setWon] = useState<number | null>(null);
  // heavy enough that the shape is unreadable until a clue or two are open; sharp once it is found
  const blur = won !== null ? 0 : Math.max(0, 28 - unlocked * 8);

  const pick = (i: number) => {
    if (disabled || won !== null || wrong.includes(i)) return;
    if (config.choices[i].correct) {
      setWon(i);
      later(onSolve, 800);
    } else {
      setWrong((w) => [...w, i]);
      onMistake();
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mx-auto h-48 w-48 overflow-hidden bg-white shadow-[0_0_40px_rgba(185,230,106,0.3)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export: no image optimizer */}
        <img
          src={asset(config.image)}
          alt={won !== null ? "La photo, nette" : "Une photo floue"}
          className="h-full w-full scale-110 object-contain transition-[filter] duration-700"
          style={{ filter: `blur(${blur}px)` }}
        />
      </div>
      <ul className="mt-4 space-y-2 text-[0.95rem] text-ink">
        {config.clues.slice(0, unlocked).map((c, i) => (
          <li key={c} className="flex gap-3">
            <span className="font-display italic text-gold">{i + 1}.</span>
            {c}
          </li>
        ))}
      </ul>
      {unlocked === 0 && (
        <p className="mt-4 text-center text-sm italic text-ink-2">
          Une photo floue... Débloquez un indice pour y voir plus clair.
        </p>
      )}
      {unlocked < config.clues.length && (
        <button
          type="button"
          onClick={() => setUnlocked((u) => u + 1)}
          disabled={disabled}
          className="mt-3 min-h-11 text-[0.7rem] uppercase tracking-[0.3em] text-ink-2 hover:text-ink"
        >
          Débloquer un indice ({unlocked}/{config.clues.length})
        </button>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {config.choices.map((c, i) => (
          <button
            key={c.label}
            type="button"
            onClick={() => pick(i)}
            disabled={disabled || won !== null || wrong.includes(i)}
            className={`min-h-14 border px-3 text-sm transition-colors ${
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
