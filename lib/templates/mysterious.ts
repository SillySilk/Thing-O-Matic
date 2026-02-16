import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Mysterious: Dark, intriguing, secrets and shadows
export const mysteriousTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "medium",
    bodyFont: "Raleway",
    bodyFontWeight: "normal",
    brandFont: "Playfair Display",
    brandFontWeight: "bold",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#1a0a2e", offsetX: 4, offsetY: 4, blur: 10 },
      glow: { enabled: true, color: "#6b3fa0", blur: 25 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#0a0a1a", offsetX: 2, offsetY: 2, blur: 6 },
      glow: { enabled: true, color: "#4a2c7a", blur: 15 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#1a0a2e", offsetX: 6, offsetY: 6, blur: 15 },
      glow: { enabled: true, color: "#8b5cf6", blur: 30 },
      gradient: { enabled: true, colorStart: "#6b3fa0", colorEnd: "#8b5cf6", angle: 135 },
    },
  },
  text: {
    headline: "What lies beneath?",
    headlineAlignment: "center",
    cleaningWords: ["HIDDEN", "SECRET", "DARK", "VEIL", "UNKNOWN"],
    wordsAlignment: "center",
    brandName: "ENIGMA",
    brandAlignment: "center",
    tagline: "The truth hides in shadows.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#6b3fa0",
    accentGold: "#8b5cf6",
    backgroundDark: "#0a0a1a",
    backgroundLight: "#1a0a2e",
    textColor: "#c4b5fd",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 120,
    scene1Enabled: true,
    scene2Duration: 240,
    scene2Enabled: true,
    scene3Duration: 150,
    scene3Enabled: true,
    wordFlashSpeed: 18,
    animationSpeed: 0.7,
  },
  visual: {
    dustParticleCount: 40,
    deviceSize: 170,
    sparkleCount: 10,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.05,
      windSpeed: 0.08,
      turbulence: 0.2,
      fadeIn: true,
      fadeOut: true,
    },
  },
  transitions: {
    scene1to2: "fade",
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
    musicVolume: 0.45,
    musicStartFrom: 0,
    fadeInDuration: 40,
    fadeOutDuration: 40,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "fade", entranceDuration: 35 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "blur", entranceDuration: 25 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none", entranceDuration: 30 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 25 },
  },
};
