"use client";

import { useCallback, useEffect, useRef } from "react";

/** setTimeout that is cancelled on unmount, so late callbacks never fire into a dead game. */
export function useLater() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);
  return useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
}
