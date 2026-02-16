import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Hype/Energy: Maximum intensity, bold, in-your-face
export const hypeTemplate: VideoConfig = {
  format: {
    aspectRatio: "9:16",
  },
  animation: {
    style: "bouncy",
  },
  typography: {
    headlineFont: "Bebas Neue",
    headlineFontWeight: "black",
    bodyFont: "Oswald",
    bodyFontWeight: "black",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: true, color: "#000000", width: 4 },
      shadow: { enabled: true, color: "#ff0000", offsetX: 4, offsetY: 4, blur: 0 },
      glow: { enabled: true, color: "#ffff00", blur: 20 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: true, color: "#000000", width: 3 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#ff0000", blur: 15 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#000000", width: 5 },
      shadow: { enabled: true, color: "#ff0000", offsetX: 6, offsetY: 6, blur: 0 },
      glow: { enabled: true, color: "#ffff00", blur: 30 },
      gradient: { enabled: true, colorStart: "#ff0000", colorEnd: "#ffff00", angle: 45 },
    },
  },
  text: {
    headline: "LET'S GO!!!",
    headlineAlignment: "center",
    cleaningWords: ["HYPE", "FIRE", "MAX", "FULL", "SEND"],
    wordsAlignment: "center",
    brandName: "MAXIMUM",
    brandAlignment: "center",
    tagline: "No limits. Full throttle.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#ff0000",
    accentGold: "#ffff00",
    backgroundDark: "#0a0a0a",
    backgroundLight: "#1a0a0a",
    textColor: "#ffffff",
  },
  backgrounds: {
    scene1Pattern: "stripes",
    scene3Pattern: "stripes",
  },
  timing: {
    scene1Duration: 30,
    scene1Enabled: true,
    scene2Duration: 90,
    scene2Enabled: true,
    scene3Duration: 60,
    scene3Enabled: true,
    wordFlashSpeed: 4,
    animationSpeed: 2.0,
  },
  visual: {
    dustParticleCount: 70,
    deviceSize: 220,
    sparkleCount: 30,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.2,
      windSpeed: 0.5,
      turbulence: 0.8,
      fadeIn: false,
      fadeOut: false,
    },
  },
  transitions: {
    scene1to2: "zoom",
    scene2to3: "zoom",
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
    musicVolume: 0.9,
    musicStartFrom: 0,
    fadeInDuration: 0,
    fadeOutDuration: 3,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none", entranceDuration: 5 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "scaleDown", entranceDuration: 3 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "none", entranceDuration: 8 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "none" },
  },
};
