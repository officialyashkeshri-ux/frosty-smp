export const SERVER_INFO = {
  discordInvite: "https://discord.gg/8AQNAB35t",
  editions: "Java & Bedrock",
} as const;

export type RealmExperience = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  atmosphere: string;
  accent: string;
  image: string;
};

export type RankTier = {
  id: string;
  number: string;
  name: string;
  archetype: string;
  paletteLabel: string;
  primary: string;
  secondary: string;
  glow: string;
  border: string;
  bgTint: string;
  badgeText: string;
  /** Static generated artwork path, if present */
  image?: string;
  /** Interactive real-time 3D Three.js voxel character variant */
  voxelVariant?: "mvp" | "mvp-plus" | "frost-king";
  featured?: boolean;
};

export const REALMS: RealmExperience[] = [
  {
    id: "survival",
    index: "01",
    title: "Survival",
    tagline: "Carve a stronghold into the endless frost.",
    description:
      "Venture across snow-draped peaks, frozen spruce valleys, and ancient glacial cliffs. Gather, build, and endure beneath a midnight sky.",
    atmosphere: "Twilight Taiga & Peaks",
    accent: "#7dd3fc",
    image: "/images/realm-survival.jpg",
  },
  {
    id: "economy",
    index: "02",
    title: "Economy",
    tagline: "Trade beneath vaulted halls of ice and lantern light.",
    description:
      "Step into a bustling player-driven world of stalls, rare finds, and thriving markets carved straight out of the mountain heart.",
    atmosphere: "The Glacial Vaults",
    accent: "#38bdf8",
    image: "/images/realm-economy.jpg",
  },
  {
    id: "pvp",
    index: "03",
    title: "PvP",
    tagline: "Steel meets blizzard above the frozen abyss.",
    description:
      "Test your skill across shattered ice bridges and soul-lit obsidian bastions where every duel echoes through the canyon.",
    atmosphere: "Soul-Fire Canyon",
    accent: "#60a5fa",
    image: "/images/realm-pvp.jpg",
  },
  {
    id: "community",
    index: "04",
    title: "Community",
    tagline: "Gather around the spire when the storm rolls in.",
    description:
      "Build alongside explorers, merchants, and legends inside a living winter town square lit by warm campfires and crystal lanterns.",
    atmosphere: "Frostspire Square",
    accent: "#bae6fd",
    image: "/images/realm-community.jpg",
  },
  {
    id: "events",
    index: "05",
    title: "Events",
    tagline: "Witness colossal spectacles under the aurora.",
    description:
      "When the sky ignites and ancient portals awaken, players unite in unforgettable moments forged exclusively for Frosty SMP.",
    atmosphere: "Aurora Crater",
    accent: "#22d3ee",
    image: "/images/realm-events.jpg",
  },
];

