import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Film Noir: Black and white, dramatic shadows, mystery
export const filmNoirTemplate: VideoConfig = {
  format: {
    aspectRatio: "16:9",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "bold",
    bodyFont: "Raleway",
    bodyFontWeight: "medium",
    brandFont: "Playfair Display",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#000000", offsetX: 6, offsetY: 6, blur: 12 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#000000", offsetX: 4, offsetY: 4, blur: 8 },
      glow: { enabled: false, color: "#ffffff", blur: 0 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#000000", offsetX: 8, offsetY: 8, blur: 15 },
      glow: { enabled: true, color: "#ffffff", blur: 8 },
      gradient: { enabled: false, colorStart: "#ffffff", colorEnd: "#ffffff", angle: 0 },
    },
  },
  text: {
    headline: "The Night",
    headlineAlignment: "center",
    cleaningWords: ["SHADOW", "CRIME", "DARK", "RAIN", "SMOKE"],
    wordsAlignment: "center",
    brandName: "AFTER DARK",
    brandAlignment: "center",
    tagline: "Some secrets never sleep.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#8a8a8a",
    accentGold: "#ffffff",
    backgroundDark: "#0a0a0a",
    backgroundLight: "#1a1a1a",
    textColor: "#e0e0e0",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 120,
    scene1Enabled: true,
    scene2Duration: 240,
    scene2Enabled: true,
    scene3Duration: 150,
    scene3Enabled: true,
    wordFlashSpeed: 20,
    animationSpeed: 0.7,
  },
  visual: {
    dustParticleCount: 50,
    deviceSize: 180,
    sparkleCount: 0,
    showSparkles: false,
    showParticles: true,
    particlePhysics: {
      gravity: 0.1,
      windSpeed: 0.15,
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
    musicVolume: 0.5,
    musicStartFrom: 0,
    fadeInDuration: 30,
    fadeOutDuration: 30,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "fade", entranceDuration: 35 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 25 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none", entranceDuration: 30 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "typewriter", exit: "fade", stagger: 3 },
  },
};
