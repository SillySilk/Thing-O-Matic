import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Comic Book: Bold halftones, POW! ZAP! action style
export const comicTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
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
      stroke: { enabled: true, color: "#000000", width: 5 },
      shadow: { enabled: true, color: "#000000", offsetX: 5, offsetY: 5, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: true, color: "#000000", width: 4 },
      shadow: { enabled: true, color: "#000000", offsetX: 4, offsetY: 4, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#000000", width: 6 },
      shadow: { enabled: true, color: "#000000", offsetX: 6, offsetY: 6, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "POW!",
    headlineAlignment: "center",
    cleaningWords: ["BAM!", "WHAM!", "ZAP!", "BOOM!", "KAPOW!"],
    wordsAlignment: "center",
    brandName: "HERO TIME",
    brandAlignment: "center",
    tagline: "Every panel tells a story.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#ff3b3b",
    accentGold: "#ffeb3b",
    backgroundDark: "#1a237e",
    backgroundLight: "#3949ab",
    textColor: "#ffeb3b",
  },
  backgrounds: {
    scene1Pattern: "grid",
    scene3Pattern: "stripes",
  },
  timing: {
    scene1Duration: 45,
    scene1Enabled: true,
    scene2Duration: 120,
    scene2Enabled: true,
    scene3Duration: 75,
    scene3Enabled: true,
    wordFlashSpeed: 6,
    animationSpeed: 1.6,
  },
  visual: {
    dustParticleCount: 30,
    deviceSize: 200,
    sparkleCount: 15,
    showSparkles: true,
    showParticles: false,
    particlePhysics: {
      gravity: 0.4,
      windSpeed: 0,
      turbulence: 0.2,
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
    musicVolume: 0.7,
    musicStartFrom: 0,
    fadeInDuration: 5,
    fadeOutDuration: 5,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "scaleDown", entranceDuration: 8 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "scaleDown", entranceDuration: 5 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "none", entranceDuration: 12 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "fade" },
  },
};
