"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ShareList } from "@/components/ui/ShareList";
import { PRIORITY_LABEL } from "@/data/gifts";
import type { Gift } from "@/types/gift";
import { asset } from "@/lib/asset";

interface Props {
  gifts: readonly Gift[];
  discovered: readonly string[];
  selected: readonly string[];
  onToggle: (giftId: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

const money = (price: number, currency: string) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);

/** The loot: every dossier found so far, to pick from. Confirming it starts the closing scene. */
export function LootList({
  gifts,
  discovered,
  selected,
  onToggle,
  onConfirm,
  onClose,
}: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const picked = gifts.filter((g) => selected.includes(g.id));
  const total = picked.reduce((sum, g) => sum + (g.price ?? 0), 0);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="loot-title"
      className="fixed inset-0 z-50 flex flex-col bg-bg/97"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <header className="px-5 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3rem)]">
        <p className="text-[0.58rem] uppercase tracking-[0.36em] text-gold">
          Dossiers déclassifiés : {discovered.length} / {gifts.length}
        </p>
        <h2
          id="loot-title"
          className="font-display text-[2rem] font-semibold leading-tight text-ink"
        >
          Mon butin
        </h2>
      </header>

      <ul className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {gifts.map((g) => {
          const found = discovered.includes(g.id);
          const on = selected.includes(g.id);
          return (
            <li
              key={g.id}
              className={`flex gap-4 border p-4 ${on ? "border-gold bg-deep/50" : "border-ink-2/25 bg-bg-2"}`}
            >
              {found ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export: no image optimizer
                <img
                  src={asset(g.image)}
                  alt={g.name}
                  className="h-16 w-16 shrink-0 bg-white object-contain p-1"
                />
              ) : (
                <span
                  aria-hidden
                  className="flex h-16 w-16 shrink-0 items-center justify-center border border-ink-2/30 font-display text-4xl text-ink-2/60"
                >
                  ?
                </span>
              )}
              <div className="min-w-0 flex-1">
                {found ? (
                  <>
                    <p className="text-[0.55rem] uppercase tracking-[0.34em] text-ink-2">
                      Nº {g.reference}
                    </p>
                    <p className="font-display text-xl font-semibold uppercase leading-tight tracking-[0.04em] text-ink">
                      {g.name}
                    </p>
                    <p className="mt-1 font-display text-[0.95rem] italic leading-snug text-ink-2">
                      « {g.description} »
                    </p>
                    <p className="mt-2 text-xs text-ink-2">
                      {g.price !== undefined && (
                        <span className="mr-3 text-ink">
                          {money(g.price, g.currency)}
                        </span>
                      )}
                      <span className="text-gold">
                        {PRIORITY_LABEL[g.priority]}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggle(g.id)}
                      aria-pressed={on}
                      className={`mt-3 min-h-11 border px-4 text-[0.65rem] uppercase tracking-[0.28em] transition-colors ${
                        on
                          ? "border-gold bg-gold text-bg"
                          : "border-gold/60 text-ink hover:bg-grinch hover:text-bg"
                      }`}
                    >
                      {on ? "Dans mon butin ✓" : "Ajouter à mon butin"}
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-[0.55rem] uppercase tracking-[0.34em] text-ink-2">
                      Nº {g.reference}
                    </p>
                    <p className="font-display text-xl italic text-ink-2">
                      Dossier verrouillé
                    </p>
                    <p className="mt-1 text-xs text-ink-2/70">
                      Un coffre à ouvrir dans la caverne.
                    </p>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <footer className="border-t border-gold/30 bg-bg-2 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <div className="mx-auto flex max-w-md items-center justify-between text-sm text-ink-2">
          <span>
            {picked.length} cadeau{picked.length > 1 ? "x" : ""}
          </span>
          {picked.length > 0 && (
            <span className="text-ink">
              Budget indicatif : {money(total, "EUR")}
            </span>
          )}
        </div>
        <div className="mx-auto mt-3 flex max-w-md flex-col gap-1">
          <ShareList gifts={picked} />
          <Button
            onClick={onConfirm}
            disabled={picked.length === 0}
            className="w-full disabled:opacity-40"
          >
            Confirmer ma sélection
          </Button>
          <Button variant="ghost" onClick={onClose} className="w-full">
            Retour à la caverne
          </Button>
        </div>
      </footer>
    </motion.div>
  );
}
