import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Meme style: Bold, funny, internet culture vibes
export const memeTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "bouncy",
  },
  typography: {
    headlineFont: "Bebas Neue",
    headlineFontWeight: "black",
    bodyFont: "Bebas Neue",
    bodyFontWeight: "black",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: true, color: "#000000", width: 4 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: true, color: "#000000", width: 3 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: true, color: "#000000", width: 4 },
      shadow: { enabled: false, color: "#000000", offsetX: 0, offsetY: 0, blur: 0 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "POV:",
    headlineAlignment: "center",
    cleaningWords: ["BRUH", "YEET", "SHEESH", "NO CAP", "FR FR"],
    wordsAlignment: "center",
    brandName: "IT HITS DIFFERENT",
    brandAlignment: "center",
    tagline: "And that's on periodt.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#ffffff",
    accentGold: "#ffff00",
    backgroundDark: "#1a1a1a",
    backgroundLight: "#ffffff",
    textColor: "#ffffff",
  },
  backgrounds: {
    scene1Pattern: "solid",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 45,
    scene1Enabled: true,
    scene2Duration: 120,
    scene2Enabled: true,
    scene3Duration: 75,
    scene3Enabled: true,
    wordFlashSpeed: 8,
    animationSpeed: 1.5,
  },
  visual: {
    dustParticleCount: 20,
    deviceSize: 200,
    sparkleCount: 10,
    showSparkles: false,
    showParticles: false,
    particlePhysics: {
      gravity: 0.3,
      windSpeed: 0.2,
      turbulence: 0.6,
      fadeIn: false,
      fadeOut: false,
    },
  },
  transitions: {
    scene1to2: "none",
    scene2to3: "none",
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
    fadeInDuration: 5,
    fadeOutDuration: 5,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "none", entranceDuration: 8 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "scaleDown", entranceDuration: 6 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none", entranceDuration: 10 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "none" },
  },
};
