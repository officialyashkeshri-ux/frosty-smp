"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  CheckCircle2,
  Flame,
  History,
  KeyRound,
  RotateCw,
  ShoppingBag,
  Snowflake,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { CRATES, RARITY_STYLES, type CrateBox, type CrateReward } from "@/data/world";

type SeriesFilter = "all" | "ice" | "fire";
type Currency = "INR" | "USD";
type Edition = "Java Edition" | "Bedrock Edition";

type PullRecord = {
  id: string;
  crateName: string;
  crateEmoji: string;
  reward: CrateReward;
};

const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,16}$/;
const QTY_OPTIONS = [1, 3, 5, 10] as const;

function formatCratePrice(crate: CrateBox, currency: Currency, qty = 1) {
  if (currency === "INR") {
    return `₹${(crate.priceInr * qty).toLocaleString("en-IN")}`;
  }
  return `$${(crate.priceUsd * qty).toFixed(2)}`;
}

function weightedPick(rewards: CrateReward[]): CrateReward {
  const total = rewards.reduce((sum, r) => sum + r.chance, 0);
  let roll = Math.random() * total;
  for (const r of rewards) {
    roll -= r.chance;
    if (roll <= 0) return r;
  }
  return rewards[0];
}

const CARD_WIDTH = 148;
const CARD_GAP = 12;
const STRIDE = CARD_WIDTH + CARD_GAP;
const REEL_LENGTH = 38;
const WIN_INDEX = 29;

