import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Cinematic style: Dark dramatic tones with epic feel
export const cinematicTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "bold",
    bodyFont: "Oswald",
    bodyFontWeight: "semibold",
    brandFont: "Playfair Display",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      ...DEFAULT_TEXT_EFFECTS,
      shadow: { enabled: true, color: "#000000", offsetX: 4, offsetY: 4, blur: 8 },
    },
    body: {
      ...DEFAULT_TEXT_EFFECTS,
      shadow: { enabled: true, color: "#000000", offsetX: 2, offsetY: 2, blur: 6 },
    },
    brand: {
      ...DEFAULT_TEXT_EFFECTS,
      glow: { enabled: true, color: "#d4af37", blur: 15 },
    },
  },
  text: {
    headline: "COMING SOON",
    headlineAlignment: "center",
    cleaningWords: ["EPIC", "LEGEND", "RISE", "POWER", "DESTINY"],
    wordsAlignment: "center",
    brandName: "THE EPIC",
    brandAlignment: "center",
    tagline: "A new era begins.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#d4af37",
    accentGold: "#ffd700",
    backgroundDark: "#0a0a0a",
    backgroundLight: "#1a1a1a",
    textColor: "#ffffff",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 120,
    scene1Enabled: true,
    scene2Duration: 240,
    scene2Enabled: true,
    scene3Duration: 180,
    scene3Enabled: true,
    wordFlashSpeed: 20,
    animationSpeed: 0.8,
  },
  visual: {
    dustParticleCount: 40,
    deviceSize: 200,
    sparkleCount: 16,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.15,
      windSpeed: 0.05,
      turbulence: 0.15,
      fadeIn: true,
      fadeOut: true,
    },
  },
  transitions: {
    scene1to2: "zoom",
    scene2to3: "fade",
  },
  assets: {
    logoUrl: null,
    scene1BackgroundUrl: null,
    scene3BackgroundUrl: null,
    scene1VideoUrl: null,
    scene2VideoUrl: null,
    scene3VideoUrl: null,
  },
  audio: {
    backgroundMusicUrl: null,
    musicVolume: 0.6,
    musicStartFrom: 0,
    fadeInDuration: 30,
    fadeOutDuration: 30,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "fade", entranceDuration: 30 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none", entranceDuration: 25 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
