"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { codeFromClues } from "@/engine/code-breaker";
import { useLater } from "./useLater";
import type { GameProps } from "./types";

type Config = { clues: readonly { text: string; digit: number }[] };

export function CodeBreaker({
  config,
  onSolve,
  onMistake,
  disabled,
}: GameProps<Config>) {
  const code = codeFromClues(config.clues);
  const later = useLater();
  const [digits, setDigits] = useState("");
  const [shake, setShake] = useState(0);
  const [ok, setOk] = useState(false);
  const locked = disabled || ok;

  const press = (d: string) =>
    !locked && setDigits((x) => (x.length < code.length ? x + d : x));
  const erase = () => !locked && setDigits((x) => x.slice(0, -1));
  const submit = () => {
    if (locked || digits.length !== code.length) return;
    if (digits === code) {
      setOk(true);
      later(onSolve, 800);
    } else {
      setShake((s) => s + 1);
      setDigits("");
      onMistake();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") erase();
      else if (e.key === "Enter") submit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mx-auto w-full max-w-sm">
      <ol className="space-y-3">
        {config.clues.map((c, i) => (
          <li
            key={c.text}
            className="flex gap-3 text-[0.95rem] leading-snug text-ink"
          >
            <span className="mt-[2px] font-display text-lg italic text-gold">
              {i + 1}.
            </span>
            {c.text}
          </li>
        ))}
      </ol>

      <motion.div
        key={shake}
        className="mt-6 flex justify-center gap-3"
        animate={{ x: shake ? [0, -9, 9, -6, 6, 0] : 0 }}
        transition={{ duration: 0.4 }}
      >
        {Array.from({ length: code.length }, (_, i) => (
          <div
            key={i}
            aria-label={
              digits[i]
                ? `Chiffre ${i + 1}: ${digits[i]}`
                : `Chiffre ${i + 1}: vide`
            }
            className={`flex h-16 w-14 items-center justify-center border font-display text-4xl ${
              ok
                ? "border-glow text-glow"
                : digits[i]
                  ? "border-gold text-ink"
                  : "border-ink-2/40 text-ink-2"
            }`}
          >
            {digits[i] ?? "·"}
          </div>
        ))}
      </motion.div>

      <div className="mx-auto mt-5 grid max-w-[16rem] grid-cols-3 gap-2">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <Key key={d} onClick={() => press(d)} disabled={locked}>
            {d}
          </Key>
        ))}
        <Key onClick={erase} disabled={locked} label="Effacer">
          ⌫
        </Key>
        <Key onClick={() => press("0")} disabled={locked}>
          0
        </Key>
        <Key
          onClick={submit}
          disabled={locked || digits.length !== code.length}
          label="Valider"
          accent
        >
          ✓
        </Key>
      </div>
    </div>
  );
}

function Key({
  children,
  onClick,
  disabled,
  label,
  accent,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  label?: string;
  accent?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`h-12 border text-lg transition-colors disabled:opacity-35 ${
        accent
          ? "border-gold/70 bg-deep/70 text-gold hover:bg-grinch hover:text-bg"
          : "border-ink-2/30 bg-bg-2 text-ink hover:border-gold/60"
      }`}
    >
      {children}
    </button>
  );
}
