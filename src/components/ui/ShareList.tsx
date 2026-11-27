"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  LIST_TITLE,
  copyText,
  listText,
  mailtoHref,
  whatsappHref,
} from "@/lib/share-list";
import type { Gift } from "@/types/gift";

const linkClass =
  "flex min-h-12 flex-1 items-center justify-center border border-gold/60 bg-deep/60 px-3 text-[0.7rem] uppercase tracking-[0.24em] text-ink transition-colors hover:bg-grinch hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow";

/**
 * One button: "Envoyer ma liste". On a phone it opens the system share sheet (WhatsApp, SMS, mail, notes...).
 * Where there is none, three choices appear right under it: mail, WhatsApp, copy. If even copying is refused
 * (some phones), the text is shown so it can be selected by hand.
 */
export function ShareList({
  gifts,
  className,
}: {
  gifts: readonly Gift[];
  className?: string;
}) {
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const text = useMemo(() => listText(gifts), [gifts]);

  const send = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: LIST_TITLE, text });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return; // the player closed the sheet
      }
    }
    setPanel(true);
  };

  const copy = async () =>
    setCopied((await copyText(text)) ? "done" : "failed");

  return (
    <div className={className}>
      <Button
        onClick={send}
        disabled={gifts.length === 0}
        className="w-full disabled:opacity-40"
      >
        Envoyer ma liste
      </Button>
      {panel && (
        <div className="mt-2 flex gap-2">
          <a href={mailtoHref(text)} className={linkClass}>
            Mail
          </a>
          <a
            href={whatsappHref(text)}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            WhatsApp
          </a>
          <button type="button" onClick={copy} className={linkClass}>
            {copied === "done" ? "Copié ✓" : "Copier"}
          </button>
        </div>
      )}
      {copied === "failed" && (
        <textarea
          readOnly
          value={text}
          rows={6}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Ma liste, à copier à la main"
          className="mt-2 w-full resize-none border border-gold/60 bg-bg-2 p-3 text-base text-ink"
        />
      )}
    </div>
  );
}
