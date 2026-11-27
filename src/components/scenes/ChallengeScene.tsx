"use client";

import { motion } from "framer-motion";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { GrinchAvatar } from "@/components/character/GrinchAvatar";
import { PeekCue, type Cue } from "@/components/character/PeekCue";
import { ChallengeGame } from "@/components/games";
import { Button } from "@/components/ui/Button";
import type { Challenge } from "@/types/challenge";
import type { Gift } from "@/types/gift";
import { ChestSlam } from "./ChestSlam";

type Phase = "intro" | "play" | "solved" | "slam";
interface Props {
  gift: Gift;
  challenge: Challenge;
  /** times he already slammed this chest: each one makes the next attempt kinder */
  slams: number;
  onSolved: () => void;
  onLeave: () => void;
  onSlammed: () => void;
}

export function ChallengeScene({
  gift,
  challenge,
  slams,
  onSolved,
  onLeave,
  onSlammed,
}: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [hintCount, setHintCount] = useState(0);
  const [cue, setCue] = useState<Cue | null>(null);
  const cueId = useRef(0);
  // counted in a ref: games may call onMistake from timers that hold an older render's closure
  const mistakesRef = useRef(0);
  const solved = useEffectEvent(onSolved);
  const leave = useEffectEvent(onLeave);

  const peek = (kind: Cue["kind"]) => setCue({ id: ++cueId.current, kind });

  const onMistake = () => {
    const n = ++mistakesRef.current;
    if (n >= challenge.maxMistakes) {
      setPhase("slam");
      return;
    }
    if (n % challenge.reactEvery === 0) peek("fail"); // the Grinch peeks over the edge, then ducks away
  };

  const onSolve = () => {
    setPhase("solved");
    peek("win");
  };

  const useHint = () => {
    if (hintCount >= challenge.hints.length) return;
    setHintCount(hintCount + 1);
  };

  const assist = () => {
    setPhase("solved");
    peek("win");
  };

  useEffect(() => {
    if (phase !== "solved") return;
    const t = setTimeout(() => solved(), 2200);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && phase !== "slam" && leave();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  const intro =
    slams > 0
      ? `Encore vous. Cette fois, j'ai ajouté un cadenas. ${challenge.introduction}`
      : challenge.introduction;
  const canHint = phase === "play" && hintCount < challenge.hints.length;
  const canAssist = phase === "play" && slams > 0;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-title"
      className="fixed inset-0 z-50 flex flex-col bg-bg/96"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <header className="flex items-start justify-between gap-3 px-5 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3rem)]">
        <div className="flex items-center gap-3">
          <Padlock open={phase === "solved"} />
          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.36em] text-gold">
              Coffre classifié Nº {gift.reference}
            </p>
            <h2
              id="challenge-title"
              className="font-display text-[1.5rem] font-semibold leading-tight text-ink"
            >
              {challenge.title}
            </h2>
          </div>
        </div>
        {phase !== "solved" && (
          <Button
            variant="ghost"
            onClick={onLeave}
            className="!min-h-11 !px-2 !text-[0.65rem]"
          >
            Quitter
          </Button>
        )}
      </header>

      {(canHint || canAssist) && (
        <div className="flex justify-end gap-2 px-4">
          {canHint && (
            <Button
              variant="ghost"
              onClick={useHint}
              className="!min-h-11 !px-3 !text-[0.65rem]"
            >
              Indice ({hintCount}/{challenge.hints.length})
            </Button>
          )}
          {canAssist && (
            <Button
              variant="ghost"
              onClick={assist}
              className="!min-h-11 !px-3 !text-[0.65rem]"
            >
              Passage assisté
            </Button>
          )}
        </div>
      )}

      <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3">
        {phase === "intro" ? (
          <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
            <GrinchAvatar expression="thinking" size={88} />
            <p className="font-display text-[1.35rem] italic leading-snug text-ink">
              « {intro} »
            </p>
            <Button onClick={() => setPhase("play")} className="w-full">
              Relever le défi
            </Button>
          </div>
        ) : (
          <>
            <ChallengeGame
              challenge={challenge}
              onSolve={onSolve}
              onMistake={onMistake}
              disabled={phase !== "play"}
            />
            {hintCount > 0 && (
              <ul className="mx-auto mt-6 max-w-sm space-y-2 border-t border-ink-2/20 pt-4 text-sm text-ink-2">
                {challenge.hints.slice(0, hintCount).map((h) => (
                  <li key={h}>
                    <span className="mr-2 text-gold">Indice</span>
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>

      <PeekCue cue={cue} />
      {phase === "slam" && <ChestSlam seed={slams} onDone={onSlammed} />}
    </motion.div>
  );
}

function Padlock({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`h-9 w-9 ${open ? "text-glow" : "text-gold"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <rect x="6" y="14" width="20" height="14" rx="2" />
      <path
        d={open ? "M10 14V9a6 6 0 0 1 11-3" : "M10 14V9a6 6 0 0 1 12 0v5"}
      />
      <circle cx="16" cy="21" r="1.8" fill="currentColor" />
    </svg>
  );
}
