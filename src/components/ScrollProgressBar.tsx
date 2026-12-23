"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Ultra-lightweight GPU-composited icy scroll progress bar at the top edge.
 * Animates scaleX only for silky 60 FPS with zero layout thrash.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-sky-400 via-cyan-200 to-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.65)]"
    />
  );
}
