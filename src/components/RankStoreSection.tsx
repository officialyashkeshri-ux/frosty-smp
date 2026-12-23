"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Crown,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { STORE_RANKS, type StoreRank } from "@/data/world";

type Currency = "INR" | "USD";
type Edition = "Java Edition" | "Bedrock Edition";

const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,16}$/;

function formatPrice(rank: StoreRank, currency: Currency) {
  if (currency === "INR") {
    return `₹${rank.priceInr.toLocaleString("en-IN")}`;
  }
  return `$${rank.priceUsd.toFixed(2)}`;
}

/** Deterministic blocky Steve-style avatar badge derived from the entered username */
function UsernameBadgeAvatar({ username }: { username: string }) {
  const seed = username.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const hues = [195, 205, 215, 188, 225];
  const hue = hues[seed % hues.length];
  const initial = username.trim().slice(0, 1).toUpperCase() || "?";

  return (
    <div
      className="w-10 h-10 shrink-0 clip-shard-sm flex items-center justify-center font-display font-bold text-base text-white border border-sky-200/40 shadow-[0_0_16px_rgba(56,189,248,0.3)]"
      style={{
        background: `linear-gradient(145deg, hsl(${hue} 78% 42%), hsl(${hue + 14} 75% 18%))`,
      }}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

export function RankStoreSection() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [username, setUsername] = useState("");
  const [edition, setEdition] = useState<Edition>("Java Edition");
  const [usernameError, setUsernameError] = useState("");
  const [selectedRank, setSelectedRank] = useState<StoreRank | null>(null);
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderId: string;
    rank: StoreRank;
    username: string;
    edition: Edition;
    price: string;
  } | null>(null);

  const trimmedUsername = username.trim();
  const isUsernameValid = USERNAME_REGEX.test(trimmedUsername);

  const handleOpenPurchase = (rank: StoreRank) => {
    setUsernameError("");
    setOrderConfirmed(null);
    setSelectedRank(rank);
  };

  const handleConfirmPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRank) return;

    if (!USERNAME_REGEX.test(trimmedUsername)) {
      setUsernameError("Enter a valid Minecraft username (3–16 characters: letters, numbers, or _).");
      return;
    }

    setUsernameError("");
    const code = Math.floor(100000 + Math.random() * 900000);
    setOrderConfirmed({
      orderId: `FSMP-${code}`,
      rank: selectedRank,
      username: trimmedUsername,
      edition,
      price: formatPrice(selectedRank, currency),
    });
  };

  const closeModal = () => {
    setSelectedRank(null);
    setOrderConfirmed(null);
    setUsernameError("");
  };

  return (
    <section
      id="store"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#020612] scroll-mt-16"
    >
      {/* Top frost divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent"
      />
      {/* Ambient store glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 w-[960px] h-[520px] rounded-full blur-[140px] opacity-22"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(14,165,233,0.16) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-sky-300/90 mb-3">
            <ShoppingBag className="w-4 h-4" />
            <span>Official Rank Store</span>
          </div>
          <h2 className="font-display font-bold uppercase tracking-[0.12em] text-3xl sm:text-5xl md:text-6xl text-white text-shadow-ice">
            RANK <span className="text-sky-300">PURCHASE</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-sky-100/75 leading-relaxed">
            Enter your Minecraft username below, select your tier, and reserve
            your rank for Frosty SMP.
          </p>
        </motion.div>

        {/* Interactive Player Username & Currency Control Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="frost-panel clip-shard p-5 sm:p-6 mb-10 sm:mb-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5"
        >
          {/* Username input group */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 flex-1">
            <UsernameBadgeAvatar username={trimmedUsername} />

            <div className="flex-1 min-w-0">
              <label
                htmlFor="mc-username-bar"
                className="block font-mono text-[10px] uppercase tracking-[0.26em] text-sky-300/90 mb-1"
              >
                Minecraft Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-300/70" />
                <input
                  id="mc-username-bar"
                  type="text"
                  maxLength={16}
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (usernameError) setUsernameError("");
                  }}
                  placeholder="Enter your Minecraft username..."
                  className="w-full bg-[#020a1a]/90 border border-sky-300/30 focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400/25 clip-shard-sm pl-9 pr-4 py-2.5 text-sm font-mono text-white placeholder:text-sky-200/40"
                />
              </div>
            </div>

            {/* Edition switcher */}
            <div className="flex items-center gap-1.5 bg-[#020a1a]/80 p-1 border border-sky-200/20 clip-shard-sm shrink-0">
              {(["Java Edition", "Bedrock Edition"] as Edition[]).map((ed) => (
                <button
                  key={ed}
                  type="button"
                  onClick={() => setEdition(ed)}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all clip-shard-sm cursor-pointer ${
                    edition === ed
                      ? "bg-sky-300 text-[#021024] font-semibold"
                      : "text-sky-200/70 hover:text-white"
                  }`}
                >
                  {ed === "Java Edition" ? "Java" : "Bedrock"}
                </button>
              ))}
            </div>
          </div>

          {/* Currency switcher */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 lg:border-l lg:border-sky-200/15 lg:pl-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-200/70">
              Currency
            </span>
            <div className="flex items-center gap-1 bg-[#020a1a]/80 p-1 border border-sky-200/20 clip-shard-sm">
              {(["INR", "USD"] as Currency[]).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-all clip-shard-sm cursor-pointer ${
                    currency === cur
                      ? "bg-sky-200 text-[#021024]"
                      : "text-sky-200/70 hover:text-white"
                  }`}
                >
                  {cur === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Live status confirmation when username is valid */}
        {trimmedUsername && (
          <div className="mb-8 flex items-center justify-center">
            <span
              className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] px-4 py-1.5 clip-shard-sm border ${
                isUsernameValid
                  ? "text-emerald-200 border-emerald-400/35 bg-emerald-950/40"
                  : "text-amber-200 border-amber-400/35 bg-amber-950/40"
              }`}
            >
              {isUsernameValid ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    Ready to assign rank to <strong>{trimmedUsername}</strong> ({edition})
                  </span>
                </>
              ) : (
                <span>Username must be 3–16 characters (letters, numbers, or _).</span>
              )}
            </span>
          </div>
        )}

        {/* 4 Store Rank Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {STORE_RANKS.map((rank, idx) => (
            <motion.div
              key={rank.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col clip-shard border overflow-hidden transition-shadow duration-300 ${
                rank.ultimate ? "ice-glint" : ""
              }`}
              style={{
                borderColor: rank.border,
                background: rank.bgTint,
                boxShadow: rank.ultimate
                  ? `0 26px 70px rgba(0,4,18,0.85), 0 0 44px ${rank.glow}`
                  : `0 20px 50px rgba(0,4,18,0.75), 0 0 28px ${rank.glow}`,
              }}
            >
              {/* Top ribbon for Elite / Ultimate */}
              {(rank.popular || rank.ultimate) && (
                <div
                  className="py-1.5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#021024]"
                  style={{
                    background: rank.ultimate
                      ? "linear-gradient(90deg, #bae6fd, #ffffff, #7dd3fc)"
                      : "linear-gradient(90deg, #22d3ee, #a5f3fc, #22d3ee)",
                  }}
                >
                  {rank.ultimate ? "Ultimate Sovereign Tier" : "Most Popular"}
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.26em]"
                      style={{ color: rank.primary }}
                    >
                      {rank.tier}
                    </span>
                    <h3 className="mt-1 font-display font-bold uppercase text-2xl sm:text-[1.6rem] tracking-[0.1em] text-white flex items-center gap-2">
                      <span>{rank.emoji}</span>
                      <span>{rank.name}</span>
                    </h3>
                  </div>
                  {rank.ultimate && (
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Crown className="w-6 h-6 text-sky-200 shrink-0 drop-shadow-[0_0_12px_rgba(125,211,252,0.8)]" />
                    </motion.div>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-sky-100/72 leading-relaxed min-h-[2.6rem]">
                  {rank.tagline}
                </p>

                {/* Price display */}
                <div className="my-5 py-4 border-y border-white/10 flex items-baseline gap-2">
                  <span
                    className="font-display font-bold text-4xl tracking-[0.04em] text-white"
                    style={{ textShadow: `0 0 22px ${rank.glow}` }}
                  >
                    {formatPrice(rank, currency)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-200/60">
                    One-time
                  </span>
                </div>

                {/* Perks list */}
                <ul className="space-y-2.5 mb-7 flex-1">
                  {rank.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-sky-100/86"
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: rank.primary }}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                {/* Purchase Button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleOpenPurchase(rank)}
                  className="w-full clip-shard-sm py-3.5 px-4 font-display font-bold text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-shadow cursor-pointer flex items-center justify-center gap-2 hover:brightness-110"
                  style={{
                    background: rank.ultimate
                      ? "linear-gradient(90deg, #e0f2fe, #ffffff, #7dd3fc)"
                      : rank.popular
                      ? "linear-gradient(90deg, #67e8f9, #e0f2fe)"
                      : rank.primary,
                    color: "#021024",
                    boxShadow: `0 0 22px ${rank.glow}`,
                  }}
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>{rank.ultimate ? "Buy Ultimate Rank" : `Purchase ${rank.name}`}</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Store note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-sky-200/55 text-center">
          <ShieldCheck className="w-4 h-4 text-sky-300/80" />
          <span>
            Sample launch pricing shown — live checkout gateway will activate on launch.
          </span>
        </div>
      </div>

      {/* Purchase & Username Checkout Modal */}
      <AnimatePresence>
        {selectedRank && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#01040c]/88 backdrop-blur-lg p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Purchase ${selectedRank.name} rank`}
              initial={{ opacity: 0, scale: 0.93, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg clip-shard border overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
              style={{
                borderColor: selectedRank.border,
                background:
                  "linear-gradient(160deg, rgba(8,22,46,0.97) 0%, rgba(2,6,18,0.99) 100%)",
              }}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close purchase modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center bg-[#020816]/80 border border-white/20 text-white hover:bg-sky-200 hover:text-[#021024] transition-colors clip-shard-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {orderConfirmed ? (
                <div className="p-7 sm:p-9 text-center">
                  <div className="mx-auto mb-4 w-14 h-14 clip-shard-sm bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-emerald-300">
                    Order Reservation Preview
                  </span>
                  <h3 className="mt-2 font-display font-bold uppercase text-2xl sm:text-3xl tracking-[0.12em] text-white">
                    {orderConfirmed.rank.emoji} {orderConfirmed.rank.name}
                  </h3>

                  <div className="my-6 text-left bg-[#020a1a]/85 border border-sky-200/18 clip-shard-sm p-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Order Ref</span>
                      <span className="text-white font-semibold">{orderConfirmed.orderId}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Username</span>
                      <span className="text-sky-200 font-semibold">{orderConfirmed.username}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Edition</span>
                      <span className="text-white">{orderConfirmed.edition}</span>
                    </div>
                    <div className="flex justify-between gap-2 pt-2 border-t border-white/10">
                      <span className="text-sky-200/65">Total</span>
                      <span className="text-sky-300 font-bold text-sm">{orderConfirmed.price}</span>
                    </div>
                  </div>

                  <p className="text-xs text-sky-100/72 leading-relaxed">
                    No charge was made. Connect a payment provider (such as
                    Tebex, Razorpay, or Stripe) to process live rank purchases.
                  </p>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-6 clip-shard-sm px-8 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#021024] bg-sky-200 hover:bg-white transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirmPurchase} className="p-7 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-sky-300 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{selectedRank.tier} Rank Checkout</span>
                  </div>

                  <h3 className="font-display font-bold uppercase text-3xl tracking-[0.1em] text-white flex items-center gap-2.5">
                    <span>{selectedRank.emoji}</span>
                    <span>{selectedRank.name}</span>
                  </h3>

                  {/* Price summary pill */}
                  <div className="mt-4 flex items-center justify-between bg-[#020a1a]/80 border border-sky-200/18 clip-shard-sm px-4 py-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-200/75">
                      Rank Total ({currency})
                    </span>
                    <span className="font-display font-bold text-2xl text-white">
                      {formatPrice(selectedRank, currency)}
                    </span>
                  </div>

                  {/* Username field inside checkout */}
                  <div className="mt-5">
                    <label
                      htmlFor="mc-username-modal"
                      className="block font-mono text-[11px] uppercase tracking-[0.22em] text-sky-200/85 mb-2"
                    >
                      Minecraft Username <span className="text-sky-300">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-300/75" />
                      <input
                        id="mc-username-modal"
                        type="text"
                        required
                        maxLength={16}
                        value={username}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          if (usernameError) setUsernameError("");
                        }}
                        placeholder="e.g. FrostExplorer"
                        className="w-full bg-[#020a1a]/95 border border-sky-300/35 focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400/25 clip-shard-sm pl-10 pr-4 py-3 text-sm font-mono text-white placeholder:text-sky-200/35"
                      />
                    </div>
                    {usernameError && (
                      <p className="mt-2 text-xs text-rose-300 font-sans" role="alert">
                        {usernameError}
                      </p>
                    )}
                  </div>

                  {/* Edition selector inside checkout */}
                  <div className="mt-4">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-sky-200/85 mb-2">
                      Edition
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(["Java Edition", "Bedrock Edition"] as Edition[]).map((ed) => (
                        <button
                          key={ed}
                          type="button"
                          onClick={() => setEdition(ed)}
                          className={`py-2.5 font-mono text-xs uppercase tracking-[0.14em] border clip-shard-sm transition-all cursor-pointer ${
                            edition === ed
                              ? "bg-sky-300/20 border-sky-300 text-white font-semibold"
                              : "bg-[#020a1a]/70 border-sky-200/18 text-sky-200/65 hover:text-white"
                          }`}
                        >
                          {ed}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full clip-shard-sm py-3.5 font-display font-bold text-sm uppercase tracking-[0.2em] text-[#021024] bg-gradient-to-r from-sky-200 via-white to-sky-200 hover:brightness-110 transition-all shadow-[0_0_26px_rgba(125,211,252,0.4)] cursor-pointer"
                  >
                    Reserve {selectedRank.name} · {formatPrice(selectedRank, currency)}
                  </button>

                  <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-sky-200/50">
                    Demo checkout — no real payment is charged yet
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
