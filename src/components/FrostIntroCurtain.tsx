"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FrostLogo } from "./FrostLogo";

/**
 * Brief 1.1s cinematic boot reveal when the site opens,
 * parting upward cleanly to reveal the Frosty SMP citadel.
 */
export function FrostIntroCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="frost-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#020612] overflow-hidden select-none"
        >
          {/* Subtle radial glow behind crest */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-80 h-80 rounded-full blur-[90px] opacity-40"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.7), transparent 70%)",
            }}
          />

          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <FrostLogo />
            <span className="mt-4 font-display font-bold uppercase tracking-[0.28em] text-2xl sm:text-3xl text-white">
              FROSTY <span className="text-sky-300">SMP</span>
            </span>

            {/* Fast crystalline loading bar */}
            <div className="mt-5 w-48 h-[3px] bg-sky-200/15 overflow-hidden clip-shard-sm">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-sky-400 via-white to-cyan-300"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