export const RANKS: RankTier[] = [
  {
    id: "member",
    number: "I",
    name: "MEMBER",
    archetype: "Frost Explorer",
    paletteLabel: "Glacial Slate",
    primary: "#93c5fd",
    secondary: "#cbd5e1",
    glow: "rgba(147, 197, 253, 0.35)",
    border: "rgba(147, 197, 253, 0.32)",
    bgTint: "rgba(15, 28, 52, 0.72)",
    badgeText: "#bfdbfe",
    image: "/images/rank-member.jpg",
  },
  {
    id: "vip",
    number: "II",
    name: "VIP",
    archetype: "Arctic Scout",
    paletteLabel: "Ice Blue",
    primary: "#38bdf8",
    secondary: "#7dd3fc",
    glow: "rgba(56, 189, 248, 0.42)",
    border: "rgba(56, 189, 248, 0.42)",
    bgTint: "rgba(8, 34, 58, 0.74)",
    badgeText: "#7dd3fc",
    image: "/images/rank-vip.jpg",
  },
  {
    id: "vip-plus",
    number: "III",
    name: "VIP+",
    archetype: "Amethyst Ranger",
    paletteLabel: "Royal Amethyst",
    primary: "#c084fc",
    secondary: "#e879f9",
    glow: "rgba(192, 132, 252, 0.45)",
    border: "rgba(192, 132, 252, 0.45)",
    bgTint: "rgba(28, 16, 54, 0.76)",
    badgeText: "#d8b4fe",
    image: "/images/rank-vip-plus.jpg",
  },
  {
    id: "mvp",
    number: "IV",
    name: "MVP",
    archetype: "Gilded Paladin",
    paletteLabel: "Solar Gold",
    primary: "#fbbf24",
    secondary: "#fde68a",
    glow: "rgba(251, 191, 36, 0.42)",
    border: "rgba(251, 191, 36, 0.45)",
    bgTint: "rgba(42, 28, 10, 0.76)",
    badgeText: "#fcd34d",
    voxelVariant: "mvp",
  },
  {
    id: "mvp-plus",
    number: "V",
    name: "MVP+",
    archetype: "Crimson Warlord",
    paletteLabel: "Ruby Flame",
    primary: "#f87171",
    secondary: "#ef4444",
    glow: "rgba(239, 68, 68, 0.45)",
    border: "rgba(248, 113, 113, 0.45)",
    bgTint: "rgba(46, 12, 18, 0.78)",
    badgeText: "#fca5a5",
    voxelVariant: "mvp-plus",
  },
  {
    id: "legend",
    number: "VI",
    name: "LEGEND",
    archetype: "Diamond Knight",
    paletteLabel: "Celestial Diamond",
    primary: "#22d3ee",
    secondary: "#a5f3fc",
    glow: "rgba(34, 211, 238, 0.52)",
    border: "rgba(103, 232, 249, 0.52)",
    bgTint: "rgba(6, 36, 52, 0.80)",
    badgeText: "#a5f3fc",
    image: "/images/rank-legend.jpg",
  },
  {
    id: "frost-king",
    number: "VII",
    name: "FROST KING",
    archetype: "Sovereign of the Citadel",
    paletteLabel: "Eternal Diamond & Ice",
    primary: "#7dd3fc",
    secondary: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.6)",
    border: "rgba(125, 211, 252, 0.65)",
    bgTint: "rgba(4, 20, 44, 0.86)",
    badgeText: "#e0f2fe",
    voxelVariant: "frost-king",
    featured: true,
  },
];

export type StoreRank = {
  id: string;
  tier: "Starter" | "Premium" | "Elite" | "Ultimate";
  emoji: string;
  name: string;
  priceUsd: number;
  priceInr: number;
  tagline: string;
  primary: string;
  glow: string;
  border: string;
  bgTint: string;
  badgeText: string;
  popular?: boolean;
  ultimate?: boolean;
  perks: string[];
};

