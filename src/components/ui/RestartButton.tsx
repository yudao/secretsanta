"use client";

import { useEffect, useState } from "react";
import { clearProgress } from "@/lib/progress-store";

/** Wipes the saved progress and starts over. Two taps, so nobody does it by accident. */
export function RestartButton() {
  const [sure, setSure] = useState(false);

  // the confirmation only lasts a few seconds
  useEffect(() => {
    if (!sure) return;
    const t = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(t);
  }, [sure]);

  return (
    <button
      type="button"
      onClick={() => {
        if (!sure) return setSure(true);
        clearProgress();
        window.location.reload();
      }}
      className="min-h-11 px-3 text-[0.62rem] uppercase tracking-[0.3em] text-ink-2/80 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
    >
      {sure ? "Tout effacer ?" : "Recommencer"}
    </button>
  );
}
