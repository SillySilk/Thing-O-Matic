import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Retro/Synthwave: 80s nostalgia with pink and purple
export const retroWaveTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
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
      stroke: { enabled: true, color: "#ff1493", width: 3 },
      shadow: { enabled: true, color: "#00d4ff", offsetX: 4, offsetY: 4, blur: 0 },
      glow: { enabled: true, color: "#ff1493", blur: 15 },
      gradient: { enabled: false, colorStart: "#ff1493", colorEnd: "#00d4ff", angle: 45 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#ff1493", offsetX: 3, offsetY: 3, blur: 0 },
      glow: { enabled: true, color: "#00d4ff", blur: 10 },
      gradient: { enabled: false, colorStart: "#ff1493", colorEnd: "#00d4ff", angle: 45 },
    },
    brand: {
      stroke: { enabled: true, color: "#00d4ff", width: 2 },
      shadow: { enabled: true, color: "#ff1493", offsetX: 5, offsetY: 5, blur: 0 },
      glow: { enabled: true, color: "#ff1493", blur: 20 },
      gradient: { enabled: false, colorStart: "#ff1493", colorEnd: "#00d4ff", angle: 45 },
    },
  },
  text: {
    headline: "REWIND",
    headlineAlignment: "center",
    cleaningWords: ["RADICAL", "TUBULAR", "GNARLY", "BODACIOUS", "TOTALLY"],
    wordsAlignment: "center",
    brandName: "RETRO WAVE",
    brandAlignment: "center",
    tagline: "Back to the future.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#f706cf",
    accentGold: "#fd1d1d",
    backgroundDark: "#120458",
    backgroundLight: "#1f0c4a",
    textColor: "#00d4ff",
  },
  backgrounds: {
    scene1Pattern: "stripes",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 90,
    scene1Enabled: true,
    scene2Duration: 200,
    scene2Enabled: true,
    scene3Duration: 140,
    scene3Enabled: true,
    wordFlashSpeed: 12,
    animationSpeed: 1.1,
  },
  visual: {
    dustParticleCount: 35,
    deviceSize: 190,
    sparkleCount: 15,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.1,
      windSpeed: 0.15,
      turbulence: 0.4,
      fadeIn: true,
      fadeOut: true,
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
    musicVolume: 0.6,
    musicStartFrom: 0,
    fadeInDuration: 15,
    fadeOutDuration: 15,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "scaleDown" },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "rotate", exit: "none", entranceDuration: 20 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