export const STORE_RANKS: StoreRank[] = [
  {
    id: "frost",
    tier: "Starter",
    emoji: "❄️",
    name: "FROST",
    priceUsd: 4.99,
    priceInr: 199,
    tagline: "Begin your legacy beneath the northern sky.",
    primary: "#93c5fd",
    glow: "rgba(147, 197, 253, 0.34)",
    border: "rgba(147, 197, 253, 0.38)",
    bgTint: "rgba(10, 22, 44, 0.82)",
    badgeText: "#bfdbfe",
    perks: [
      "[FROST] Chat Prefix & Color",
      "3 Set Homes",
      "Starter Frost Kit",
      "Priority Queue Access",
      "Exclusive Discord Role",
    ],
  },
  {
    id: "glacier",
    tier: "Premium",
    emoji: "🧊",
    name: "GLACIER",
    priceUsd: 9.99,
    priceInr: 449,
    tagline: "Carve deeper realms with commanding glacial perks.",
    primary: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.44)",
    border: "rgba(56, 189, 248, 0.48)",
    bgTint: "rgba(6, 28, 54, 0.85)",
    badgeText: "#7dd3fc",
    perks: [
      "[GLACIER] Animated Prefix",
      "6 Set Homes & /workbench",
      "Weekly Glacier Crate Key",
      "Custom Nickname Color",
      "All FROST Starter Perks",
    ],
  },
  {
    id: "blizzard",
    tier: "Elite",
    emoji: "💎",
    name: "BLIZZARD",
    priceUsd: 19.99,
    priceInr: 899,
    tagline: "Dominate PvP, trade, and events like a storm.",
    primary: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.52)",
    border: "rgba(103, 232, 249, 0.56)",
    bgTint: "rgba(5, 32, 52, 0.88)",
    badgeText: "#a5f3fc",
    popular: true,
    perks: [
      "[BLIZZARD] Diamond Glow Tag",
      "10 Set Homes & /enderchest",
      "Blizzard Armor Cosmetic Trail",
      "2× Event Crate Keys",
      "All GLACIER Premium Perks",
    ],
  },
  {
    id: "absolute-zero",
    tier: "Ultimate",
    emoji: "👑",
    name: "ABSOLUTE ZERO",
    priceUsd: 34.99,
    priceInr: 1699,
    tagline: "Reign supreme at the pinnacle of Frosty SMP.",
    primary: "#bae6fd",
    glow: "rgba(125, 211, 252, 0.62)",
    border: "rgba(186, 230, 253, 0.68)",
    bgTint: "rgba(4, 20, 48, 0.92)",
    badgeText: "#e0f2fe",
    ultimate: true,
    perks: [
      "[ABSOLUTE ZERO] Royal Crown Tag",
      "Unlimited Homes & /fly in Lobby",
      "Frost Sovereign Aura & Cape",
      "3× Seasonal Event Crate Keys",
      "All BLIZZARD Elite Perks",
    ],
  },
];

export type CrateRarity = "Common" | "Uncommon" | "Rare" | "Epic" | "Mythic" | "Legendary";

export type CrateReward = {
  id: string;
  name: string;
  emoji: string;
  rarity: CrateRarity;
  chance: number;
  note: string;
};

export type CrateBox = {
  id: string;
  series: "ice" | "fire";
  emoji: string;
  name: string;
  tierLabel: string;
  priceInr: number;
  priceUsd: number;
  description: string;
  primary: string;
  secondary: string;
  glow: string;
  border: string;
  bgTint: string;
  rewards: CrateReward[];
};

export const RARITY_STYLES: Record<
  CrateRarity,
  { color: string; bg: string; border: string; glow: string }
> = {
  Common: {
    color: "#cbd5e1",
    bg: "rgba(51, 65, 85, 0.45)",
    border: "rgba(148, 163, 184, 0.45)",
    glow: "rgba(148, 163, 184, 0.25)",
  },
  Uncommon: {
    color: "#86efac",
    bg: "rgba(20, 83, 45, 0.42)",
    border: "rgba(74, 222, 128, 0.45)",
    glow: "rgba(74, 222, 128, 0.28)",
  },
  Rare: {
    color: "#7dd3fc",
    bg: "rgba(12, 74, 110, 0.48)",
    border: "rgba(56, 189, 248, 0.52)",
    glow: "rgba(56, 189, 248, 0.35)",
  },
  Epic: {
    color: "#d8b4fe",
    bg: "rgba(88, 28, 135, 0.48)",
    border: "rgba(192, 132, 252, 0.58)",
    glow: "rgba(192, 132, 252, 0.4)",
  },
  Mythic: {
    color: "#fca5a5",
    bg: "rgba(127, 29, 29, 0.52)",
    border: "rgba(248, 113, 113, 0.62)",
    glow: "rgba(239, 68, 68, 0.48)",
  },
  Legendary: {
    color: "#fde68a",
    bg: "rgba(120, 53, 15, 0.54)",
    border: "rgba(251, 191, 36, 0.7)",
    glow: "rgba(251, 191, 36, 0.52)",
  },
};

