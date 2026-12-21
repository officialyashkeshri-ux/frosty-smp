"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Server, Sparkles } from "lucide-react";
import { FrostLogo } from "./FrostLogo";
import { IceCrystalScene } from "./IceCrystalScene";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [ipNotice, setIpNotice] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  const handleIpClick = () => {
    setIpNotice(true);
    window.setTimeout(() => setIpNotice(false), 3200);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#020612] pt-20 pb-12 sm:pt-22 sm:pb-14"
    >
      {/* Parallax snowy Minecraft world background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-world.jpg"
          alt="Frosty SMP frozen mountain citadel under the aurora borealis"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.08] saturate-[1.08]"
        />
      </motion.div>

      {/* Atmospheric midnight-blue depth & readability vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(circle at 50% 38%, rgba(14,165,233,0.16) 0%, rgba(2,6,18,0.52) 52%, rgba(2,6,18,0.92) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[3] bg-gradient-to-t from-[#020612] via-[#020612]/80 to-transparent"
      />

      {/* Animated aurora veil */}
      <div
        aria-hidden="true"
        className="aurora-layer pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[140vw] h-[55vh] z-[3] blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 35% 50%, rgba(56,189,248,0.28), transparent 60%), radial-gradient(ellipse at 68% 40%, rgba(34,211,238,0.22), transparent 55%)",
        }}
      />

      {/* Real-time Three.js 3D rotating ice crystals */}
      <IceCrystalScene />

      {/* Main centered cinematic hero stack */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto max-w-5xl px-6 text-center flex flex-col items-center"
      >
        <FrostLogo className="mb-3 sm:mb-4 scale-90 sm:scale-95" />

        {/* Server Brand */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold uppercase text-white text-shadow-hero tracking-[0.14em] text-5xl sm:text-6xl md:text-[5rem] leading-[0.95]"
        >
          FROSTY <span className="text-sky-300">SMP</span>
        </motion.h1>

        {/* Main tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 font-display font-semibold uppercase tracking-[0.22em] text-sky-100 text-base sm:text-xl md:text-[1.45rem] text-shadow-ice"
        >
          A NEW WORLD IS AWAKENING.
        </motion.p>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 max-w-xl text-sm sm:text-base text-sky-100/80 leading-relaxed"
        >
          An entirely new adventure is coming. Prepare yourself.
        </motion.p>

        {/* Monumental animated countdown-style launch monolith (no invented date) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-7 w-full max-w-lg"
        >
          <div className="relative frost-panel clip-shard px-5 py-4 sm:px-8 sm:py-5 overflow-hidden ice-glint">
            <div className="flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.34em] text-sky-300/90 mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-300" />
              <span>Launch Transmission</span>
              <Sparkles className="w-3.5 h-3.5 text-sky-300" />
            </div>

            <div className="font-display font-bold uppercase tracking-[0.22em] text-3xl sm:text-4xl text-white text-shadow-ice">
              COMING SOON
            </div>

            {/* Decorative un-dated crystal ticks echoing a countdown display */}
            <div
              aria-hidden="true"
              className="mt-3 grid grid-cols-4 gap-2 sm:gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-sky-200/70"
            >
              {["DAYS", "HRS", "MIN", "SEC"].map((unit) => (
                <div
                  key={unit}
                  className="bg-[#020a1a]/70 border border-sky-300/20 py-1 clip-shard-sm flex flex-col items-center"
                >
                  <span className="text-sm font-semibold text-sky-200 tracking-[0.15em]">
                    --
                  </span>
                  <span className="text-[9px] text-sky-300/60">{unit}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* SERVER IP: COMING SOON + Java & Bedrock */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.72 }}
          className="mt-4 flex flex-col items-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleIpClick}
              className="group inline-flex items-center gap-2.5 px-5 py-2 bg-[#030e22]/78 hover:bg-[#071c3d]/90 border border-sky-300/30 hover:border-sky-200/60 transition-all font-mono text-xs sm:text-sm tracking-[0.18em] text-sky-100 clip-shard-sm cursor-pointer"
            >
              <Server className="w-4 h-4 text-sky-300 group-hover:scale-110 transition-transform" />
              <span>
                SERVER IP: <strong className="text-white">COMING SOON</strong>
              </span>
            </button>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#030e22]/78 border border-sky-300/25 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-sky-200 clip-shard-sm">
              Java &amp; Bedrock
            </span>
          </div>
          {ipNotice && (
            <span
              className="mt-1.5 text-[11px] font-mono tracking-[0.12em] text-sky-200/90"
              aria-live="polite"
            >
              The official Frosty SMP IP (Java &amp; Bedrock) will be announced at launch.
            </span>
          )}
        </motion.div>

        {/* Animated Icy CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.85 }}
          className="mt-4"
        >
          <a
            href="#world"
            className="group relative inline-flex items-center gap-3 clip-shard-sm px-8 py-3.5 font-display font-bold text-sm uppercase tracking-[0.22em] text-[#021024] bg-gradient-to-r from-sky-200 via-white to-sky-200 hover:brightness-110 transition-all duration-300 overflow-hidden frost-pulse"
          >
            <span className="relative z-10">DISCOVER THE WORLD</span>
            <ArrowDown className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom atmospheric mountain horizon fade & subtle scroll cue on tall screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-8 z-20 hidden lg:flex flex-col items-center gap-1.5 text-sky-200/55"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-6 bg-gradient-to-b from-sky-300/70 to-transparent"
        />
      </div>
    </section>
  );
}
