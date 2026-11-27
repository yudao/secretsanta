"use client";

import { useEffect, useState } from "react";
import { soundtrack } from "@/lib/audio/soundtrack";
import { EXPRESSION_IDS } from "@/types/character";
import { asset } from "@/lib/asset";

const IMAGES = [
  ...EXPRESSION_IDS.map((id) => `/grinch/${id}.webp`),
  "/scenes/lair-exterior.webp",
  "/scenes/surveillance-office.webp",
  "/scenes/lair-hall.webp",
  "/scenes/door.webp",
].map(asset);
const MIN_MS = 1800; // a loading screen that flashes by feels like a glitch
const MAX_MS = 16000; // never block the player on a slow connection

/** Loads what the first minutes need (portraits, sets, both tracks, fonts) while the player waits at the door. */
export function usePreload() {
  const [done, setDone] = useState(0);
  const [ready, setReady] = useState(false);
  const total = IMAGES.length + 2 + 1;

  useEffect(() => {
    let alive = true;
    const began = performance.now();
    let n = 0;
    const tick = () => {
      n++;
      if (!alive) return;
      setDone(n);
      if (n >= total)
        setTimeout(
          () => alive && setReady(true),
          Math.max(0, MIN_MS - (performance.now() - began)),
        );
    };
    for (const src of IMAGES) {
      const img = new Image();
      img.decoding = "async";
      img.onload = tick;
      img.onerror = tick;
      img.src = src;
    }
    void soundtrack.preload(tick);
    void document.fonts.ready.then(tick);
    const fallback = setTimeout(() => alive && setReady(true), MAX_MS);
    return () => {
      alive = false;
      clearTimeout(fallback);
    };
  }, [total]);

  return { progress: Math.min(1, done / total), ready };
}
