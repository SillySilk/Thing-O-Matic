import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Minimalist: Clean, simple, less is more
export const minimalistTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Montserrat",
    headlineFontWeight: "normal",
    bodyFont: "Open Sans",
    bodyFontWeight: "normal",
    brandFont: "Montserrat",
    brandFontWeight: "medium",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "simple.",
    headlineAlignment: "center",
    cleaningWords: ["CLEAN", "PURE", "CALM", "LESS", "SPACE"],
    wordsAlignment: "center",
    brandName: "minimal",
    brandAlignment: "center",
    tagline: "Less is more.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#2c2c2c",
    accentGold: "#666666",
    backgroundDark: "#ffffff",
    backgroundLight: "#f5f5f5",
    textColor: "#2c2c2c",
  },
  backgrounds: {
    scene1Pattern: "solid",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 90,
    scene1Enabled: true,
    scene2Duration: 180,
    scene2Enabled: true,
    scene3Duration: 120,
    scene3Enabled: true,
    wordFlashSpeed: 20,
    animationSpeed: 0.8,
  },
  visual: {
    dustParticleCount: 0,
    deviceSize: 140,
    sparkleCount: 0,
    showSparkles: false,
    showParticles: false,
    particlePhysics: {
      gravity: 0,
      windSpeed: 0,
      turbulence: 0,
      fadeIn: false,
      fadeOut: false,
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
    musicVolume: 0.3,
    musicStartFrom: 0,
    fadeInDuration: 30,
    fadeOutDuration: 30,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 30 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 25 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "none", entranceDuration: 35 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 25 },
  },
};
