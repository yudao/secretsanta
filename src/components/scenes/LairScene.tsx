"use client";

import { useEffect, useRef, useState } from "react";
import { PeekingGrinch } from "@/components/character/PeekingGrinch";
import { GrinchStage } from "@/components/character/GrinchStage";
import { useDialogue } from "@/components/character/useDialogue";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { MissionHud } from "@/components/ui/MissionHud";
import { LAIR_LINES } from "@/data/dialogue";
import type { Gift } from "@/types/gift";
import { DialogueDock } from "./DialogueDock";
import { asset } from "@/lib/asset";

interface Props {
  gifts: readonly Gift[];
  discovered: readonly string[];
  onOpen: (giftId: string) => void;
  /** what he grumbles right after slamming a chest */
  grumble?: string | null;
  /** the little green lamp in the bookshelf: a hidden shortcut */
  onLamp?: () => void;
  lampUsed?: boolean;
  onOpenLoot?: () => void;
}

export function LairScene({
  gifts,
  discovered,
  onOpen,
  grumble,
  onLamp,
  lampUsed = false,
  onOpenLoot,
}: Props) {
  const pan = useRef<HTMLDivElement>(null);
  const lastLampTap = useRef(0);
  const [lampGlint, setLampGlint] = useState(false);
  const {
    index,
    line,
    expression,
    echo,
    shown,
    ready,
    isLast,
    finished,
    advance,
  } = useDialogue(LAIR_LINES);

  // phones: the hall is wider than the screen, start in the middle
  useEffect(() => {
    const el = pan.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  // the hidden lamp needs a double tap, so it is never triggered by accident
  const tapLamp = () => {
    const now = Date.now();
    if (now - lastLampTap.current < 500) {
      lastLampTap.current = 0;
      onLamp?.();
      return;
    }
    lastLampTap.current = now;
    setLampGlint(true);
    setTimeout(() => setLampGlint(false), 500);
  };

  const scrollBy = (dir: 1 | -1) =>
    pan.current?.scrollBy({
      left: dir * pan.current.clientWidth * 0.7,
      behavior: "smooth",
    });

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg">
      <div
        ref={pan}
        className="absolute inset-0 snap-x snap-proximity overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          className="relative h-full min-w-full aspect-[3/2] bg-cover bg-center"
          style={{ backgroundImage: `url(${asset("/scenes/lair-hall.webp")})` }}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-bg/50 via-transparent to-bg/70"
          />
          <button
            type="button"
            onClick={tapLamp}
            disabled={lampUsed}
            aria-label="Petit lampion vert, en haut de la bibliothèque"
            className={`absolute z-[2] h-[8%] min-h-10 w-[5%] min-w-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition-shadow hover:shadow-[0_0_28px_rgba(185,230,106,0.55)] ${lampGlint ? "shadow-[0_0_36px_rgba(185,230,106,0.9)]" : ""} focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow disabled:pointer-events-none`}
            style={{ left: "78.9%", top: "14.2%" }}
          />
          {gifts.map((g) => {
            const open = discovered.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onOpen(g.id)}
                disabled={open}
                aria-label={`Coffre classifié ${g.reference}${open ? ", déjà ouvert" : ", verrouillé"}`}
                className="group absolute flex h-[22%] min-h-16 w-[12%] min-w-16 -translate-x-1/2 -translate-y-1/2 snap-center items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
                style={{ left: `${g.chest.x}%`, top: `${g.chest.y}%` }}
              >
                <span
                  aria-hidden
                  className={`absolute inset-[18%] rounded-full border ${
                    open
                      ? "border-gold/80"
                      : "animate-ping border-glow/70 [animation-duration:2.6s]"
                  }`}
                />
                <span
                  className={`relative border bg-bg/80 px-2 py-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                    open
                      ? "border-gold/80 text-gold"
                      : "border-glow/70 text-glow group-hover:bg-grinch group-hover:text-bg"
                  }`}
                >
                  {open ? "✓ " : ""}
                  {g.reference}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <PeekingGrinch forced={grumble} active={finished} />
      <MissionHud
        found={discovered.length}
        total={gifts.length}
        onOpenLoot={onOpenLoot}
      />

      <div className="md:hidden">
        <button
          type="button"
          aria-label="Voir à gauche"
          onClick={() => scrollBy(-1)}
          className="absolute left-1 top-1/2 z-30 h-12 w-10 -translate-y-1/2 text-2xl text-ink-2"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Voir à droite"
          onClick={() => scrollBy(1)}
          className="absolute right-1 top-1/2 z-30 h-12 w-10 -translate-y-1/2 text-2xl text-ink-2"
        >
          ›
        </button>
      </div>

      {!finished && <GrinchStage expression={expression} />}
      {!finished && (
        <DialogueDock
          line={line}
          index={index}
          total={LAIR_LINES.length}
          shown={shown}
          ready={ready}
          echo={echo}
          isLast={isLast}
          onNext={advance}
        />
      )}
      <FilmGrain />
    </main>
  );
}
