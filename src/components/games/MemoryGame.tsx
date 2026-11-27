"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SymbolGlyph, type SymbolId } from "@/components/ui/SymbolGlyph";
import { buildDeck, isMatch } from "@/engine/memory";
import { useLater } from "./useLater";
import type { GameProps } from "./types";

type Config = { symbols: readonly SymbolId[] };

export function MemoryGame({
  config,
  onSolve,
  onMistake,
  disabled,
}: GameProps<Config>) {
  const later = useLater();
  const [deck] = useState(() => buildDeck(config.symbols, Math.random));
  const [faceUp, setFaceUp] = useState<readonly number[]>([]);
  const [matched, setMatched] = useState<readonly number[]>([]);
  const [busy, setBusy] = useState(false);
  const [peeking, setPeeking] = useState(false);
  const [peeks, setPeeks] = useState(2);
  const locked = disabled || busy || peeking;

  const flip = (i: number) => {
    if (locked || matched.includes(i) || faceUp.includes(i)) return;
    const next = [...faceUp, i];
    setFaceUp(next);
    if (next.length < 2) return;
    const [a, b] = next;
    if (isMatch(deck[a], deck[b])) {
      const all = [...matched, a, b];
      setMatched(all);
      setFaceUp([]);
      if (all.length === deck.length) later(onSolve, 900);
    } else {
      setBusy(true);
      onMistake();
      later(() => {
        setFaceUp([]);
        setBusy(false);
      }, 850);
    }
  };

  const peek = () => {
    if (locked || peeks === 0) return;
    setPeeks((p) => p - 1);
    setPeeking(true);
    later(() => setPeeking(false), 1100);
  };

  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="mb-4 text-center text-[0.7rem] uppercase tracking-[0.3em] text-ink-2">
        Paires trouvées : {matched.length / 2} / {deck.length / 2}
      </p>
      <div className="grid grid-cols-4 gap-2 [perspective:900px]">
        {deck.map((card, i) => {
          const up = peeking || faceUp.includes(i) || matched.includes(i);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(i)}
              aria-label={up ? `Carte : ${card.symbol}` : "Carte face cachée"}
              className="relative aspect-[3/4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
            >
              <motion.span
                className="absolute inset-0 [transform-style:preserve-3d]"
                animate={{ rotateY: up ? 180 : 0 }}
                transition={{ duration: 0.35 }}
              >
                <span className="absolute inset-0 flex items-center justify-center border border-gold/50 bg-deep [backface-visibility:hidden]">
                  <span className="h-6 w-6 rotate-45 border border-gold/60" />
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center border bg-bg-2 [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                    matched.includes(i)
                      ? "border-glow text-glow"
                      : "border-ink-2/40 text-gold"
                  }`}
                >
                  <SymbolGlyph
                    symbol={card.symbol as SymbolId}
                    className="h-9 w-9"
                  />
                </span>
              </motion.span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={peek}
        disabled={locked || peeks === 0}
        className="mx-auto mt-5 block min-h-11 px-4 text-[0.7rem] uppercase tracking-[0.3em] text-ink-2 hover:text-ink disabled:opacity-35"
      >
        Jeter un œil ({peeks})
      </button>
    </div>
  );
}
