import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Playful style: Vibrant purples and yellows, bouncy animations
export const playfulTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "bouncy",
  },
  typography: {
    headlineFont: "Poppins",
    headlineFontWeight: "bold",
    bodyFont: "Poppins",
    bodyFontWeight: "semibold",
    brandFont: "Poppins",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: { ...DEFAULT_TEXT_EFFECTS, glow: { enabled: true, color: "#FBBF24", blur: 20 } },
    body: DEFAULT_TEXT_EFFECTS,
    brand: { ...DEFAULT_TEXT_EFFECTS, glow: { enabled: true, color: "#7C3AED", blur: 15 } },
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
    primaryBlue: "#8B5CF6",
    accentGold: "#FBBF24",
    backgroundDark: "#4C1D95",
    backgroundLight: "#FAF5FF",
    textColor: "#7C3AED",
  },
  backgrounds: {
    scene1Pattern: "grid",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 105,
    scene1Enabled: true,
    scene2Duration: 225,
    scene2Enabled: true,
    scene3Duration: 165,
    scene3Enabled: true,
    wordFlashSpeed: 18,
    animationSpeed: 0.8,
  },
  visual: {
    dustParticleCount: 45,
    deviceSize: 190,
    sparkleCount: 18,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.1,
      windSpeed: 0.15,
      turbulence: 0.6,
      fadeIn: true,
      fadeOut: true,
    },
  },
  transitions: {
    scene1to2: "slide",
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
    musicVolume: 0.5,
    musicStartFrom: 0,
    fadeInDuration: 15,
    fadeOutDuration: 15,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "elastic", exit: "bounce" },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "scaleDown" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "rotate", exit: "none", entranceDuration: 20 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "fade" },
  },
};
