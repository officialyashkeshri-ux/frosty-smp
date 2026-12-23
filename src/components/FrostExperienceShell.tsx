"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Snowflake, Wind } from "lucide-react";
import { FrostIntroCurtain } from "./FrostIntroCurtain";
import { FrostCursorFX } from "./FrostCursorFX";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { SnowfallCanvas } from "./SnowfallCanvas";

/**
 * Ambient interactive effects wrapper:
 * - Fast cinematic intro curtain
 * - Icy scroll progress beam
 * - Desktop cursor spotlight & pixel click sparks
 * - Interactive Calm Snow / Blizzard Storm switcher
 */
export function FrostExperienceShell() {
  const [blizzardMode, setBlizzardMode] = useState(false);

  return (
    <>
      <FrostIntroCurtain />
      <ScrollProgressBar />
      <SnowfallCanvas blizzardMode={blizzardMode} />
      <FrostCursorFX />

      {/* Minimal floating weather HUD toggle */}
      <motion.button
        type="button"
        onClick={() => setBlizzardMode((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        aria-pressed={blizzardMode}
        aria-label={blizzardMode ? "Switch to calm snowfall" : "Activate blizzard mode"}
        className={`fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 clip-shard-sm border font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
          blizzardMode
            ? "bg-sky-400/25 border-sky-200 text-white shadow-[0_0_22px_rgba(56,189,248,0.55)]"
            : "bg-[#030d20]/82 border-sky-300/30 text-sky-200/85 hover:text-white hover:border-sky-200/60"
        }`}
      >
        {blizzardMode ? (
          <Wind className="w-3.5 h-3.5 text-sky-200 animate-pulse" />
        ) : (
          <Snowflake className="w-3.5 h-3.5 text-sky-300" />
        )}
        <span className="hidden sm:inline">
          {blizzardMode ? "Blizzard On" : "Storm Mode"}
        </span>
      </motion.button>
    </>
  );
}
