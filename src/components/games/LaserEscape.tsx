"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { isActive, parseLaserGrid, step, type Pos } from "@/engine/laser-grid";
import { useLater } from "./useLater";
import type { GameProps } from "./types";

type Config = { grid: readonly string[] };
const TICK_MS = 1200;

export function LaserEscape({
  config,
  onSolve,
  onMistake,
  disabled,
}: GameProps<Config>) {
  const reduce = useReducedMotion();
  const later = useLater();
  const grid = useMemo(() => parseLaserGrid(config.grid), [config.grid]);
  const [pos, setPos] = useState<Pos>(grid.start);
  const [phase, setPhase] = useState<0 | 1>(0);
  const [hits, setHits] = useState(0);
  const [won, setWon] = useState(false);
  const posRef = useRef<Pos>(grid.start);
  const phaseRef = useRef<0 | 1>(0);
  const lockedRef = useRef(false);
  useEffect(() => {
    lockedRef.current = Boolean(disabled) || won;
  }, [disabled, won]);

  const hit = () => {
    posRef.current = grid.start;
    setPos(grid.start);
    setHits((h) => h + 1);
    onMistake();
  };

  const move = (dr: number, dc: number) => {
    if (lockedRef.current) return;
    const next = step(grid, posRef.current, dr, dc);
    if (!next) return;
    posRef.current = next;
    setPos(next);
    const cell = grid.cells[next.r][next.c];
    if (isActive(cell, phaseRef.current)) hit();
    else if (cell === "T") {
      setWon(true);
      later(onSolve, 900);
    }
  };

  // the beams take turns; if one switches on under the player, that is a hit
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (lockedRef.current) return;
      const next: 0 | 1 = phaseRef.current === 0 ? 1 : 0;
      phaseRef.current = next;
      setPhase(next);
      const { r, c } = posRef.current;
      if (isActive(grid.cells[r][c], next)) hit();
    }, TICK_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, grid]);

  useEffect(() => {
    const keys: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      w: [-1, 0],
      ArrowDown: [1, 0],
      s: [1, 0],
      ArrowLeft: [0, -1],
      a: [0, -1],
      ArrowRight: [0, 1],
      d: [0, 1],
    };
    const onKey = (e: KeyboardEvent) => {
      const m = keys[e.key];
      if (m) {
        e.preventDefault();
        move(m[0], m[1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mx-auto w-full max-w-sm">
      <div
        className="relative mx-auto grid w-[min(72vw,300px)] gap-1"
        style={{ gridTemplateColumns: `repeat(${grid.cols}, 1fr)` }}
        role="grid"
        aria-label="Couloir à lasers"
      >
        {grid.cells.flatMap((row, r) =>
          row.map((cell, c) => {
            const on = isActive(cell, phase);
            const here = pos.r === r && pos.c === c;
            return (
              <div
                key={`${r}-${c}`}
                role="gridcell"
                className={`relative flex aspect-square items-center justify-center border ${
                  cell === "#"
                    ? "border-ink-2/20 bg-ink-2/20"
                    : on
                      ? "border-danger bg-danger/40 shadow-[0_0_14px_rgba(200,75,69,0.8)]"
                      : cell === "L" || cell === "M"
                        ? "border-danger/40 bg-bg-2"
                        : "border-ink-2/20 bg-bg-2"
                }`}
              >
                {cell === "T" && (
                  <span className="font-display text-2xl font-semibold text-gold">
                    ?
                  </span>
                )}
                {cell === "S" && !here && (
                  <span className="h-2 w-2 rounded-full bg-grinch/60" />
                )}
                {here && (
                  <motion.span
                    layoutId="spy"
                    className="h-3/5 w-3/5 rounded-full border-2 border-glow bg-grinch shadow-[0_0_16px_rgba(185,230,106,0.9)]"
                  />
                )}
              </div>
            );
          }),
        )}
        {hits > 0 && (
          <motion.div
            key={hits}
            className="pointer-events-none absolute inset-0 bg-danger/40"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      <div className="mx-auto mt-5 grid w-40 grid-cols-3 gap-1">
        <span />
        <Pad label="Haut" onClick={() => move(-1, 0)}>
          ▲
        </Pad>
        <span />
        <Pad label="Gauche" onClick={() => move(0, -1)}>
          ◀
        </Pad>
        <Pad label="Bas" onClick={() => move(1, 0)}>
          ▼
        </Pad>
        <Pad label="Droite" onClick={() => move(0, 1)}>
          ▶
        </Pad>
      </div>
      <p className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.28em] text-ink-2">
        Flèches du clavier ou boutons
      </p>
    </div>
  );
}

function Pad({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="h-12 border border-ink-2/30 bg-bg-2 text-ink active:bg-grinch active:text-bg"
    >
      {children}
    </button>
  );
}