export function CratesSection() {
  const [filter, setFilter] = useState<SeriesFilter>("all");
  const [currency, setCurrency] = useState<Currency>("INR");

  // Crate Opener state
  const [activeCrate, setActiveCrate] = useState<CrateBox | null>(null);
  const [phase, setPhase] = useState<"preview" | "spinning" | "revealed">("preview");
  const [reel, setReel] = useState<CrateReward[]>([]);
  const [targetX, setTargetX] = useState(0);
  const [wonReward, setWonReward] = useState<CrateReward | null>(null);
  const [recentPulls, setRecentPulls] = useState<PullRecord[]>([]);
  const timeoutRef = useRef<number | null>(null);

  // Crate Key Purchase state
  const [buyCrate, setBuyCrate] = useState<CrateBox | null>(null);
  const [buyQty, setBuyQty] = useState<number>(1);
  const [buyUsername, setBuyUsername] = useState("");
  const [buyEdition, setBuyEdition] = useState<Edition>("Java Edition");
  const [buyError, setBuyError] = useState("");
  const [buyReceipt, setBuyReceipt] = useState<{
    orderId: string;
    crate: CrateBox;
    qty: number;
    username: string;
    edition: Edition;
    total: string;
  } | null>(null);

  const visibleCrates = useMemo(() => {
    if (filter === "all") return CRATES;
    return CRATES.filter((c) => c.series === filter);
  }, [filter]);

  const openCrateModal = (crate: CrateBox) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setActiveCrate(crate);
    setPhase("preview");
    setWonReward(null);
    setReel([]);
    setTargetX(0);
  };

  const closeCrateModal = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setActiveCrate(null);
    setPhase("preview");
    setWonReward(null);
  };

  const startSpin = (crate: CrateBox) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

    const winner = weightedPick(crate.rewards);
    const strip: CrateReward[] = Array.from({ length: REEL_LENGTH }, (_, i) => {
      if (i === WIN_INDEX) return winner;
      return crate.rewards[Math.floor(Math.random() * crate.rewards.length)];
    });

    const jitter = (Math.random() - 0.5) * 44;
    const finalOffset = -(WIN_INDEX * STRIDE + CARD_WIDTH / 2 + jitter);

    setReel(strip);
    setWonReward(winner);
    setTargetX(0);
    setPhase("spinning");

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setTargetX(finalOffset);
      });
    });

    timeoutRef.current = window.setTimeout(() => {
      setPhase("revealed");
      setRecentPulls((prev) => [
        {
          id: `${crate.id}-${Date.now()}`,
          crateName: crate.name,
          crateEmoji: crate.emoji,
          reward: winner,
        },
        ...prev.slice(0, 5),
      ]);
    }, 3950);
  };

  const openBuyModal = (crate: CrateBox) => {
    setBuyCrate(crate);
    setBuyQty(1);
    setBuyError("");
    setBuyReceipt(null);
  };

  const closeBuyModal = () => {
    setBuyCrate(null);
    setBuyError("");
    setBuyReceipt(null);
  };

  const handleBuySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyCrate) return;
    const cleaned = buyUsername.trim();
    if (!USERNAME_REGEX.test(cleaned)) {
      setBuyError("Enter a valid Minecraft username (3–16 letters, numbers, or _).");
      return;
    }
    setBuyError("");
    const code = Math.floor(100000 + Math.random() * 900000);
    setBuyReceipt({
      orderId: `FSMP-KEY-${code}`,
      crate: buyCrate,
      qty: buyQty,
      username: cleaned,
      edition: buyEdition,
      total: formatCratePrice(buyCrate, currency, buyQty),
    });
  };

  return (
    <section
      id="crates"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#020612] scroll-mt-16"
    >
      {/* Top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-sky-300/35 via-white/25 to-orange-400/35"
      />

      {/* Dual elemental glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-24 w-[520px] h-[520px] rounded-full blur-[140px] opacity-20"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.6), transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-24 w-[520px] h-[520px] rounded-full blur-[140px] opacity-18"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.55), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-sky-300/90 mb-3">
            <Box className="w-4 h-4" />
            <span>Elemental Vaults &amp; Keys</span>
          </div>
          <h2 className="font-display font-bold uppercase tracking-[0.12em] text-3xl sm:text-5xl md:text-6xl text-white text-shadow-ice">
            ICE &amp; FIRE <span className="text-sky-300">CRATES</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-sky-100/75 leading-relaxed">
            Buy crate keys or test your luck in the live roulette opener to see
            what treasures drop inside.
          </p>
        </motion.div>

        {/* Controls row: Filter tabs + Currency toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[
              { id: "all" as SeriesFilter, label: "All Crates (8)", icon: Sparkles },
              { id: "ice" as SeriesFilter, label: "Ice Series (4)", icon: Snowflake },
              { id: "fire" as SeriesFilter, label: "Fire Series (4)", icon: Flame },
            ].map(({ id, label, icon: Icon }) => {
              const active = filter === id;
              const isFire = id === "fire";
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 clip-shard-sm font-mono text-xs uppercase tracking-[0.18em] border transition-all cursor-pointer ${
                    active
                      ? isFire
                        ? "bg-orange-500/22 border-orange-400 text-orange-100 shadow-[0_0_22px_rgba(249,115,22,0.35)]"
                        : "bg-sky-400/20 border-sky-300 text-white shadow-[0_0_22px_rgba(56,189,248,0.35)]"
                      : "bg-[#040d1e]/75 border-sky-200/18 text-sky-200/65 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* INR / USD Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-200/65">
              Price
            </span>
            <div className="flex items-center gap-1 bg-[#020a1a]/85 p-1 border border-sky-200/20 clip-shard-sm">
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
        </div>

        {/* Crates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCrates.map((crate) => (
              <motion.div
                layout
                key={crate.id}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.32 }}
                className="group relative flex flex-col clip-shard border overflow-hidden"
                style={{
                  borderColor: crate.border,
                  background: crate.bgTint,
                  boxShadow: `0 18px 46px rgba(0, 4, 16, 0.78), 0 0 26px ${crate.glow}`,
                }}
              >
                {/* Top elemental shimmer bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${crate.primary}, ${crate.secondary}, transparent)`,
                  }}
                />

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: crate.primary }}
                    >
                      {crate.tierLabel}
                    </span>
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border clip-shard-sm"
                      style={{
                        borderColor: crate.border,
                        color: crate.secondary,
                        background: "rgba(2,8,22,0.55)",
                      }}
                    >
                      {crate.series === "ice" ? "ICE" : "FIRE"}
                    </span>
                  </div>

                  {/* Glowing crate icon pedestal */}
                  <motion.div
                    whileHover={{ scale: 1.09, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className="relative mx-auto my-2 w-22 h-22 clip-shard flex items-center justify-center border"
                    style={{
                      borderColor: crate.border,
                      background: `radial-gradient(circle, ${crate.glow} 0%, rgba(2,6,18,0.85) 72%)`,
                    }}
                  >
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                      className="text-5xl drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]"
                    >
                      {crate.emoji}
                    </motion.span>
                  </motion.div>

                  <h3 className="mt-3 text-center font-display font-bold uppercase text-xl tracking-[0.1em] text-white">
                    {crate.name}
                  </h3>

                  {/* Key Price Display */}
                  <div className="mt-2.5 flex items-baseline justify-center gap-1.5">
                    <span
                      className="font-display font-bold text-2xl text-white"
                      style={{ textShadow: `0 0 18px ${crate.glow}` }}
                    >
                      {formatCratePrice(crate, currency)}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-200/60">
                      / Key
                    </span>
                  </div>

                  <p className="mt-2 text-center text-xs text-sky-100/72 leading-relaxed flex-1">
                    {crate.description}
                  </p>

                  {/* Top reward teaser */}
                  <div className="mt-3.5 pt-3 border-t border-white/10 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200/55">
                      Top Drop ·{" "}
                      <strong style={{ color: crate.secondary }}>
                        {crate.rewards[crate.rewards.length - 1].name}
                      </strong>
                    </span>
                  </div>

                  {/* Dual Actions: Buy Key + Open Preview */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openBuyModal(crate)}
                      className="clip-shard-sm py-2.5 px-2 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-[#021024] hover:brightness-110 transition-shadow cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                      style={{
                        background: `linear-gradient(90deg, ${crate.primary}, ${crate.secondary})`,
                        boxShadow: `0 0 18px ${crate.glow}`,
                      }}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                      <span>Buy Key</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openCrateModal(crate)}
                      className="clip-shard-sm py-2.5 px-2 font-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-white bg-[#030b1d]/85 hover:bg-white/10 border transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                      style={{ borderColor: crate.border }}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: crate.primary }} />
                      <span>Open</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Sample pricing disclaimer */}
        <p className="mt-7 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-sky-200/50">
          Sample crate key pricing shown — live payment checkout activates at launch.
        </p>

        {/* Session Recent Pulls Tray */}
        {recentPulls.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 frost-panel clip-shard p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-sky-300 mb-4">
              <History className="w-4 h-4" />
              <span>Your Recent Unboxings</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {recentPulls.map((pull) => {
                const st = RARITY_STYLES[pull.reward.rarity];
                return (
                  <div
                    key={pull.id}
                    className="flex items-center gap-3 p-3 clip-shard-sm border bg-[#020a1a]/80"
                    style={{ borderColor: st.border }}
                  >
                    <span className="text-2xl shrink-0">{pull.reward.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-semibold text-sm text-white truncate">
                        {pull.reward.name}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200/60 truncate">
                        {pull.crateEmoji} {pull.crateName} ·{" "}
                        <span style={{ color: st.color }}>{pull.reward.rarity}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Crate Key Purchase Checkout Modal */}
      <AnimatePresence>
        {buyCrate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBuyModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#01040c]/88 backdrop-blur-lg p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Buy ${buyCrate.name} keys`}
              initial={{ opacity: 0, scale: 0.93, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg clip-shard border overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
              style={{
                borderColor: buyCrate.border,
                background:
                  "linear-gradient(160deg, rgba(8,20,42,0.98) 0%, rgba(2,6,18,0.99) 100%)",
              }}
            >
              <button
                type="button"
                onClick={closeBuyModal}
                aria-label="Close crate purchase modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center bg-[#020816]/85 border border-white/20 text-white hover:bg-sky-200 hover:text-[#021024] transition-colors clip-shard-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {buyReceipt ? (
                <div className="p-7 sm:p-9 text-center">
                  <div className="mx-auto mb-4 w-14 h-14 clip-shard-sm bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-emerald-300">
                    Key Order Preview
                  </span>
                  <h3 className="mt-2 font-display font-bold uppercase text-2xl sm:text-3xl tracking-[0.1em] text-white">
                    {buyReceipt.crate.emoji} {buyReceipt.qty}× {buyReceipt.crate.name}
                  </h3>

                  <div className="my-6 text-left bg-[#020a1a]/85 border border-sky-200/18 clip-shard-sm p-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Order Ref</span>
                      <span className="text-white font-semibold">{buyReceipt.orderId}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Username</span>
                      <span className="text-sky-200 font-semibold">{buyReceipt.username}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-sky-200/65">Edition</span>
                      <span className="text-white">{buyReceipt.edition}</span>
                    </div>
                    <div className="flex justify-between gap-2 pt-2 border-t border-white/10">
                      <span className="text-sky-200/65">Total</span>
                      <span className="text-sky-300 font-bold text-sm">{buyReceipt.total}</span>
                    </div>
                  </div>

                  <p className="text-xs text-sky-100/72 leading-relaxed">
                    Demo checkout — no real charge was made. Connect Razorpay,
                    Stripe, or Tebex when ready to accept live crate payments.
                  </p>

                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const target = buyReceipt.crate;
                        closeBuyModal();
                        openCrateModal(target);
                      }}
                      className="clip-shard-sm px-6 py-2.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#021024] bg-sky-200 hover:bg-white transition-colors cursor-pointer"
                    >
                      Try Open Crate
                    </button>
                    <button
                      type="button"
                      onClick={closeBuyModal}
                      className="clip-shard-sm px-6 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-sky-100 border border-white/20 bg-white/5 hover:bg-white/10 cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBuySubmit} className="p-7 sm:p-8">
                  <div
                    className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] mb-2"
                    style={{ color: buyCrate.primary }}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>{buyCrate.tierLabel} · Key Checkout</span>
                  </div>

                  <h3 className="font-display font-bold uppercase text-3xl tracking-[0.08em] text-white flex items-center gap-2.5">
                    <span>{buyCrate.emoji}</span>
                    <span>{buyCrate.name}</span>
                  </h3>

                  {/* Quantity selector */}
                  <div className="mt-5">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-sky-200/85 mb-2">
                      Select Quantity
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {QTY_OPTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setBuyQty(q)}
                          className={`py-2.5 font-mono text-xs font-semibold border clip-shard-sm transition-all cursor-pointer ${
                            buyQty === q
                              ? "text-[#021024] border-transparent"
                              : "bg-[#020a1a]/75 border-sky-200/20 text-sky-200/75 hover:text-white"
                          }`}
                          style={
                            buyQty === q
                              ? {
                                  background: `linear-gradient(90deg, ${buyCrate.primary}, ${buyCrate.secondary})`,
                                }
                              : undefined
                          }
                        >
                          {q}× Key{q > 1 ? "s" : ""}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live total bar */}
                  <div className="mt-4 flex items-center justify-between bg-[#020a1a]/82 border border-sky-200/18 clip-shard-sm px-4 py-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-200/75">
                      Total ({buyQty}× · {currency})
                    </span>
                    <span className="font-display font-bold text-2xl text-white">
                      {formatCratePrice(buyCrate, currency, buyQty)}
                    </span>
                  </div>

                  {/* Minecraft Username input */}
                  <div className="mt-5">
                    <label
                      htmlFor="crate-mc-username"
                      className="block font-mono text-[11px] uppercase tracking-[0.22em] text-sky-200/85 mb-2"
                    >
                      Minecraft Username <span className="text-sky-300">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-300/75" />
                      <input
                        id="crate-mc-username"
                        type="text"
                        required
                        maxLength={16}
                        value={buyUsername}
                        onChange={(e) => {
                          setBuyUsername(e.target.value);
                          if (buyError) setBuyError("");
                        }}
                        placeholder="e.g. FrostExplorer"
                        className="w-full bg-[#020a1a]/95 border border-sky-300/35 focus:border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400/25 clip-shard-sm pl-10 pr-4 py-3 text-sm font-mono text-white placeholder:text-sky-200/35"
                      />
                    </div>
                    {buyError && (
                      <p className="mt-2 text-xs text-rose-300" role="alert">
                        {buyError}
                      </p>
                    )}
                  </div>

                  {/* Edition toggle */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {(["Java Edition", "Bedrock Edition"] as Edition[]).map((ed) => (
                      <button
                        key={ed}
                        type="button"
                        onClick={() => setBuyEdition(ed)}
                        className={`py-2.5 font-mono text-xs uppercase tracking-[0.14em] border clip-shard-sm transition-all cursor-pointer ${
                          buyEdition === ed
                            ? "bg-sky-300/20 border-sky-300 text-white font-semibold"
                            : "bg-[#020a1a]/70 border-sky-200/18 text-sky-200/65 hover:text-white"
                        }`}
                      >
                        {ed}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full clip-shard-sm py-3.5 font-display font-bold text-sm uppercase tracking-[0.18em] text-[#021024] hover:brightness-110 transition-all cursor-pointer"
                    style={{
                      background: `linear-gradient(90deg, ${buyCrate.primary}, ${buyCrate.secondary})`,
                      boxShadow: `0 0 26px ${buyCrate.glow}`,
                    }}
                  >
                    Buy {buyQty}× {buyCrate.name} · {formatCratePrice(buyCrate, currency, buyQty)}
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

      {/* Interactive Crate Opening Roulette Modal */}
      <AnimatePresence>
        {activeCrate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCrateModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#01040c]/90 backdrop-blur-lg p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Open ${activeCrate.name}`}
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl clip-shard border overflow-hidden shadow-[0_36px_110px_rgba(0,0,0,0.95)]"
              style={{
                borderColor: activeCrate.border,
                background:
                  "linear-gradient(160deg, rgba(8,18,38,0.98) 0%, rgba(2,6,18,0.99) 100%)",
              }}
            >
              <button
                type="button"
                onClick={closeCrateModal}
                aria-label="Close crate opener"
                className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center bg-[#020816]/85 border border-white/20 text-white hover:bg-sky-200 hover:text-[#021024] transition-colors clip-shard-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-8">
                {/* Modal Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">{activeCrate.emoji}</span>
                  <div>
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.26em]"
                      style={{ color: activeCrate.primary }}
                    >
                      {activeCrate.tierLabel} · {formatCratePrice(activeCrate, currency)} / Key
                    </span>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-[0.1em] text-white">
                      {activeCrate.name}
                    </h3>
                  </div>
                </div>

                {/* Spinning Reel Stage */}
                {phase === "spinning" && (
                  <div className="py-6">
                    <p className="text-center font-mono text-xs uppercase tracking-[0.28em] text-sky-200/85 mb-4">
                      Opening {activeCrate.name}...
                    </p>
                    <div className="relative h-40 overflow-hidden bg-[#020816] border border-white/15 clip-shard-sm">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] z-20"
                        style={{
                          background: activeCrate.primary,
                          boxShadow: `0 0 18px ${activeCrate.glow}, 0 0 8px #ffffff`,
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#020816] to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#020816] to-transparent"
                      />

                      <div
                        className="absolute top-1/2 -translate-y-1/2 left-1/2 flex items-center"
                        style={{
                          gap: `${CARD_GAP}px`,
                          transform: `translate3d(${targetX}px, -50%, 0)`,
                          transition: "transform 3.8s cubic-bezier(0.12, 0.85, 0.14, 1)",
                        }}
                      >
                        {reel.map((item, idx) => {
                          const st = RARITY_STYLES[item.rarity];
                          return (
                            <div
                              key={`${item.id}-${idx}`}
                              style={{
                                width: `${CARD_WIDTH}px`,
                                borderColor: st.border,
                                background: st.bg,
                                boxShadow: `inset 0 0 18px ${st.glow}`,
                              }}
                              className="h-28 shrink-0 clip-shard-sm border flex flex-col items-center justify-center p-2 text-center"
                            >
                              <span className="text-3xl mb-1.5">{item.emoji}</span>
                              <span className="font-display font-semibold text-xs text-white leading-tight line-clamp-1">
                                {item.name}
                              </span>
                              <span
                                className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em]"
                                style={{ color: st.color }}
                              >
                                {item.rarity}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Revealed Winning Item */}
                {phase === "revealed" &&
                  wonReward &&
                  (() => {
                    const st = RARITY_STYLES[wonReward.rarity];
                    return (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.86 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="py-6 text-center"
                      >
                        <span
                          className="inline-block font-mono text-xs font-bold uppercase tracking-[0.28em] px-4 py-1 clip-shard-sm border mb-4"
                          style={{
                            color: st.color,
                            borderColor: st.border,
                            background: st.bg,
                          }}
                        >
                          You Won · {wonReward.rarity}
                        </span>

                        <motion.div
                          animate={{ scale: [1, 1.06, 1] }}
                          transition={{ duration: 2.2, repeat: Infinity }}
                          className="mx-auto w-28 h-28 clip-shard border flex items-center justify-center mb-4"
                          style={{
                            borderColor: st.border,
                            background: `radial-gradient(circle, ${st.glow} 0%, rgba(2,6,18,0.9) 72%)`,
                            boxShadow: `0 0 42px ${st.glow}`,
                          }}
                        >
                          <span className="text-6xl">{wonReward.emoji}</span>
                        </motion.div>

                        <h4 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-[0.08em] text-white">
                          {wonReward.name}
                        </h4>
                        <p className="mt-2 text-sm text-sky-100/75">
                          {wonReward.note} · Drop Chance: {wonReward.chance}%
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => startSpin(activeCrate)}
                            className="inline-flex items-center gap-2 clip-shard-sm px-7 py-3 font-display font-bold text-xs uppercase tracking-[0.2em] text-[#021024] hover:brightness-110 transition-all cursor-pointer"
                            style={{
                              background: `linear-gradient(90deg, ${activeCrate.primary}, ${activeCrate.secondary})`,
                              boxShadow: `0 0 24px ${activeCrate.glow}`,
                            }}
                          >
                            <RotateCw className="w-4 h-4" />
                            <span>Open Again</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const target = activeCrate;
                              closeCrateModal();
                              openBuyModal(target);
                            }}
                            className="inline-flex items-center gap-2 clip-shard-sm px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white border border-sky-300/40 bg-sky-400/15 hover:bg-sky-400/25 transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Buy Key · {formatCratePrice(activeCrate, currency)}</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })()}

                {/* Loot Pool Preview */}
                {phase === "preview" && (
                  <>
                    <p className="text-sm text-sky-100/75 mb-5">{activeCrate.description}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {activeCrate.rewards.map((item) => {
                        const st = RARITY_STYLES[item.rarity];
                        return (
                          <div
                            key={item.id}
                            className="p-3.5 clip-shard-sm border flex flex-col items-center text-center"
                            style={{ borderColor: st.border, background: st.bg }}
                          >
                            <span className="text-3xl mb-1.5">{item.emoji}</span>
                            <p className="font-display font-semibold text-xs sm:text-sm text-white leading-tight">
                              {item.name}
                            </p>
                            <span
                              className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                              style={{ color: st.color }}
                            >
                              {item.rarity} · {item.chance}%
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => startSpin(activeCrate)}
                        className="clip-shard-sm py-3.5 font-display font-bold text-sm uppercase tracking-[0.2em] text-[#021024] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
                        style={{
                          background: `linear-gradient(90deg, ${activeCrate.primary}, ${activeCrate.secondary})`,
                          boxShadow: `0 0 28px ${activeCrate.glow}`,
                        }}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Open Preview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const target = activeCrate;
                          closeCrateModal();
                          openBuyModal(target);
                        }}
                        className="clip-shard-sm py-3.5 font-display font-bold text-sm uppercase tracking-[0.18em] text-white border bg-white/5 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center gap-2"
                        style={{ borderColor: activeCrate.border }}
                      >
                        <ShoppingBag className="w-4 h-4" style={{ color: activeCrate.primary }} />
                        <span>Buy Key · {formatCratePrice(activeCrate, currency)}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
