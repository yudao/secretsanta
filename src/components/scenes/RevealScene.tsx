"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { GrinchStage } from "@/components/character/GrinchStage";
import { useDialogue } from "@/components/character/useDialogue";
import { Button } from "@/components/ui/Button";
import { PRIORITY_LABEL } from "@/data/gifts";
import { REVEAL_LINES } from "@/data/dialogue";
import type { Gift } from "@/types/gift";
import { DialogueDock } from "./DialogueDock";
import { asset } from "@/lib/asset";

interface Props {
  gift: Gift;
  selected: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const money = (price: number, currency: string) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);

export function RevealScene({ gift, selected, onToggle, onClose }: Props) {
  const reduce = useReducedMotion();
  const lines = gift.reveal.length > 0 ? gift.reveal : REVEAL_LINES; // a different scene for each chest
  const {
    index,
    line,
    expression,
    echo,
    shown,
    ready,
    isLast,
    finished: done,
    advance,
  } = useDialogue(lines);
  const primary = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (done) primary.current?.focus();
  }, [done]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-bg/92"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[17%] h-[160vmax] md:top-[36%] w-[160vmax] -translate-x-1/2 -translate-y-1/2 opacity-30 [background:repeating-conic-gradient(from_0deg,rgba(185,230,106,0.55)_0deg_5deg,transparent_5deg_22deg)] [mask-image:radial-gradient(circle,#000_0%,transparent_34%)]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[17%] h-[70vmin] md:top-[36%] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(185,230,106,0.55),transparent_68%)]"
        initial={{ scale: 0.1, opacity: 1 }}
        animate={{ scale: 1.5, opacity: 0.5 }}
        transition={{ duration: reduce ? 0.01 : 1.4, ease: "easeOut" }}
      />

      <motion.div
        className="absolute left-1/2 top-[17%] -translate-x-1/2 -translate-y-1/2 rotate-[-3deg] md:top-[36%]"
        initial={{ scale: 0.3, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{
          delay: reduce ? 0 : 0.5,
          duration: reduce ? 0.01 : 0.9,
          ease: [0.16, 1.2, 0.3, 1],
        }}
      >
        {/* the product photo, pinned to the dossier */}
        <div className="bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.7),0_0_40px_rgba(201,169,110,0.4)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: no image optimizer */}
          <img
            src={asset(gift.image)}
            alt={gift.name}
            className="h-36 w-36 object-contain sm:h-52 sm:w-52"
          />
        </div>
      </motion.div>

      {!done && <GrinchStage expression={expression} side />}
      {!done && (
        <DialogueDock
          line={line}
          index={index}
          total={lines.length}
          shown={shown}
          ready={ready}
          echo={echo}
          isLast={isLast}
          onNext={advance}
        />
      )}

      <AnimatePresence>
        {done && (
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            className="absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md border border-gold/50 bg-bg-2 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:bottom-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="text-[0.62rem] uppercase tracking-[0.4em] text-gold">
              Dossier déclassifié Nº {gift.reference}
            </p>
            <h2
              id="dossier-title"
              className="mt-2 font-display text-[1.9rem] font-semibold uppercase leading-tight tracking-[0.06em] text-ink"
            >
              {gift.name}
            </h2>
            <p className="mt-3 font-display text-lg italic leading-snug text-ink-2">
              « {gift.description} »
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-ink-2/20 pt-4 text-sm">
              {gift.price !== undefined && (
                <div>
                  <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-ink-2">
                    Budget indicatif
                  </dt>
                  <dd className="mt-1 text-ink">
                    {money(gift.price, gift.currency)}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-[0.58rem] uppercase tracking-[0.3em] text-ink-2">
                  Priorité
                </dt>
                <dd className="mt-1 text-gold">
                  {PRIORITY_LABEL[gift.priority]}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-2">
              <Button ref={primary} onClick={onToggle} className="w-full">
                {selected ? "Retirer de mon butin" : "Ajouter à mon butin"}
              </Button>
              <Button variant="ghost" onClick={onClose} className="w-full">
                Retour à l&apos;exploration
              </Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
