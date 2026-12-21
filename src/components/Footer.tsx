"use client";

import { SERVER_INFO } from "@/data/world";
import { FrostLogo } from "./FrostLogo";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#020612] border-t border-sky-200/12 py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a href="#top" aria-label="Back to top">
          <FrostLogo compact />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs uppercase tracking-[0.22em] text-sky-200/65">
          <a href="#world" className="hover:text-white transition-colors">
            World
          </a>
          <a href="#ranks" className="hover:text-white transition-colors">
            Ranks
          </a>
          <a href="#store" className="hover:text-white transition-colors">
            Store
          </a>
          <a href="#crates" className="hover:text-white transition-colors">
            Crates
          </a>
          <a
            href={SERVER_INFO.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 hover:text-white transition-colors"
          >
            Discord
          </a>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-200/45 text-center sm:text-right">
          FROSTY SMP · {SERVER_INFO.editions}
        </p>
      </div>
    </footer>
  );
}
