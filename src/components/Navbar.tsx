"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SERVER_INFO } from "@/data/world";
import { FrostLogo } from "./FrostLogo";

const NAV_LINKS = [
  { href: "#world", label: "Explore" },
  { href: "#ranks", label: "Ranks" },
  { href: "#store", label: "Store" },
  { href: "#crates", label: "Crates" },
  { href: "#launch", label: "Launch" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#020816]/82 backdrop-blur-xl border-b border-sky-200/12 py-3 shadow-[0_12px_40px_rgba(0,4,16,0.55)]"
          : "bg-gradient-to-b from-[#020612]/80 to-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
        <a
          href="#top"
          aria-label="Frosty SMP home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        >
          <FrostLogo compact />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-display text-xs uppercase tracking-[0.22em] text-sky-100/80 hover:text-white transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-sky-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </a>
          ))}
          <a
            href={SERVER_INFO.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-shard-sm px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#031024] bg-sky-200 hover:bg-white transition-all shadow-[0_0_20px_rgba(125,211,252,0.35)] hover:shadow-[0_0_28px_rgba(186,230,253,0.65)]"
          >
            Join Discord
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 text-sky-100 hover:text-white border border-sky-200/20 bg-[#051226]/70 rounded-md cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="md:hidden mx-4 mt-3 frost-panel clip-shard-sm p-5 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-sm uppercase tracking-[0.2em] text-sky-100 hover:text-white py-1.5 border-b border-sky-200/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SERVER_INFO.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="clip-shard-sm mt-1 py-3 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#031024] bg-sky-200 hover:bg-white"
            >
              Join Discord
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
