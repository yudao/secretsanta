"use client";

import { useEffect, useState } from "react";
import { GrinchStage } from "@/components/character/GrinchStage";
import { useDialogue } from "@/components/character/useDialogue";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { SecurityAlert } from "@/components/ui/SecurityAlert";
import { BRIEFING_ALERT_AT, BRIEFING_LINES } from "@/data/dialogue";
import { DialogueDock } from "./DialogueDock";
import { SceneBackdrop } from "./SceneBackdrop";
import { asset } from "@/lib/asset";

export function BriefingScene({ onContinue }: { onContinue: () => void }) {
  const [entered, setEntered] = useState(false);
  const [alertOver, setAlertOver] = useState(false);
  const { index, line, expression, echo, shown, ready, isLast, advance } =
    useDialogue(BRIEFING_LINES, entered);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (index !== BRIEFING_ALERT_AT) return;
    const t = setTimeout(() => setAlertOver(true), 2600);
    return () => clearTimeout(t);
  }, [index]);
  const alert = index === BRIEFING_ALERT_AT && !alertOver;

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg">
      <SceneBackdrop
        src={asset("/scenes/surveillance-office.webp")}
        from={1}
        to={1.14}
        seconds={24}
        className="bg-[position:22%_50%] [transform-origin:30%_40%] md:bg-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/90"
      />
      {entered && <GrinchStage expression={expression} side />}
      {entered && (
        <DialogueDock
          line={line}
          index={index}
          total={BRIEFING_LINES.length}
          shown={shown}
          ready={ready}
          echo={echo}
          isLast={isLast}
          onNext={advance}
          onLast={onContinue}
        />
      )}
      <SecurityAlert show={alert} />
      <FilmGrain />
    </main>
  );
}
