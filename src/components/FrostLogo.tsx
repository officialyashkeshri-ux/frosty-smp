"use client";

import { motion } from "framer-motion";

interface FrostLogoProps {
  compact?: boolean;
  className?: string;
}

export function FrostLogo({ compact = false, className = "" }: FrostLogoProps) {
  if (compact) {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <svg
          width="30"
          height="30"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_0_12px_rgba(56,189,248,0.65)]"
        >
          <defs>
            <linearGradient id="crestMiniA" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="crestMiniB" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <polygon
            points="32,3 54,18 46,51 32,61 18,51 10,18"
            fill="#071934"
            stroke="url(#crestMiniA)"
            strokeWidth="2.5"
          />
          <polygon points="32,8 48,20 32,34 16,20" fill="url(#crestMiniB)" opacity="0.88" />
          <polygon points="32,34 48,20 42,46 32,54" fill="#0ea5e9" opacity="0.72" />
          <polygon points="32,34 16,20 22,46 32,54" fill="#7dd3fc" opacity="0.82" />
          <rect x="28" y="27" width="8" height="8" transform="rotate(45 32 31)" fill="#f0f9ff" />
        </svg>
        <span className="font-display font-bold tracking-[0.2em] text-sm sm:text-base text-white">
          FROSTY <span className="text-sky-300">SMP</span>
        </span>
      </span>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {/* Ambient radiant halo behind the emblem */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.55) 0%, rgba(14,165,233,0.18) 48%, transparent 72%)",
        }}
      />

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <svg
          width="116"
          height="116"
          viewBox="0 0 120 120"
          fill="none"
          aria-label="Frosty SMP emblem"
          className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_0_28px_rgba(56,189,248,0.7)]"
        >
          <defs>
            <linearGradient id="iceEdge" x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="45%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="iceTop" x1="60" y1="10" x2="60" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="iceLeft" x1="20" y1="36" x2="60" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#075985" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="iceRight" x1="100" y1="36" x2="60" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Outer crystalline frame */}
          <polygon
            points="60,4 104,30 92,90 60,116 28,90 16,30"
            fill="rgba(4, 15, 34, 0.78)"
            stroke="url(#iceEdge)"
            strokeWidth="2.2"
          />
          <polygon
            points="60,12 96,34 86,84 60,107 34,84 24,34"
            fill="none"
            stroke="rgba(186, 230, 253, 0.35)"
            strokeWidth="1"
          />

          {/* Crown spikes (subtle Frost King motif) */}
          <polygon points="36,34 42,20 50,32 60,14 70,32 78,20 84,34" fill="url(#iceTop)" />

          {/* Central faceted diamond/ice shard */}
          <polygon points="60,26 86,48 60,64 34,48" fill="url(#iceTop)" />
          <polygon points="34,48 60,64 60,100 40,80" fill="url(#iceLeft)" />
          <polygon points="86,48 60,64 60,100 80,80" fill="url(#iceRight)" />

          {/* Voxel core pixel glint */}
          <rect x="52" y="54" width="16" height="16" fill="#0c2b52" transform="rotate(45 60 62)" />
          <rect x="55" y="57" width="10" height="10" fill="#e0f2fe" transform="rotate(45 60 62)" />

          {/* Side floating voxel shards */}
          <rect x="8" y="54" width="6" height="6" fill="#bae6fd" transform="rotate(45 11 57)" opacity="0.85" />
          <rect x="106" y="54" width="6" height="6" fill="#7dd3fc" transform="rotate(45 109 57)" opacity="0.85" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
