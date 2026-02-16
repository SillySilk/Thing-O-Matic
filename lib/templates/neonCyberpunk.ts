import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Neon Cyberpunk: Electric colors with futuristic vibes
export const neonCyberpunkTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "sharp",
  },
  typography: {
    headlineFont: "Oswald",
    headlineFontWeight: "bold",
    bodyFont: "Roboto",
    bodyFontWeight: "bold",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: true, color: "#ff00ff", width: 2 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#00ffff", blur: 25 },
      gradient: { enabled: false, colorStart: "#00ffff", colorEnd: "#ff00ff", angle: 45 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#00ffff", blur: 15 },
      gradient: { enabled: false, colorStart: "#00ffff", colorEnd: "#ff00ff", angle: 45 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#ff00ff", blur: 20 },
      gradient: { enabled: true, colorStart: "#00ffff", colorEnd: "#ff00ff", angle: 90 },
    },
  },
  text: {
    headline: "LOADING...",
    headlineAlignment: "center",
    cleaningWords: ["HACK", "SYNC", "BOOT", "GRID", "NEON"],
    wordsAlignment: "center",
    brandName: "CYBER//WAVE",
    brandAlignment: "center",
    tagline: "Jack into the future.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#00ffff",
    accentGold: "#ff00ff",
    backgroundDark: "#0a0a1a",
    backgroundLight: "#1a1a2e",
    textColor: "#00ffff",
  },
  backgrounds: {
    scene1Pattern: "grid",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 75,
    scene1Enabled: true,
    scene2Duration: 180,
    scene2Enabled: true,
    scene3Duration: 120,
    scene3Enabled: true,
    wordFlashSpeed: 10,
    animationSpeed: 1.3,
  },
  visual: {
    dustParticleCount: 50,
    deviceSize: 180,
    sparkleCount: 20,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0,
      windSpeed: 0.2,
      turbulence: 0.5,
      fadeIn: false,
      fadeOut: false,
    },
  },
  transitions: {
    scene1to2: "slide",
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
    musicVolume: 0.7,
    musicStartFrom: 0,
    fadeInDuration: 10,
    fadeOutDuration: 10,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "flip", exit: "fade", entranceDuration: 12 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideLeft", exit: "slideRight", stagger: 0 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none" },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "typewriter", exit: "fade", stagger: 3 },
  },
};
