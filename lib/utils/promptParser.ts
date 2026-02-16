import type { VideoConfig, AnimationStyle, FontFamily } from "../types/video-config";

// Color palettes mapped to keywords
const COLOR_PALETTES: Record<string, Partial<VideoConfig['colors']>> = {
  neon: {
    primaryBlue: "#00ffff",
    accentGold: "#ff00ff",
    backgroundDark: "#0a0a1a",
    backgroundLight: "#1a1a2e",
    textColor: "#ffffff",
  },
  cyberpunk: {
    primaryBlue: "#00f0ff",
    accentGold: "#ff2a6d",
    backgroundDark: "#05050f",
    backgroundLight: "#1a1a2e",
    textColor: "#00f0ff",
  },
  retro: {
    primaryBlue: "#ff6b6b",
    accentGold: "#ffd93d",
    backgroundDark: "#2c1654",
    backgroundLight: "#6b5b95",
    textColor: "#ffeaa7",
  },
  synthwave: {
    primaryBlue: "#f706cf",
    accentGold: "#fd1d1d",
    backgroundDark: "#120458",
    backgroundLight: "#1f0c4a",
    textColor: "#00d4ff",
  },
  pastel: {
    primaryBlue: "#a8dadc",
    accentGold: "#ffb4a2",
    backgroundDark: "#f8edeb",
    backgroundLight: "#fae1dd",
    textColor: "#6d6875",
  },
  dark: {
    primaryBlue: "#4a4a4a",
    accentGold: "#d4af37",
    backgroundDark: "#0d0d0d",
    backgroundLight: "#1a1a1a",
    textColor: "#ffffff",
  },
  moody: {
    primaryBlue: "#2d3436",
    accentGold: "#636e72",
    backgroundDark: "#0d0d0d",
    backgroundLight: "#1e272e",
    textColor: "#dfe6e9",
  },
  vibrant: {
    primaryBlue: "#6c5ce7",
    accentGold: "#fdcb6e",
    backgroundDark: "#2d3436",
    backgroundLight: "#636e72",
    textColor: "#ffffff",
  },
  warm: {
    primaryBlue: "#e17055",
    accentGold: "#fdcb6e",
    backgroundDark: "#2d1f1f",
    backgroundLight: "#4a3434",
    textColor: "#ffeaa7",
  },
  cool: {
    primaryBlue: "#74b9ff",
    accentGold: "#81ecec",
    backgroundDark: "#0c2461",
    backgroundLight: "#1e3799",
    textColor: "#dff9fb",
  },
  nature: {
    primaryBlue: "#00b894",
    accentGold: "#fdcb6e",
    backgroundDark: "#1e3d2f",
    backgroundLight: "#2d5a4a",
    textColor: "#ffffff",
  },
  fire: {
    primaryBlue: "#e74c3c",
    accentGold: "#f39c12",
    backgroundDark: "#1a0a0a",
    backgroundLight: "#2d1515",
    textColor: "#fff5e6",
  },
  ocean: {
    primaryBlue: "#0984e3",
    accentGold: "#00cec9",
    backgroundDark: "#0a1628",
    backgroundLight: "#152238",
    textColor: "#dfe6e9",
  },
  sunset: {
    primaryBlue: "#fd79a8",
    accentGold: "#fdcb6e",
    backgroundDark: "#2d1f3d",
    backgroundLight: "#4a3060",
    textColor: "#fff5e6",
  },
  minimal: {
    primaryBlue: "#2d3436",
    accentGold: "#636e72",
    backgroundDark: "#ffffff",
    backgroundLight: "#f5f5f5",
    textColor: "#2d3436",
  },
  noir: {
    primaryBlue: "#ffffff",
    accentGold: "#c0c0c0",
    backgroundDark: "#000000",
    backgroundLight: "#1a1a1a",
    textColor: "#ffffff",
  },
  vaporwave: {
    primaryBlue: "#ff71ce",
    accentGold: "#01cdfe",
    backgroundDark: "#1a0533",
    backgroundLight: "#2e0854",
    textColor: "#b967ff",
  },
  glitch: {
    primaryBlue: "#00ff00",
    accentGold: "#ff0000",
    backgroundDark: "#000000",
    backgroundLight: "#111111",
    textColor: "#00ffff",
  },
  comic: {
    primaryBlue: "#e74c3c",
    accentGold: "#f1c40f",
    backgroundDark: "#2c3e50",
    backgroundLight: "#3498db",
    textColor: "#ffffff",
  },
  dreamy: {
    primaryBlue: "#a29bfe",
    accentGold: "#fd79a8",
    backgroundDark: "#2d1f4a",
    backgroundLight: "#3d2d6a",
    textColor: "#dfe6e9",
  },
};

