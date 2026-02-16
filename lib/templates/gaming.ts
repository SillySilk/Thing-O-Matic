import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Gaming/Streamer: High energy, bold, esports vibes
export const gamingTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
  },
  animation: {
    style: "bouncy",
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
      stroke: { enabled: true, color: "#000000", width: 3 },
      shadow: { enabled: true, color: "#9146ff", offsetX: 4, offsetY: 4, blur: 0 },
      glow: { enabled: true, color: "#00ff88", blur: 20 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: true, color: "#000000", width: 2 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: true, color: "#9146ff", blur: 12 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#000000", width: 4 },
      shadow: { enabled: true, color: "#00ff88", offsetX: 5, offsetY: 5, blur: 0 },
      glow: { enabled: true, color: "#9146ff", blur: 25 },
      gradient: { enabled: true, colorStart: "#9146ff", colorEnd: "#00ff88", angle: 45 },
    },
  },
  text: {
    headline: "LIVE NOW",
    headlineAlignment: "center",
    cleaningWords: ["CLUTCH", "GG", "EPIC", "WIN", "HYPE"],
    wordsAlignment: "center",
    brandName: "PLAYER ONE",
    brandAlignment: "center",
    tagline: "Ready. Set. Dominate.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#9146ff",
    accentGold: "#00ff88",
    backgroundDark: "#0e0e10",
    backgroundLight: "#18181b",
    textColor: "#ffffff",
  },
  backgrounds: {
    scene1Pattern: "stripes",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 60,
    scene1Enabled: true,
    scene2Duration: 150,
    scene2Enabled: true,
    scene3Duration: 90,
    scene3Enabled: true,
    wordFlashSpeed: 8,
    animationSpeed: 1.4,
  },
  visual: {
    dustParticleCount: 45,
    deviceSize: 200,
    sparkleCount: 20,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.1,
      windSpeed: 0.3,
      turbulence: 0.5,
      fadeIn: false,
      fadeOut: false,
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
    musicVolume: 0.75,
    musicStartFrom: 0,
    fadeInDuration: 5,
    fadeOutDuration: 10,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "scaleDown", entranceDuration: 10 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "fade", entranceDuration: 8 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none", entranceDuration: 12 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