export const CRATES: CrateBox[] = [
  // ICE SERIES
  {
    id: "frost-crate",
    series: "ice",
    emoji: "❄️",
    name: "Frost Crate",
    tierLabel: "Ice Tier I",
    priceInr: 49,
    priceUsd: 0.99,
    description: "Crisp starter loot packed with winter gear, snow relics, and supplies.",
    primary: "#93c5fd",
    secondary: "#e0f2fe",
    glow: "rgba(147, 197, 253, 0.36)",
    border: "rgba(147, 197, 253, 0.42)",
    bgTint: "rgba(10, 24, 48, 0.85)",
    rewards: [
      { id: "f1", name: "64× Packed Ice", emoji: "🧊", rarity: "Common", chance: 28, note: "Building bundle" },
      { id: "f2", name: "16× Iron Ingots", emoji: "⛓️", rarity: "Common", chance: 24, note: "Forging metal" },
      { id: "f3", name: "Frost Walker Boots", emoji: "🥾", rarity: "Uncommon", chance: 18, note: "Enchanted gear" },
      { id: "f4", name: "5,000 Coins", emoji: "🪙", rarity: "Rare", chance: 14, note: "Economy pouch" },
      { id: "f5", name: "Frost Blade", emoji: "🗡️", rarity: "Rare", chance: 10, note: "Sharpness III" },
      { id: "f6", name: "Glacier Key ×1", emoji: "🗝️", rarity: "Epic", chance: 6, note: "Bonus crate key" },
    ],
  },
  {
    id: "glacier-crate",
    series: "ice",
    emoji: "🧊",
    name: "Glacier Crate",
    tierLabel: "Ice Tier II",
    priceInr: 99,
    priceUsd: 1.99,
    description: "Heavy crystalline treasures forged deep inside the frozen vaults.",
    primary: "#38bdf8",
    secondary: "#bae6fd",
    glow: "rgba(56, 189, 248, 0.45)",
    border: "rgba(56, 189, 248, 0.5)",
    bgTint: "rgba(6, 30, 56, 0.88)",
    rewards: [
      { id: "g1", name: "8× Diamonds", emoji: "💎", rarity: "Common", chance: 26, note: "Refined gems" },
      { id: "g2", name: "15,000 Coins", emoji: "🪙", rarity: "Uncommon", chance: 22, note: "Vault pouch" },
      { id: "g3", name: "Glacier Pickaxe", emoji: "⛏️", rarity: "Rare", chance: 20, note: "Silk Touch + Efficiency IV" },
      { id: "g4", name: "Ice Aura Trail", emoji: "✨", rarity: "Epic", chance: 16, note: "Cosmetic effect" },
      { id: "g5", name: "Glacier Chestplate", emoji: "🛡️", rarity: "Epic", chance: 11, note: "Protection IV" },
      { id: "g6", name: "Blizzard Key ×1", emoji: "🗝️", rarity: "Legendary", chance: 5, note: "Elite crate key" },
    ],
  },
  {
    id: "blizzard-crate",
    series: "ice",
    emoji: "🌨️",
    name: "Blizzard Crate",
    tierLabel: "Ice Tier III",
    priceInr: 199,
    priceUsd: 3.99,
    description: "High-tier storm drops built for PvP warriors and elite builders.",
    primary: "#22d3ee",
    secondary: "#a5f3fc",
    glow: "rgba(34, 211, 238, 0.52)",
    border: "rgba(103, 232, 249, 0.56)",
    bgTint: "rgba(5, 32, 54, 0.9)",
    rewards: [
      { id: "b1", name: "35,000 Coins", emoji: "🪙", rarity: "Uncommon", chance: 24, note: "Storm treasury" },
      { id: "b2", name: "Blizzard Bow", emoji: "🏹", rarity: "Rare", chance: 22, note: "Power V · Flame" },
      { id: "b3", name: "4× Golden Apples", emoji: "🍎", rarity: "Rare", chance: 18, note: "Combat stash" },
      { id: "b4", name: "Storm Elytra", emoji: "🪽", rarity: "Epic", chance: 17, note: "Unbreaking III" },
      { id: "b5", name: "Blizzard Armor Set", emoji: "❄️", rarity: "Mythic", chance: 13, note: "Full enchanted kit" },
      { id: "b6", name: "Eternal Key ×1", emoji: "🗝️", rarity: "Legendary", chance: 6, note: "Apex ice key" },
    ],
  },
  {
    id: "eternal-crate",
    series: "ice",
    emoji: "💎",
    name: "Eternal Crate",
    tierLabel: "Ice Tier IV · Apex",
    priceInr: 349,
    priceUsd: 6.99,
    description: "Legendary diamond artifacts radiating ancient midnight aurora power.",
    primary: "#67e8f9",
    secondary: "#ffffff",
    glow: "rgba(125, 211, 252, 0.62)",
    border: "rgba(186, 230, 253, 0.72)",
    bgTint: "rgba(4, 22, 48, 0.93)",
    rewards: [
      { id: "e1", name: "75,000 Coins", emoji: "🪙", rarity: "Rare", chance: 24, note: "Royal treasury" },
      { id: "e2", name: "Eternal Diamond Blade", emoji: "⚔️", rarity: "Epic", chance: 22, note: "Sharpness V · Looting III" },
      { id: "e3", name: "Aurora Wings Cosmetic", emoji: "🌌", rarity: "Epic", chance: 18, note: "Animated back item" },
      { id: "e4", name: "Frost Titan Armor", emoji: "💎", rarity: "Mythic", chance: 17, note: "Max protection set" },
      { id: "e5", name: "Beacon Bundle ×2", emoji: "🔆", rarity: "Mythic", chance: 12, note: "Citadel beacons" },
      { id: "e6", name: "Sovereign Ice Crown", emoji: "👑", rarity: "Legendary", chance: 7, note: "Ultra-rare relic" },
    ],
  },

  // FIRE SERIES
  {
    id: "ember-crate",
    series: "fire",
    emoji: "🔥",
    name: "Ember Crate",
    tierLabel: "Fire Tier I",
    priceInr: 59,
    priceUsd: 1.29,
    description: "Smoldering starter loot forged in volcanic sparks and ancient ash.",
    primary: "#fb923c",
    secondary: "#fed7aa",
    glow: "rgba(251, 146, 60, 0.38)",
    border: "rgba(251, 146, 60, 0.44)",
    bgTint: "rgba(42, 16, 10, 0.86)",
    rewards: [
      { id: "em1", name: "64× Basalt & Magma", emoji: "🧱", rarity: "Common", chance: 28, note: "Volcanic blocks" },
      { id: "em2", name: "24× Blaze Rods", emoji: "🥢", rarity: "Common", chance: 24, note: "Brewing stash" },
      { id: "em3", name: "Ember Pickaxe", emoji: "⛏️", rarity: "Uncommon", chance: 18, note: "Efficiency III" },
      { id: "em4", name: "6,500 Coins", emoji: "🪙", rarity: "Rare", chance: 14, note: "Ember pouch" },
      { id: "em5", name: "Fire Aspect Blade", emoji: "🔥", rarity: "Rare", chance: 10, note: "Flame edge" },
      { id: "em6", name: "Inferno Key ×1", emoji: "🗝️", rarity: "Epic", chance: 6, note: "Bonus fire key" },
    ],
  },
  {
    id: "inferno-crate",
    series: "fire",
    emoji: "🌋",
    name: "Inferno Crate",
    tierLabel: "Fire Tier II",
    priceInr: 129,
    priceUsd: 2.49,
    description: "Scorching treasures pulled straight from the molten caldera.",
    primary: "#f97316",
    secondary: "#fdba74",
    glow: "rgba(249, 115, 22, 0.46)",
    border: "rgba(249, 115, 22, 0.52)",
    bgTint: "rgba(46, 14, 10, 0.88)",
    rewards: [
      { id: "i1", name: "2× Netherite Scrap", emoji: "🔩", rarity: "Common", chance: 26, note: "Ancient salvage" },
      { id: "i2", name: "18,000 Coins", emoji: "🪙", rarity: "Uncommon", chance: 22, note: "Caldera pouch" },
      { id: "i3", name: "Inferno Greataxe", emoji: "🪓", rarity: "Rare", chance: 20, note: "PvP cleave weapon" },
      { id: "i4", name: "Flame Particle Cape", emoji: "🔥", rarity: "Epic", chance: 16, note: "Cosmetic effect" },
      { id: "i5", name: "Inferno Chestplate", emoji: "🛡️", rarity: "Epic", chance: 11, note: "Fire Prot IV" },
      { id: "i6", name: "Magma Key ×1", emoji: "🗝️", rarity: "Legendary", chance: 5, note: "Elite fire key" },
    ],
  },
  {
    id: "magma-crate",
    series: "fire",
    emoji: "☄️",
    name: "Magma Crate",
    tierLabel: "Fire Tier III",
    priceInr: 249,
    priceUsd: 4.99,
    description: "Meteor-forged armaments built to shatter rivals in combat.",
    primary: "#ef4444",
    secondary: "#fca5a5",
    glow: "rgba(239, 68, 68, 0.52)",
    border: "rgba(248, 113, 113, 0.58)",
    bgTint: "rgba(48, 10, 14, 0.9)",
    rewards: [
      { id: "m1", name: "40,000 Coins", emoji: "🪙", rarity: "Uncommon", chance: 24, note: "Molten vault" },
      { id: "m2", name: "Meteor Crossbow", emoji: "🏹", rarity: "Rare", chance: 22, note: "Quick Charge III" },
      { id: "m3", name: "Netherite Ingot ×2", emoji: "🏆", rarity: "Rare", chance: 18, note: "Apex forging" },
      { id: "m4", name: "Lava Strider Boots", emoji: "🥾", rarity: "Epic", chance: 17, note: "Soul Speed III" },
      { id: "m5", name: "Magma Warlord Kit", emoji: "☄️", rarity: "Mythic", chance: 13, note: "Full combat armor" },
      { id: "m6", name: "Apocalypse Key ×1", emoji: "🗝️", rarity: "Legendary", chance: 6, note: "Ultimate fire key" },
    ],
  },
  {
    id: "apocalypse-crate",
    series: "fire",
    emoji: "👑",
    name: "Apocalypse Crate",
    tierLabel: "Fire Tier IV · Apex",
    priceInr: 399,
    priceUsd: 7.99,
    description: "The supreme volcanic vault containing the rarest warlord relics.",
    primary: "#fbbf24",
    secondary: "#f87171",
    glow: "rgba(239, 68, 68, 0.62)",
    border: "rgba(251, 191, 36, 0.68)",
    bgTint: "rgba(46, 10, 12, 0.94)",
    rewards: [
      { id: "a1", name: "100,000 Coins", emoji: "🪙", rarity: "Rare", chance: 24, note: "Warlord fortune" },
      { id: "a2", name: "Apocalypse Blade", emoji: "⚔️", rarity: "Epic", chance: 22, note: "Infernal mythic edge" },
      { id: "a3", name: "Phoenix Ember Wings", emoji: "🦅", rarity: "Epic", chance: 18, note: "Animated back item" },
      { id: "a4", name: "Doomsday Armor Set", emoji: "🌋", rarity: "Mythic", chance: 17, note: "Max netherite kit" },
      { id: "a5", name: "Totem Pack ×3", emoji: "🗿", rarity: "Mythic", chance: 12, note: "Battle insurance" },
      { id: "a6", name: "Crown of the Ashes", emoji: "👑", rarity: "Legendary", chance: 7, note: "Ultra-rare relic" },
    ],
  },
];