// Animation style mappings
const ANIMATION_KEYWORDS: Record<string, AnimationStyle> = {
  // Energetic
  fast: "bouncy",
  energetic: "bouncy",
  bouncy: "bouncy",
  dynamic: "bouncy",
  hype: "bouncy",
  punchy: "sharp",
  snappy: "sharp",
  quick: "sharp",

  // Smooth
  smooth: "smooth",
  calm: "smooth",
  gentle: "smooth",
  soft: "smooth",
  subtle: "smooth",
  relaxed: "smooth",
  chill: "smooth",

  // Elastic
  elastic: "elastic",
  springy: "elastic",
  wobble: "elastic",
  jiggly: "elastic",

  // Sharp
  sharp: "sharp",
  crisp: "sharp",
  precise: "sharp",
  clean: "sharp",

  // Linear
  linear: "linear",
  constant: "linear",
  steady: "linear",
};

// Font suggestions based on style
const FONT_KEYWORDS: Record<string, { headline: FontFamily; body: FontFamily }> = {
  modern: { headline: "Inter", body: "Inter" },
  bold: { headline: "Bebas Neue", body: "Oswald" },
  elegant: { headline: "Playfair Display", body: "Lato" },
  playful: { headline: "Poppins", body: "Poppins" },
  minimal: { headline: "Montserrat", body: "Raleway" },
  retro: { headline: "Bebas Neue", body: "Oswald" },
  futuristic: { headline: "Oswald", body: "Roboto" },
  classic: { headline: "Playfair Display", body: "Lato" },
  casual: { headline: "Poppins", body: "Open Sans" },
  professional: { headline: "Montserrat", body: "Roboto" },
};

// Text effect keywords
const EFFECT_KEYWORDS = {
  glow: ["glow", "glowing", "neon", "luminous", "bright"],
  stroke: ["stroke", "outline", "bordered", "edged"],
  shadow: ["shadow", "drop shadow", "3d", "depth"],
  gradient: ["gradient", "colorful", "rainbow", "multi-color"],
};

