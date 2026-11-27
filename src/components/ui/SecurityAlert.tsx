"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { soundtrack } from "@/lib/audio/soundtrack";

/** Red flash + banner, with the siren. role="alert" so screen readers announce it. */
export function SecurityAlert({ show }: { show: boolean }) {
  useEffect(() => {
    if (show) soundtrack.siren({ seconds: 2.6 });
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="alert"
          role="alert"
          className="pointer-events-none absolute inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(200,75,69,0.55)_100%)]"
            animate={{ opacity: [0.2, 1, 0.25, 1, 0.3] }}
            transition={{ duration: 2.2 }}
          />
          <div className="absolute inset-x-0 top-[34%] flex justify-center px-4">
            <div className="border-y-2 border-danger bg-bg/85 px-5 py-3 text-center text-[0.8rem] font-semibold uppercase tracking-[0.4em] text-danger sm:text-sm">
              Alerte GrinchCave activée
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
