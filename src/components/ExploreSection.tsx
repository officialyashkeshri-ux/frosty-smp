"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { REALMS } from "@/data/world";

export function ExploreSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = REALMS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REALMS.length) % REALMS.length);
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REALMS.length);
  };

  return (
    <section
      id="world"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#020612] scroll-mt-16"
    >
      {/* Ambient top glow divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-sky-300/90 mb-3">
              <Compass className="w-4 h-4" />
              <span>Explore The Server</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[0.1em] text-3xl sm:text-5xl md:text-6xl text-white text-shadow-ice">
              FIVE FROZEN <span className="text-sky-300">REALMS</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-sky-100/75 leading-relaxed">
            Every corner of Frosty SMP is sculpted as a living winter world —
            from glowing glacial markets to colossal aurora events.
          </p>
        </motion.div>

        {/* Full-bleed cinematic spotlight stage */}
        <div className="relative clip-shard overflow-hidden border border-sky-200/20 shadow-[0_32px_90px_rgba(0,4,16,0.85)] bg-[#040c1f]">
          <div className="relative min-h-[470px] sm:min-h-[560px] lg:min-h-[620px] flex items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1.01 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={`Frosty SMP ${active.title} realm artwork`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
                {/* Cinematic readability gradients */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(2,6,18,0.18) 0%, rgba(2,6,18,0.42) 48%, rgba(2,6,18,0.92) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(2,6,18,0.82) 0%, rgba(2,6,18,0.28) 52%, rgba(2,6,18,0.18) 100%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Top index & navigation arrows */}
            <div className="absolute top-6 inset-x-6 sm:top-8 sm:inset-x-10 z-20 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/90 bg-[#020a1a]/65 backdrop-blur-md px-3.5 py-1.5 border border-sky-200/20 clip-shard-sm">
                Realm {active.index} / 05
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous realm"
                  className="w-10 h-10 flex items-center justify-center bg-[#020a1a]/70 hover:bg-sky-300 text-sky-100 hover:text-[#021024] border border-sky-200/25 transition-all clip-shard-sm cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next realm"
                  className="w-10 h-10 flex items-center justify-center bg-[#020a1a]/70 hover:bg-sky-300 text-sky-100 hover:text-[#021024] border border-sky-200/25 transition-all clip-shard-sm cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Foreground storytelling copy */}
            <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-2xl"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.26em] text-sky-300 mb-2">
                    {active.atmosphere}
                  </p>
                  <h3 className="font-display font-bold uppercase text-4xl sm:text-6xl tracking-[0.1em] text-white text-shadow-ice">
                    {active.title}
                  </h3>
                  <p className="mt-2 font-display text-lg sm:text-xl text-sky-100/95 tracking-[0.04em]">
                    {active.tagline}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-sky-100/75 max-w-xl leading-relaxed">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Status indicator */}
              <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.25em] text-sky-200/85 border-l-2 border-sky-300 pl-4 py-1">
                <span className="block text-white font-semibold">Upcoming Experience</span>
                <span className="text-sky-300/80">Launching with Frosty SMP</span>
              </div>
            </div>
          </div>

          {/* Interactive realm selector strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-sky-200/15 bg-[#030b1c]/95">
            {REALMS.map((realm, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-4 py-4 sm:py-5 text-left transition-all cursor-pointer group ${
                    isActive
                      ? "bg-sky-400/12 text-white"
                      : "text-sky-200/60 hover:text-sky-100 hover:bg-white/[0.03]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeRealmBar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute top-0 inset-x-0 h-[2px] bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.85)]"
                    />
                  )}
                  <span className="block font-mono text-[10px] tracking-[0.24em] text-sky-300/80 mb-1">
                    {realm.index}
                  </span>
                  <span className="block font-display font-semibold uppercase tracking-[0.14em] text-sm sm:text-base">
                    {realm.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panoramic hover gallery so all 5 bespoke artworks are visible at a glance */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {REALMS.map((realm, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={realm.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`relative h-28 sm:h-32 overflow-hidden clip-shard-sm text-left cursor-pointer border transition-all group ${
                  isActive
                    ? "border-sky-300/80 shadow-[0_0_24px_rgba(56,189,248,0.38)]"
                    : "border-sky-200/15 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={realm.image}
                  alt={realm.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 240px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#020612]/90 via-[#020612]/25 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 font-display text-xs uppercase tracking-[0.18em] text-white">
                  {realm.title}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
