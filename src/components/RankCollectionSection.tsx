"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Crown, Eye, Rotate3d, Sparkles, X } from "lucide-react";
import { RANKS, type RankTier } from "@/data/world";
import { VoxelRankCharacter } from "./VoxelRankCharacter";

function CollectibleRankCard({
  rank,
  onInspect,
  index,
}: {
  rank: RankTier;
  onInspect: (rank: RankTier) => void;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 22,
  });
  const glareX = useTransform(mx, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["10%", "90%"]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          borderColor: rank.border,
          boxShadow: `0 22px 55px rgba(0, 4, 16, 0.72), 0 0 36px ${rank.glow}`,
          background: rank.bgTint,
        }}
        onClick={() => onInspect(rank)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onInspect(rank);
          }
        }}
        aria-label={`Inspect ${rank.name} rank`}
        className="group relative h-[430px] sm:h-[460px] clip-shard border overflow-hidden cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      >
        {/* Character visual stage */}
        <div className="relative h-[74%] w-full overflow-hidden">
          {rank.image ? (
            <Image
              src={rank.image}
              alt={`${rank.name} — ${rank.archetype}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          ) : rank.voxelVariant ? (
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${rank.glow} 0%, rgba(2,6,18,0.92) 72%)`,
              }}
            >
              <VoxelRankCharacter variant={rank.voxelVariant} interactive={false} />
            </div>
          ) : null}

          {/* Atmospheric bottom blend into plaque */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background: `linear-gradient(180deg, transparent 0%, rgba(2,6,18,0.88) 88%, rgba(2,6,18,0.98) 100%)`,
            }}
          />

          {/* Top tier numeral */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-white/90 bg-[#020816]/72 backdrop-blur-md px-3 py-1 clip-shard-sm border border-white/15">
            <span style={{ color: rank.primary }}>Tier {rank.number}</span>
          </div>

          {/* 3D badge for live WebGL voxel characters */}
          {rank.voxelVariant && (
            <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 bg-[#020816]/75 backdrop-blur-md px-2.5 py-1 clip-shard-sm border border-white/15">
              <Rotate3d className="w-3.5 h-3.5" style={{ color: rank.primary }} />
              <span>3D</span>
            </div>
          )}

          {/* Holographic dynamic glare */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-300"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.28) 0%, ${rank.glow} 28%, transparent 62%)`
              ),
            }}
          />
        </div>

        {/* Lower collectible nameplate */}
        <div
          className="relative h-[26%] px-5 py-4 flex flex-col justify-between bg-[#020816]/94 border-t"
          style={{ borderColor: rank.border }}
        >
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className="font-display font-bold uppercase text-2xl sm:text-[1.65rem] tracking-[0.14em]"
                style={{ color: "#ffffff", textShadow: `0 0 22px ${rank.glow}` }}
              >
                {rank.name}
              </h3>
              <Eye
                className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity shrink-0"
                style={{ color: rank.primary }}
              />
            </div>
            <p className="font-sans text-xs sm:text-sm tracking-[0.04em]" style={{ color: rank.badgeText }}>
              {rank.archetype}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-200/60">
              {rank.paletteLabel}
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.22em] font-semibold"
              style={{ color: rank.primary }}
            >
              Revealing Soon
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function RankCollectionSection() {
  const [selectedRank, setSelectedRank] = useState<RankTier | null>(null);

  const frostKing = RANKS.find((r) => r.featured)!;
  const standardRanks = RANKS.filter((r) => !r.featured);

  return (
    <section
      id="ranks"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#020612] scroll-mt-16"
    >
      {/* Atmospheric divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(126,34,206,0.18) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-sky-300/90 mb-3">
            <Crown className="w-4 h-4" />
            <span>Exclusive Collectibles</span>
          </div>
          <h2 className="font-display font-bold uppercase tracking-[0.12em] text-3xl sm:text-5xl md:text-6xl text-white text-shadow-ice">
            THE RANK <span className="text-sky-300">COLLECTION</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-sky-200/80">
            THE RANK COLLECTION — REVEALING SOON
          </p>
        </motion.div>

        {/* Featured Sovereign Showcase: FROST KING (real-time interactive 3D voxel monarch) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-12 clip-shard border border-sky-300/50 overflow-hidden shadow-[0_32px_90px_rgba(0,4,18,0.85),0_0_65px_rgba(56,189,248,0.25)]"
          style={{
            background:
              "radial-gradient(circle at 68% 45%, rgba(56,189,248,0.26) 0%, rgba(5,18,44,0.92) 48%, rgba(2,6,18,0.98) 100%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[460px] lg:min-h-[520px]">
            {/* Left royal lore typography */}
            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-sky-200/90 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                <span>Tier VII · Apex Sovereign</span>
              </div>

              <h3 className="font-display font-bold uppercase text-4xl sm:text-6xl tracking-[0.14em] text-white text-shadow-hero leading-[0.98]">
                FROST <span className="text-sky-300">KING</span>
              </h3>

              <p className="mt-4 font-display text-lg text-sky-100/90 tracking-[0.06em]">
                {frostKing.archetype}
              </p>

              <p className="mt-3 text-sm sm:text-base text-sky-100/72 leading-relaxed max-w-md">
                The pinnacle of the Frosty SMP collection — crowned in living
                ice, diamond energy, and eternal midnight frost. Full details
                will be unveiled soon.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRank(frostKing)}
                  className="clip-shard-sm px-6 py-3 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#021024] bg-sky-200 hover:bg-white transition-all shadow-[0_0_24px_rgba(125,211,252,0.45)] cursor-pointer"
                >
                  Inspect Sovereign
                </button>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300/85">
                  <Rotate3d className="w-4 h-4" />
                  Drag 3D Model
                </span>
              </div>
            </div>

            {/* Right interactive 3D voxel Frost King */}
            <div className="lg:col-span-7 relative h-[380px] sm:h-[440px] lg:h-[520px] w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 52%, rgba(125,211,252,0.22) 0%, transparent 58%)",
                }}
              />
              <VoxelRankCharacter variant="frost-king" interactive />
            </div>
          </div>
        </motion.div>

        {/* Remaining 6 ranks — 3D tilt collectible showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {standardRanks.map((rank, idx) => (
            <CollectibleRankCard
              key={rank.id}
              rank={rank}
              index={idx}
              onInspect={setSelectedRank}
            />
          ))}
        </div>

        {/* Honest collection note */}
        <p className="mt-10 text-center font-mono text-xs uppercase tracking-[0.24em] text-sky-200/55">
          Full rank reveals and details are coming soon.
        </p>
      </div>

      {/* Relic Inspection Modal */}
      <AnimatePresence>
        {selectedRank && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRank(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#01040c]/86 backdrop-blur-lg p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedRank.name} rank preview`}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl clip-shard border overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
              style={{
                borderColor: selectedRank.border,
                background:
                  "linear-gradient(155deg, rgba(8,22,46,0.96) 0%, rgba(2,6,18,0.98) 100%)",
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedRank(null)}
                aria-label="Close rank preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#020816]/80 border border-white/20 text-white hover:bg-sky-200 hover:text-[#021024] transition-colors clip-shard-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div
                  className="relative h-[340px] md:h-[440px] w-full overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${selectedRank.glow} 0%, rgba(2,6,18,0.95) 75%)`,
                  }}
                >
                  {selectedRank.image ? (
                    <Image
                      src={selectedRank.image}
                      alt={selectedRank.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  ) : selectedRank.voxelVariant ? (
                    <VoxelRankCharacter variant={selectedRank.voxelVariant} interactive />
                  ) : null}
                </div>

                <div className="p-7 sm:p-9 flex flex-col justify-center">
                  <span
                    className="font-mono text-xs uppercase tracking-[0.28em] mb-2"
                    style={{ color: selectedRank.primary }}
                  >
                    Tier {selectedRank.number} · {selectedRank.paletteLabel}
                  </span>
                  <h3
                    className="font-display font-bold uppercase text-4xl tracking-[0.14em] text-white"
                    style={{ textShadow: `0 0 24px ${selectedRank.glow}` }}
                  >
                    {selectedRank.name}
                  </h3>
                  <p className="mt-2 font-display text-lg text-sky-100/85">
                    {selectedRank.archetype}
                  </p>
                  <div className="my-6 h-px w-full bg-white/10" />
                  <p className="text-sm text-sky-100/75 leading-relaxed">
                    Part of the official Frosty SMP Rank Collection. Full
                    visual presentation and rank details are being sealed until
                    launch.
                  </p>
                  <div
                    className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] py-2.5 px-4 border clip-shard-sm w-fit"
                    style={{
                      borderColor: selectedRank.border,
                      color: selectedRank.badgeText,
                      background: "rgba(2,8,22,0.7)",
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" style={{ color: selectedRank.primary }} />
                    <span>REVEALING SOON</span>
                  </div>
                  {selectedRank.voxelVariant && (
                    <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-200/60">
                      <Rotate3d className="w-3.5 h-3.5" />
                      Drag the 3D character to rotate
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