export function parsePromptToConfig(prompt: string): Partial<VideoConfig> {
  const lowerPrompt = prompt.toLowerCase();
  const config: Partial<VideoConfig> = {};

  // Parse colors
  for (const [keyword, palette] of Object.entries(COLOR_PALETTES)) {
    if (lowerPrompt.includes(keyword)) {
      config.colors = palette as VideoConfig['colors'];
      break;
    }
  }

  // Parse specific color mentions
  if (lowerPrompt.includes("pink") || lowerPrompt.includes("magenta")) {
    config.colors = { ...config.colors, primaryBlue: "#ff69b4", accentGold: "#ff1493" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("blue")) {
    config.colors = { ...config.colors, primaryBlue: "#3498db" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("green")) {
    config.colors = { ...config.colors, primaryBlue: "#00b894" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("purple")) {
    config.colors = { ...config.colors, primaryBlue: "#9b59b6" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("red")) {
    config.colors = { ...config.colors, primaryBlue: "#e74c3c" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("orange")) {
    config.colors = { ...config.colors, primaryBlue: "#e67e22", accentGold: "#f39c12" } as VideoConfig['colors'];
  }
  if (lowerPrompt.includes("yellow") || lowerPrompt.includes("gold")) {
    config.colors = { ...config.colors, accentGold: "#f1c40f" } as VideoConfig['colors'];
  }

  // Parse animation style
  for (const [keyword, style] of Object.entries(ANIMATION_KEYWORDS)) {
    if (lowerPrompt.includes(keyword)) {
      config.animation = { style };
      break;
    }
  }

  // Parse fonts
  for (const [keyword, fonts] of Object.entries(FONT_KEYWORDS)) {
    if (lowerPrompt.includes(keyword)) {
      config.typography = {
        headlineFont: fonts.headline,
        headlineFontWeight: "bold",
        bodyFont: fonts.body,
        bodyFontWeight: "semibold",
        brandFont: fonts.headline,
        brandFontWeight: "black",
      };
      break;
    }
  }

  // Parse text effects
  const hasGlow = EFFECT_KEYWORDS.glow.some(kw => lowerPrompt.includes(kw));
  const hasStroke = EFFECT_KEYWORDS.stroke.some(kw => lowerPrompt.includes(kw));
  const hasShadow = EFFECT_KEYWORDS.shadow.some(kw => lowerPrompt.includes(kw));
  const hasGradient = EFFECT_KEYWORDS.gradient.some(kw => lowerPrompt.includes(kw));

  if (hasGlow || hasStroke || hasShadow || hasGradient) {
    const glowColor = config.colors?.accentGold || "#f1c40f";
    const primaryColor = config.colors?.primaryBlue || "#3498db";

    const textEffect = {
      stroke: {
        enabled: hasStroke,
        color: "#000000",
        width: 2,
      },
      shadow: {
        enabled: hasShadow,
        color: "#000000",
        offsetX: 3,
        offsetY: 3,
        blur: 6,
      },
      glow: {
        enabled: hasGlow,
        color: glowColor,
        blur: 20,
      },
      gradient: {
        enabled: hasGradient,
        colorStart: primaryColor,
        colorEnd: glowColor,
        angle: 45,
      },
    };

    config.textEffects = {
      headline: textEffect,
      body: { ...textEffect, glow: { ...textEffect.glow, blur: 10 } },
      brand: textEffect,
    };
  }

  // Parse particle/visual settings
  const isEnergetic = ["energetic", "dynamic", "fast", "hype", "chaotic", "intense"].some(kw => lowerPrompt.includes(kw));
  const isCalm = ["calm", "peaceful", "zen", "minimal", "subtle", "soft"].some(kw => lowerPrompt.includes(kw));
  const hasParticles = ["particles", "sparkles", "dust", "stars", "confetti"].some(kw => lowerPrompt.includes(kw));

  if (isEnergetic || isCalm || hasParticles) {
    config.visual = {
      dustParticleCount: isEnergetic ? 50 : isCalm ? 15 : 30,
      deviceSize: 180,
      sparkleCount: isEnergetic ? 20 : isCalm ? 6 : 12,
      showSparkles: hasParticles || isEnergetic,
      showParticles: true,
      particlePhysics: {
        gravity: isCalm ? 0.05 : 0.2,
        windSpeed: isEnergetic ? 0.3 : 0.1,
        turbulence: isEnergetic ? 0.6 : isCalm ? 0.1 : 0.3,
        fadeIn: true,
        fadeOut: true,
      },
    };
  }

  // Parse timing hints
  const isFast = ["fast", "quick", "short", "snappy"].some(kw => lowerPrompt.includes(kw));
  const isSlow = ["slow", "long", "extended", "gradual"].some(kw => lowerPrompt.includes(kw));

  if (isFast || isSlow) {
    config.timing = {
      scene1Duration: isFast ? 60 : isSlow ? 120 : 90,
      scene1Enabled: true,
      scene2Duration: isFast ? 150 : isSlow ? 270 : 210,
      scene2Enabled: true,
      scene3Duration: isFast ? 90 : isSlow ? 180 : 150,
      scene3Enabled: true,
      wordFlashSpeed: isFast ? 10 : isSlow ? 20 : 15,
      animationSpeed: isFast ? 1.5 : isSlow ? 0.7 : 1,
    };
  }

  // Parse transition style
  const hasDramatic = ["dramatic", "epic", "cinematic", "intense"].some(kw => lowerPrompt.includes(kw));
  const hasSmooth = ["smooth", "flowing", "seamless"].some(kw => lowerPrompt.includes(kw));

  if (hasDramatic) {
    config.transitions = {
      scene1to2: "zoom",
      scene2to3: "zoom",
    };
  } else if (hasSmooth) {
    config.transitions = {
      scene1to2: "fade",
      scene2to3: "fade",
    };
  }

  return config;
}

// Helper to get suggested text based on vibe
export function getSuggestedText(prompt: string): Partial<VideoConfig['text']> {
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes("meme") || lowerPrompt.includes("funny")) {
    return {
      headline: "Wait...",
      cleaningWords: ["BRUH", "YEET", "VIBES", "MOOD", "SLAY"],
      brandName: "LOL",
      tagline: "It hits different",
    };
  }

  if (lowerPrompt.includes("epic") || lowerPrompt.includes("dramatic") || lowerPrompt.includes("trailer")) {
    return {
      headline: "COMING SOON",
      cleaningWords: ["POWER", "GLORY", "DESTINY", "LEGEND", "RISE"],
      brandName: "THE EPIC",
      tagline: "A new era begins",
    };
  }

  if (lowerPrompt.includes("chill") || lowerPrompt.includes("calm") || lowerPrompt.includes("lofi")) {
    return {
      headline: "Relax",
      cleaningWords: ["BREATHE", "FLOW", "PEACE", "DREAM", "REST"],
      brandName: "Serenity",
      tagline: "Find your calm",
    };
  }

  if (lowerPrompt.includes("hype") || lowerPrompt.includes("energy") || lowerPrompt.includes("party")) {
    return {
      headline: "LET'S GO!",
      cleaningWords: ["HYPE", "FIRE", "EPIC", "BOOM", "NOW"],
      brandName: "ENERGY",
      tagline: "Turn it up",
    };
  }

  return {};
}
