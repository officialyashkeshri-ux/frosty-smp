"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageSquare, Server } from "lucide-react";
import { SERVER_INFO } from "@/data/world";

export function LaunchSection() {
  return (
    <section
      id="launch"
      className="relative min-h-[82vh] w-full flex items-center justify-center overflow-hidden bg-[#020612] py-28 sm:py-36 scroll-mt-16"
    >
      {/* Epic glowing ice portal background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/finale-citadel.jpg"
          alt="Frosty SMP glowing ice gateway under the aurora"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.62] contrast-[1.08]"
        />
      </div>

      {/* Atmospheric vignette overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, #020612 0%, rgba(2,6,18,0.42) 32%, rgba(2,6,18,0.58) 70%, #020612 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="aurora-layer pointer-events-none absolute inset-x-0 top-1/4 h-72 z-[2] blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.3), transparent 65%)",
        }}
      />

      {/* Centered finale call to action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center flex flex-col items-center"
      >
        <span className="font-mono text-xs uppercase tracking-[0.34em] text-sky-300/95 mb-4">
          Community &amp; Launch · Java &amp; Bedrock
        </span>

        <h2 className="font-display font-bold uppercase tracking-[0.12em] text-4xl sm:text-6xl md:text-7xl text-white text-shadow-hero leading-[1.02]">
          YOUR NEXT ADVENTURE
          <span className="block text-sky-300 mt-1">STARTS HERE.</span>
        </h2>

        <p className="mt-5 text-base sm:text-xl text-sky-100/85 max-w-xl leading-relaxed">
          Be ready. Frosty SMP is coming for both Java &amp; Bedrock players.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href={SERVER_INFO.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 clip-shard-sm px-9 py-4 font-display font-bold text-sm sm:text-base uppercase tracking-[0.2em] text-[#021024] bg-gradient-to-r from-sky-200 via-white to-sky-200 hover:brightness-110 transition-all frost-pulse"
          >
            <MessageSquare className="w-4 h-4" />
            <span>JOIN DISCORD</span>
          </a>

          <div className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 clip-shard-sm px-8 py-4 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-sky-100 bg-[#030e22]/82 border border-sky-300/35 backdrop-blur-md">
            <Server className="w-4 h-4 text-sky-300" />
            <span>JAVA &amp; BEDROCK · IP SOON</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
