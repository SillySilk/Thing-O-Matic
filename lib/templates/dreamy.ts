import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Dreamy/Ethereal: Soft, mystical, otherworldly
export const dreamyTemplate: VideoConfig = {
  format: {
    aspectRatio: "9:16",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "normal",
    bodyFont: "Raleway",
    bodyFontWeight: "normal",
    brandFont: "Playfair Display",
    brandFontWeight: "medium",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#e8b4f8", blur: 30 },
      gradient: { enabled: true, colorStart: "#e8b4f8", colorEnd: "#a8d8f0", angle: 135 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#a8d8f0", blur: 20 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#ffd4e8", blur: 35 },
      gradient: { enabled: true, colorStart: "#ffd4e8", colorEnd: "#e8b4f8", angle: 90 },
    },
  },
  text: {
    headline: "drift away",
    headlineAlignment: "center",
    cleaningWords: ["FLOAT", "DREAM", "CLOUD", "SOFT", "PEACE"],
    wordsAlignment: "center",
    brandName: "ethereal",
    brandAlignment: "center",
    tagline: "Where dreams take flight.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#a8d8f0",
    accentGold: "#ffd4e8",
    backgroundDark: "#1a1a2e",
    backgroundLight: "#2d2d4a",
    textColor: "#e8b4f8",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 150,
    scene1Enabled: true,
    scene2Duration: 300,
    scene2Enabled: true,
    scene3Duration: 200,
    scene3Enabled: true,
    wordFlashSpeed: 30,
    animationSpeed: 0.5,
  },
  visual: {
    dustParticleCount: 40,
    deviceSize: 150,
    sparkleCount: 18,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.02,
      windSpeed: 0.03,
      turbulence: 0.15,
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
    musicVolume: 0.35,
    musicStartFrom: 0,
    fadeInDuration: 60,
    fadeOutDuration: 60,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "blur", entranceDuration: 45 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 35 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none", entranceDuration: 40 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 30 },
  },
};
