import type { VideoConfig } from "../types/video-config";

export interface ColorPalette {
  id: string;
  name: string;
  category: PaletteCategory;
  colors: VideoConfig['colors'];
  preview: string[]; // Array of 3-5 colors for preview
}

export type PaletteCategory =
  | "neon"
  | "pastel"
  | "dark"
  | "vibrant"
  | "nature"
  | "retro"
  | "minimal"
  | "warm"
  | "cool"
  | "gradient";

export const COLOR_PALETTES: ColorPalette[] = [
  // === NEON PALETTES ===
  {
    id: "neon-cyber",
    name: "Cyberpunk",
    category: "neon",
    colors: {
      primaryBlue: "#00f0ff",
      accentGold: "#ff2a6d",
      backgroundDark: "#05050f",
      backgroundLight: "#1a1a2e",
      textColor: "#00f0ff",
    },
    preview: ["#00f0ff", "#ff2a6d", "#05050f"],
  },
  {
    id: "neon-synthwave",
    name: "Synthwave",
    category: "neon",
    colors: {
      primaryBlue: "#f706cf",
      accentGold: "#fd1d1d",
      backgroundDark: "#120458",
      backgroundLight: "#1f0c4a",
      textColor: "#00d4ff",
    },
    preview: ["#f706cf", "#fd1d1d", "#120458"],
  },
  {
    id: "neon-vaporwave",
    name: "Vaporwave",
    category: "neon",
    colors: {
      primaryBlue: "#ff71ce",
      accentGold: "#01cdfe",
      backgroundDark: "#1a0533",
      backgroundLight: "#2e0854",
      textColor: "#b967ff",
    },
    preview: ["#ff71ce", "#01cdfe", "#b967ff"],
  },
  {
    id: "neon-electric",
    name: "Electric",
    category: "neon",
    colors: {
      primaryBlue: "#00ff87",
      accentGold: "#60efff",
      backgroundDark: "#0a0a0a",
      backgroundLight: "#1a1a2e",
      textColor: "#ffffff",
    },
    preview: ["#00ff87", "#60efff", "#0a0a0a"],
  },
  {
    id: "neon-miami",
    name: "Miami Vice",
    category: "neon",
    colors: {
      primaryBlue: "#ff6ad5",
      accentGold: "#c774e8",
      backgroundDark: "#0d0221",
      backgroundLight: "#241734",
      textColor: "#94d0ff",
    },
    preview: ["#ff6ad5", "#c774e8", "#94d0ff"],
  },
  {
    id: "neon-arcade",
    name: "Arcade",
    category: "neon",
    colors: {
      primaryBlue: "#39ff14",
      accentGold: "#ff073a",
      backgroundDark: "#000000",
      backgroundLight: "#1a1a1a",
      textColor: "#39ff14",
    },
    preview: ["#39ff14", "#ff073a", "#000000"],
  },

  // === PASTEL PALETTES ===
  {
    id: "pastel-soft",
    name: "Soft Dreams",
    category: "pastel",
    colors: {
      primaryBlue: "#a8dadc",
      accentGold: "#ffb4a2",
      backgroundDark: "#f8edeb",
      backgroundLight: "#fae1dd",
      textColor: "#6d6875",
    },
    preview: ["#a8dadc", "#ffb4a2", "#f8edeb"],
  },
  {
    id: "pastel-candy",
    name: "Cotton Candy",
    category: "pastel",
    colors: {
      primaryBlue: "#ffc8dd",
      accentGold: "#bde0fe",
      backgroundDark: "#fff0f5",
      backgroundLight: "#ffafcc",
      textColor: "#a2d2ff",
    },
    preview: ["#ffc8dd", "#bde0fe", "#a2d2ff"],
  },
  {
    id: "pastel-mint",
    name: "Mint Fresh",
    category: "pastel",
    colors: {
      primaryBlue: "#b8f2e6",
      accentGold: "#ffa8ba",
      backgroundDark: "#f0fff4",
      backgroundLight: "#e8f5e9",
      textColor: "#5e6472",
    },
    preview: ["#b8f2e6", "#ffa8ba", "#f0fff4"],
  },
  {
    id: "pastel-lavender",
    name: "Lavender Haze",
    category: "pastel",
    colors: {
      primaryBlue: "#e0c3fc",
      accentGold: "#8ec5fc",
      backgroundDark: "#f5f0ff",
      backgroundLight: "#ede7f6",
      textColor: "#7c4dff",
    },
    preview: ["#e0c3fc", "#8ec5fc", "#7c4dff"],
  },
  {
    id: "pastel-peach",
    name: "Peach Blossom",
    category: "pastel",
    colors: {
      primaryBlue: "#ffd6ba",
      accentGold: "#ffaaa5",
      backgroundDark: "#fff5ee",
      backgroundLight: "#ffecd2",
      textColor: "#a0522d",
    },
    preview: ["#ffd6ba", "#ffaaa5", "#fff5ee"],
  },
  {
    id: "pastel-sky",
    name: "Sky Blue",
    category: "pastel",
    colors: {
      primaryBlue: "#89cff0",
      accentGold: "#a0d2eb",
      backgroundDark: "#e0f7fa",
      backgroundLight: "#b3e5fc",
      textColor: "#0277bd",
    },
    preview: ["#89cff0", "#a0d2eb", "#e0f7fa"],
  },

  // === DARK PALETTES ===
  {
    id: "dark-noir",
    name: "Film Noir",
    category: "dark",
    colors: {
      primaryBlue: "#ffffff",
      accentGold: "#c0c0c0",
      backgroundDark: "#000000",
      backgroundLight: "#1a1a1a",
      textColor: "#ffffff",
    },
    preview: ["#ffffff", "#c0c0c0", "#000000"],
  },
  {
    id: "dark-midnight",
    name: "Midnight",
    category: "dark",
    colors: {
      primaryBlue: "#4a4a4a",
      accentGold: "#d4af37",
      backgroundDark: "#0d0d0d",
      backgroundLight: "#1a1a1a",
      textColor: "#ffffff",
    },
    preview: ["#4a4a4a", "#d4af37", "#0d0d0d"],
  },
  {
    id: "dark-abyss",
    name: "Deep Abyss",
    category: "dark",
    colors: {
      primaryBlue: "#1a237e",
      accentGold: "#7c4dff",
      backgroundDark: "#000a12",
      backgroundLight: "#0d1b2a",
      textColor: "#e3f2fd",
    },
    preview: ["#1a237e", "#7c4dff", "#000a12"],
  },
  {
    id: "dark-charcoal",
    name: "Charcoal",
    category: "dark",
    colors: {
      primaryBlue: "#37474f",
      accentGold: "#90a4ae",
      backgroundDark: "#1c1c1c",
      backgroundLight: "#2d2d2d",
      textColor: "#eceff1",
    },
    preview: ["#37474f", "#90a4ae", "#1c1c1c"],
  },
  {
    id: "dark-obsidian",
    name: "Obsidian",
    category: "dark",
    colors: {
      primaryBlue: "#6366f1",
      accentGold: "#a855f7",
      backgroundDark: "#09090b",
      backgroundLight: "#18181b",
      textColor: "#fafafa",
    },
    preview: ["#6366f1", "#a855f7", "#09090b"],
  },

  // === VIBRANT PALETTES ===
  {
    id: "vibrant-rainbow",
    name: "Rainbow Pop",
    category: "vibrant",
    colors: {
      primaryBlue: "#6c5ce7",
      accentGold: "#fdcb6e",
      backgroundDark: "#2d3436",
      backgroundLight: "#636e72",
      textColor: "#ffffff",
    },
    preview: ["#6c5ce7", "#fdcb6e", "#00cec9"],
  },
  {
    id: "vibrant-sunset",
    name: "Sunset Blaze",
    category: "vibrant",
    colors: {
      primaryBlue: "#fd79a8",
      accentGold: "#fdcb6e",
      backgroundDark: "#2d1f3d",
      backgroundLight: "#4a3060",
      textColor: "#fff5e6",
    },
    preview: ["#fd79a8", "#fdcb6e", "#e17055"],
  },
  {
    id: "vibrant-tropical",
    name: "Tropical",
    category: "vibrant",
    colors: {
      primaryBlue: "#00b894",
      accentGold: "#f39c12",
      backgroundDark: "#1e3d2f",
      backgroundLight: "#2d5a4a",
      textColor: "#ffffff",
    },
    preview: ["#00b894", "#f39c12", "#e74c3c"],
  },
  {
    id: "vibrant-carnival",
    name: "Carnival",
    category: "vibrant",
    colors: {
      primaryBlue: "#e74c3c",
      accentGold: "#f1c40f",
      backgroundDark: "#9b59b6",
      backgroundLight: "#3498db",
      textColor: "#ffffff",
    },
    preview: ["#e74c3c", "#f1c40f", "#9b59b6"],
  },
  {
    id: "vibrant-energy",
    name: "Energy Burst",
    category: "vibrant",
    colors: {
      primaryBlue: "#ff6b6b",
      accentGold: "#feca57",
      backgroundDark: "#5f27cd",
      backgroundLight: "#341f97",
      textColor: "#ffffff",
    },
    preview: ["#ff6b6b", "#feca57", "#5f27cd"],
  },
  {
    id: "vibrant-pop",
    name: "Pop Art",
    category: "vibrant",
    colors: {
      primaryBlue: "#ff0066",
      accentGold: "#ffff00",
      backgroundDark: "#0066ff",
      backgroundLight: "#00ccff",
      textColor: "#ffffff",
    },
    preview: ["#ff0066", "#ffff00", "#0066ff"],
  },

  // === NATURE PALETTES ===
  {
    id: "nature-forest",
    name: "Forest",
    category: "nature",
    colors: {
      primaryBlue: "#2d6a4f",
      accentGold: "#95d5b2",
      backgroundDark: "#1b4332",
      backgroundLight: "#2d6a4f",
      textColor: "#d8f3dc",
    },
    preview: ["#2d6a4f", "#95d5b2", "#1b4332"],
  },
  {
    id: "nature-ocean",
    name: "Ocean Depths",
    category: "nature",
    colors: {
      primaryBlue: "#0984e3",
      accentGold: "#00cec9",
      backgroundDark: "#0a1628",
      backgroundLight: "#152238",
      textColor: "#dfe6e9",
    },
    preview: ["#0984e3", "#00cec9", "#0a1628"],
  },
  {
    id: "nature-autumn",
    name: "Autumn Leaves",
    category: "nature",
    colors: {
      primaryBlue: "#d35400",
      accentGold: "#f39c12",
      backgroundDark: "#6e2c00",
      backgroundLight: "#935116",
      textColor: "#fdebd0",
    },
    preview: ["#d35400", "#f39c12", "#6e2c00"],
  },
  {
    id: "nature-desert",
    name: "Desert Sand",
    category: "nature",
    colors: {
      primaryBlue: "#c9a959",
      accentGold: "#e6c87d",
      backgroundDark: "#a67b5b",
      backgroundLight: "#c4a77d",
      textColor: "#3d2914",
    },
    preview: ["#c9a959", "#e6c87d", "#a67b5b"],
  },
  {
    id: "nature-cherry",
    name: "Cherry Blossom",
    category: "nature",
    colors: {
      primaryBlue: "#ffb7c5",
      accentGold: "#ffc0cb",
      backgroundDark: "#4a3040",
      backgroundLight: "#654150",
      textColor: "#ffffff",
    },
    preview: ["#ffb7c5", "#ffc0cb", "#4a3040"],
  },
  {
    id: "nature-northern",
    name: "Northern Lights",
    category: "nature",
    colors: {
      primaryBlue: "#00ff87",
      accentGold: "#60efff",
      backgroundDark: "#0c1445",
      backgroundLight: "#1a237e",
      textColor: "#e8f5e9",
    },
    preview: ["#00ff87", "#60efff", "#0c1445"],
  },

  // === RETRO PALETTES ===
  {
    id: "retro-80s",
    name: "80s Vibes",
    category: "retro",
    colors: {
      primaryBlue: "#ff6b6b",
      accentGold: "#ffd93d",
      backgroundDark: "#2c1654",
      backgroundLight: "#6b5b95",
      textColor: "#ffeaa7",
    },
    preview: ["#ff6b6b", "#ffd93d", "#2c1654"],
  },
  {
    id: "retro-70s",
    name: "70s Groovy",
    category: "retro",
    colors: {
      primaryBlue: "#e07b39",
      accentGold: "#f4d35e",
      backgroundDark: "#5c4033",
      backgroundLight: "#8b6914",
      textColor: "#faf0e6",
    },
    preview: ["#e07b39", "#f4d35e", "#5c4033"],
  },
  {
    id: "retro-90s",
    name: "90s Nostalgia",
    category: "retro",
    colors: {
      primaryBlue: "#7b68ee",
      accentGold: "#00ced1",
      backgroundDark: "#2f4f4f",
      backgroundLight: "#008080",
      textColor: "#f0e68c",
    },
    preview: ["#7b68ee", "#00ced1", "#2f4f4f"],
  },
  {
    id: "retro-vintage",
    name: "Vintage Film",
    category: "retro",
    colors: {
      primaryBlue: "#c9b38f",
      accentGold: "#a67c52",
      backgroundDark: "#3c2f2f",
      backgroundLight: "#5c4033",
      textColor: "#f5f5dc",
    },
    preview: ["#c9b38f", "#a67c52", "#3c2f2f"],
  },
  {
    id: "retro-comic",
    name: "Comic Book",
    category: "retro",
    colors: {
      primaryBlue: "#e74c3c",
      accentGold: "#f1c40f",
      backgroundDark: "#2c3e50",
      backgroundLight: "#3498db",
      textColor: "#ffffff",
    },
    preview: ["#e74c3c", "#f1c40f", "#3498db"],
  },
  {
    id: "retro-pixel",
    name: "Pixel Art",
    category: "retro",
    colors: {
      primaryBlue: "#83769c",
      accentGold: "#f2d3ab",
      backgroundDark: "#2a2f4e",
      backgroundLight: "#3a4466",
      textColor: "#f9c22b",
    },
    preview: ["#83769c", "#f2d3ab", "#2a2f4e"],
  },

  // === MINIMAL PALETTES ===
  {
    id: "minimal-clean",
    name: "Clean White",
    category: "minimal",
    colors: {
      primaryBlue: "#2d3436",
      accentGold: "#636e72",
      backgroundDark: "#ffffff",
      backgroundLight: "#f5f5f5",
      textColor: "#2d3436",
    },
    preview: ["#2d3436", "#636e72", "#ffffff"],
  },
  {
    id: "minimal-soft",
    name: "Soft Gray",
    category: "minimal",
    colors: {
      primaryBlue: "#6c757d",
      accentGold: "#adb5bd",
      backgroundDark: "#f8f9fa",
      backgroundLight: "#e9ecef",
      textColor: "#343a40",
    },
    preview: ["#6c757d", "#adb5bd", "#f8f9fa"],
  },
  {
    id: "minimal-mono",
    name: "Monochrome",
    category: "minimal",
    colors: {
      primaryBlue: "#000000",
      accentGold: "#333333",
      backgroundDark: "#ffffff",
      backgroundLight: "#eeeeee",
      textColor: "#000000",
    },
    preview: ["#000000", "#333333", "#ffffff"],
  },
  {
    id: "minimal-ink",
    name: "Ink & Paper",
    category: "minimal",
    colors: {
      primaryBlue: "#1a1a2e",
      accentGold: "#16213e",
      backgroundDark: "#fffef7",
      backgroundLight: "#f5f5f0",
      textColor: "#1a1a2e",
    },
    preview: ["#1a1a2e", "#16213e", "#fffef7"],
  },
  {
    id: "minimal-zen",
    name: "Zen Garden",
    category: "minimal",
    colors: {
      primaryBlue: "#5d5c61",
      accentGold: "#7a7a7a",
      backgroundDark: "#f7f5f2",
      backgroundLight: "#ebe8e4",
      textColor: "#3d3d3d",
    },
    preview: ["#5d5c61", "#7a7a7a", "#f7f5f2"],
  },

  // === WARM PALETTES ===
  {
    id: "warm-fire",
    name: "Fire",
    category: "warm",
    colors: {
      primaryBlue: "#e74c3c",
      accentGold: "#f39c12",
      backgroundDark: "#1a0a0a",
      backgroundLight: "#2d1515",
      textColor: "#fff5e6",
    },
    preview: ["#e74c3c", "#f39c12", "#1a0a0a"],
  },
  {
    id: "warm-golden",
    name: "Golden Hour",
    category: "warm",
    colors: {
      primaryBlue: "#e17055",
      accentGold: "#fdcb6e",
      backgroundDark: "#2d1f1f",
      backgroundLight: "#4a3434",
      textColor: "#ffeaa7",
    },
    preview: ["#e17055", "#fdcb6e", "#2d1f1f"],
  },
  {
    id: "warm-terracotta",
    name: "Terracotta",
    category: "warm",
    colors: {
      primaryBlue: "#c45850",
      accentGold: "#d4a373",
      backgroundDark: "#3d2c29",
      backgroundLight: "#5c4033",
      textColor: "#faedcd",
    },
    preview: ["#c45850", "#d4a373", "#3d2c29"],
  },
  {
    id: "warm-coffee",
    name: "Coffee",
    category: "warm",
    colors: {
      primaryBlue: "#6f4e37",
      accentGold: "#c4a77d",
      backgroundDark: "#2c1a0d",
      backgroundLight: "#402a1a",
      textColor: "#f5f5dc",
    },
    preview: ["#6f4e37", "#c4a77d", "#2c1a0d"],
  },
  {
    id: "warm-rust",
    name: "Rust",
    category: "warm",
    colors: {
      primaryBlue: "#b7410e",
      accentGold: "#da9100",
      backgroundDark: "#1f1109",
      backgroundLight: "#3d2314",
      textColor: "#ffdab9",
    },
    preview: ["#b7410e", "#da9100", "#1f1109"],
  },

  // === COOL PALETTES ===
  {
    id: "cool-ice",
    name: "Ice",
    category: "cool",
    colors: {
      primaryBlue: "#74b9ff",
      accentGold: "#81ecec",
      backgroundDark: "#0c2461",
      backgroundLight: "#1e3799",
      textColor: "#dff9fb",
    },
    preview: ["#74b9ff", "#81ecec", "#0c2461"],
  },
  {
    id: "cool-arctic",
    name: "Arctic",
    category: "cool",
    colors: {
      primaryBlue: "#a8d8ea",
      accentGold: "#aa96da",
      backgroundDark: "#1b262c",
      backgroundLight: "#0f4c75",
      textColor: "#bbe1fa",
    },
    preview: ["#a8d8ea", "#aa96da", "#1b262c"],
  },
  {
    id: "cool-steel",
    name: "Steel Blue",
    category: "cool",
    colors: {
      primaryBlue: "#4682b4",
      accentGold: "#5f9ea0",
      backgroundDark: "#1c2833",
      backgroundLight: "#2c3e50",
      textColor: "#d5dbdb",
    },
    preview: ["#4682b4", "#5f9ea0", "#1c2833"],
  },
  {
    id: "cool-twilight",
    name: "Twilight",
    category: "cool",
    colors: {
      primaryBlue: "#6a5acd",
      accentGold: "#9370db",
      backgroundDark: "#191970",
      backgroundLight: "#2c2c54",
      textColor: "#e6e6fa",
    },
    preview: ["#6a5acd", "#9370db", "#191970"],
  },
  {
    id: "cool-glacier",
    name: "Glacier",
    category: "cool",
    colors: {
      primaryBlue: "#b0e0e6",
      accentGold: "#add8e6",
      backgroundDark: "#2f4f4f",
      backgroundLight: "#4682b4",
      textColor: "#f0ffff",
    },
    preview: ["#b0e0e6", "#add8e6", "#2f4f4f"],
  },

  // === GRADIENT PALETTES ===
  {
    id: "gradient-aurora",
    name: "Aurora",
    category: "gradient",
    colors: {
      primaryBlue: "#667eea",
      accentGold: "#764ba2",
      backgroundDark: "#1a1a2e",
      backgroundLight: "#16213e",
      textColor: "#ffffff",
    },
    preview: ["#667eea", "#764ba2", "#f093fb"],
  },
  {
    id: "gradient-mango",
    name: "Mango",
    category: "gradient",
    colors: {
      primaryBlue: "#ffe259",
      accentGold: "#ffa751",
      backgroundDark: "#2d1f1f",
      backgroundLight: "#4a3434",
      textColor: "#ffffff",
    },
    preview: ["#ffe259", "#ffa751", "#ff7675"],
  },
  {
    id: "gradient-cosmic",
    name: "Cosmic",
    category: "gradient",
    colors: {
      primaryBlue: "#ff00cc",
      accentGold: "#333399",
      backgroundDark: "#0f0c29",
      backgroundLight: "#302b63",
      textColor: "#ffffff",
    },
    preview: ["#ff00cc", "#333399", "#24243e"],
  },
  {
    id: "gradient-ocean-blue",
    name: "Ocean Blue",
    category: "gradient",
    colors: {
      primaryBlue: "#2193b0",
      accentGold: "#6dd5ed",
      backgroundDark: "#0f2027",
      backgroundLight: "#203a43",
      textColor: "#ffffff",
    },
    preview: ["#2193b0", "#6dd5ed", "#0f2027"],
  },
  {
    id: "gradient-cherry",
    name: "Cherry Cola",
    category: "gradient",
    colors: {
      primaryBlue: "#eb3349",
      accentGold: "#f45c43",
      backgroundDark: "#1a0a0a",
      backgroundLight: "#2d1515",
      textColor: "#ffffff",
    },
    preview: ["#eb3349", "#f45c43", "#1a0a0a"],
  },
  {
    id: "gradient-emerald",
    name: "Emerald",
    category: "gradient",
    colors: {
      primaryBlue: "#11998e",
      accentGold: "#38ef7d",
      backgroundDark: "#0a1f1a",
      backgroundLight: "#153d2e",
      textColor: "#ffffff",
    },
    preview: ["#11998e", "#38ef7d", "#0a1f1a"],
  },
];

export const PALETTE_CATEGORIES: { id: PaletteCategory; label: string; icon: string }[] = [
  { id: "neon", label: "Neon", icon: "💡" },
  { id: "pastel", label: "Pastel", icon: "🌸" },
  { id: "dark", label: "Dark", icon: "🌙" },
  { id: "vibrant", label: "Vibrant", icon: "🎨" },
  { id: "nature", label: "Nature", icon: "🌿" },
  { id: "retro", label: "Retro", icon: "📼" },
  { id: "minimal", label: "Minimal", icon: "⬜" },
  { id: "warm", label: "Warm", icon: "🔥" },
  { id: "cool", label: "Cool", icon: "❄️" },
  { id: "gradient", label: "Gradient", icon: "🌈" },
];

export function getPalettesByCategory(category: PaletteCategory): ColorPalette[] {
  return COLOR_PALETTES.filter(p => p.category === category);
}

export function searchPalettes(query: string): ColorPalette[] {
  const lower = query.toLowerCase();
  return COLOR_PALETTES.filter(p =>
    p.name.toLowerCase().includes(lower) ||
    p.category.toLowerCase().includes(lower)
  );
}
