"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useEffectEvent, useState } from "react";
import { GrinchPortrait } from "@/components/character/GrinchPortrait";
import { SLAM_SHOUTS } from "@/data/mutters";

const SHUTTER =
  "bg-[linear-gradient(#1b2620,#0e1511)] [background-image:radial-gradient(circle,rgba(201,169,110,0.35)_1.5px,transparent_2px),linear-gradient(#1b2620,#0e1511)] [background-size:26px_26px,100%_100%]";

/** He bursts in, shouts, and slams the chest shut. Nothing is lost: the player can try again. */
export function ChestSlam({
  seed,
  onDone,
}: {
  seed: number;
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const lines = SLAM_SHOUTS[seed % SLAM_SHOUTS.length];
  const [shut, setShut] = useState(false);
  const finish = useEffectEvent(onDone);

  useEffect(() => {
    const slam = setTimeout(() => setShut(true), reduce ? 300 : 1900);
    const end = setTimeout(() => finish(), reduce ? 1500 : 4400);
    return () => {
      clearTimeout(slam);
      clearTimeout(end);
    };
  }, [reduce]);

  return (
    <motion.div
      role="alert"
      className="fixed inset-0 z-[60] overflow-hidden bg-bg/80"
      initial={{ opacity: 0 }}
      animate={
        reduce || !shut
          ? { opacity: 1 }
          : { opacity: 1, x: [0, -14, 12, -8, 6, 0], y: [0, 6, -5, 3, 0] }
      }
      transition={{ duration: shut ? 0.45 : 0.2 }}
    >
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto w-[150vw] max-w-[1100px] md:w-[min(90vw,1100px)] md:translate-x-0">
        <motion.div
          initial={reduce ? false : { x: "115%", rotate: 8 }}
          animate={{ x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 19 }}
        >
          <GrinchPortrait expression={shut ? "victory" : "angry"} />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 top-[12%] z-20 px-5 text-center"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: reduce ? 0 : 0.35,
          duration: 0.25,
          ease: [0.2, 1.5, 0.4, 1],
        }}
      >
        <p className="font-display text-[clamp(1.7rem,6.5vw,3.4rem)] font-semibold uppercase leading-tight tracking-[0.04em] text-danger [text-shadow:0_2px_24px_rgba(0,0,0,0.9)]">
          {lines.shout}
        </p>
        <p className="mt-3 font-display text-lg italic text-ink-2">
          {lines.mumble}
        </p>
      </motion.div>

      <motion.div
        aria-hidden
        className={`absolute inset-x-0 top-0 z-30 h-1/2 border-b-2 border-gold/70 ${SHUTTER}`}
        initial={{ y: "-101%" }}
        animate={{ y: shut ? 0 : "-101%" }}
        transition={{ duration: reduce ? 0.01 : 0.16, ease: "easeIn" }}
      />
      <motion.div
        aria-hidden
        className={`absolute inset-x-0 bottom-0 z-30 h-1/2 border-t-2 border-gold/70 ${SHUTTER}`}
        initial={{ y: "101%" }}
        animate={{ y: shut ? 0 : "101%" }}
        transition={{ duration: reduce ? 0.01 : 0.16, ease: "easeIn" }}
      />
      {shut && (
        <motion.div
          className="absolute inset-0 z-40 flex items-center justify-center"
          initial={{ opacity: 0, scale: 1.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <p className="-rotate-3 border-2 border-danger bg-bg/90 px-5 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-danger">
            Coffre refermé
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
