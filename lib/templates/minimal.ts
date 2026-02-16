import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Minimal style: Black and white, subtle animations
export const minimalTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "linear",
  },
  typography: {
    headlineFont: "Roboto",
    headlineFontWeight: "normal",
    bodyFont: "Roboto",
    bodyFontWeight: "medium",
    brandFont: "Roboto",
    brandFontWeight: "bold",
  },
  textEffects: {
    headline: DEFAULT_TEXT_EFFECTS,
    body: DEFAULT_TEXT_EFFECTS,
    brand: DEFAULT_TEXT_EFFECTS,
  },
  text: {
    headline: "Problem?",
    headlineAlignment: "center",
    cleaningWords: ["ACTION", "SOLUTION", "RESULT", "IMPACT", "SUCCESS"],
    wordsAlignment: "center",
    brandName: "Your Brand",
    brandAlignment: "center",
    tagline: "Your tagline here.",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#000000",
    accentGold: "#D4D4D4",
    backgroundDark: "#18181b",
    backgroundLight: "#ffffff",
    textColor: "#000000",
  },
  backgrounds: {
    scene1Pattern: "solid",
    scene3Pattern: "grid",
  },
  timing: {
    scene1Duration: 90,
    scene1Enabled: true,
    scene2Duration: 210,
    scene2Enabled: true,
    scene3Duration: 150,
    scene3Enabled: true,
    wordFlashSpeed: 15,
    animationSpeed: 1.2,
  },
  visual: {
    dustParticleCount: 15,
    deviceSize: 160,
    sparkleCount: 8,
    showSparkles: false,
    showParticles: true,
    particlePhysics: {
      gravity: 0.05,
      windSpeed: 0,
      turbulence: 0.1,
      fadeIn: true,
      fadeOut: true,
    },
  },
  transitions: {
    scene1to2: "none",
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
    fadeInDuration: 20,
    fadeOutDuration: 20,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade", entranceDuration: 25 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "none", entranceDuration: 30 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade" },
  },
};
