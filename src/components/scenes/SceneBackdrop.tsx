"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  src: string;
  /** Tailwind classes for background-position / transform-origin per breakpoint */
  className?: string;
  from?: number;
  to?: number;
  seconds?: number;
}

/** Full-bleed scene picture with a slow camera push. Static under prefers-reduced-motion. */
export function SceneBackdrop({
  src,
  className = "",
  from = 1,
  to = 1.12,
  seconds = 22,
}: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`absolute inset-0 bg-cover bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${src})` }}
      initial={{ scale: from }}
      animate={{ scale: reduce ? from : to }}
      transition={{ duration: reduce ? 0 : seconds, ease: [0.2, 0.55, 0.3, 1] }}
    />
  );
}
