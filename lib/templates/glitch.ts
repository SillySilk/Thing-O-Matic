import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Glitch: Digital distortion, corrupted data aesthetic
export const glitchTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "sharp",
  },
  typography: {
    headlineFont: "Oswald",
    headlineFontWeight: "black",
    bodyFont: "Roboto",
    bodyFontWeight: "bold",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: true, color: "#ff0040", width: 2 },
      shadow: { enabled: true, color: "#00ffff", offsetX: -4, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: true, color: "#00ffff", width: 1 },
      shadow: { enabled: true, color: "#ff0040", offsetX: 3, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#00ff00", width: 2 },
      shadow: { enabled: true, color: "#ff0040", offsetX: -5, offsetY: 2, blur: 0 },
      glow: { enabled: true, color: "#00ffff", blur: 15 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "ERR0R_",
    headlineAlignment: "center",
    cleaningWords: ["CORRUPT", "BREAK", "CRASH", "GLITCH", "HACK"],
    wordsAlignment: "center",
    brandName: "SYS.FAIL",
    brandAlignment: "center",
    tagline: "Reality.exe has stopped working",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#00ffff",
    accentGold: "#ff0040",
    backgroundDark: "#0a0a0a",
    backgroundLight: "#1a0a1a",
    textColor: "#00ff00",
  },
  backgrounds: {
    scene1Pattern: "grid",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 45,
    scene1Enabled: true,
    scene2Duration: 120,
    scene2Enabled: true,
    scene3Duration: 75,
    scene3Enabled: true,
    wordFlashSpeed: 5,
    animationSpeed: 2.0,
  },
  visual: {
    dustParticleCount: 60,
    deviceSize: 170,
    sparkleCount: 25,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0,
      windSpeed: 0.5,
      turbulence: 1.0,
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
    musicVolume: 0.8,
    musicStartFrom: 0,
    fadeInDuration: 0,
    fadeOutDuration: 5,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "flip", exit: "scaleDown", entranceDuration: 6 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideLeft", exit: "slideRight", entranceDuration: 4 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none", entranceDuration: 8 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "typewriter", exit: "fade", stagger: 2 },
  },
};
