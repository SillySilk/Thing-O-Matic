import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Lofi/Chill: Warm, cozy, relaxing vibes
export const lofiTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "medium",
    bodyFont: "Open Sans",
    bodyFontWeight: "normal",
    brandFont: "Playfair Display",
    brandFontWeight: "bold",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#8b6914", offsetX: 2, offsetY: 2, blur: 4 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#5c4a1f", offsetX: 1, offsetY: 1, blur: 3 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#3d2914", offsetX: 3, offsetY: 3, blur: 6 },
      glow: { enabled: true, color: "#ffd93d", blur: 10 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "relax",
    headlineAlignment: "center",
    cleaningWords: ["CHILL", "VIBE", "COZY", "WARM", "DREAM"],
    wordsAlignment: "center",
    brandName: "lo-fi beats",
    brandAlignment: "center",
    tagline: "Study. Relax. Repeat.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#e8b86d",
    accentGold: "#ffd93d",
    backgroundDark: "#2c1810",
    backgroundLight: "#3d2914",
    textColor: "#f5e6d3",
  },
  backgrounds: {
    scene1Pattern: "solid",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 120,
    scene1Enabled: true,
    scene2Duration: 240,
    scene2Enabled: true,
    scene3Duration: 180,
    scene3Enabled: true,
    wordFlashSpeed: 25,
    animationSpeed: 0.6,
  },
  visual: {
    dustParticleCount: 25,
    deviceSize: 160,
    sparkleCount: 8,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.02,
      windSpeed: 0.05,
      turbulence: 0.1,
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
    musicVolume: 0.4,
    musicStartFrom: 0,
    fadeInDuration: 45,
    fadeOutDuration: 45,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 40 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 30 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "none", entranceDuration: 35 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "typewriter", exit: "fade", stagger: 3 },
  },
};
