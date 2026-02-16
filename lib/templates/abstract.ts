import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Abstract Art: Bold shapes, vibrant colors, artistic expression
export const abstractTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "elastic",
  },
  typography: {
    headlineFont: "Bebas Neue",
    headlineFontWeight: "black",
    bodyFont: "Oswald",
    bodyFontWeight: "bold",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: true, color: "#1a1a2e", width: 3 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: true, colorStart: "#ff6b6b", colorEnd: "#4ecdc4", angle: 45 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#ffe66d", blur: 15 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#1a1a2e", width: 4 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: true, colorStart: "#4ecdc4", colorEnd: "#ff6b6b", angle: 135 },
    },
  },
  text: {
    headline: "CREATE",
    headlineAlignment: "center",
    cleaningWords: ["FORM", "COLOR", "SHAPE", "LINE", "BOLD"],
    wordsAlignment: "center",
    brandName: "ARTFORM",
    brandAlignment: "center",
    tagline: "Expression without limits.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#4ecdc4",
    accentGold: "#ff6b6b",
    backgroundDark: "#1a1a2e",
    backgroundLight: "#2d2d4a",
    textColor: "#ffe66d",
  },
  backgrounds: {
    scene1Pattern: "solid",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 75,
    scene1Enabled: true,
    scene2Duration: 180,
    scene2Enabled: true,
    scene3Duration: 105,
    scene3Enabled: true,
    wordFlashSpeed: 12,
    animationSpeed: 1.2,
  },
  visual: {
    dustParticleCount: 35,
    deviceSize: 190,
    sparkleCount: 12,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0,
      windSpeed: 0.25,
      turbulence: 0.6,
      fadeIn: true,
      fadeOut: true,
    },
  },
  transitions: {
    scene1to2: "zoom",
    scene2to3: "slide",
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
    fadeInDuration: 15,
    fadeOutDuration: 15,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "rotate", exit: "scaleDown" },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "flip", exit: "none", entranceDuration: 20 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
