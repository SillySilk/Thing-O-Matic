import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Modern style: Clean blues and whites, smooth animations
export const modernTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Inter",
    headlineFontWeight: "bold",
    bodyFont: "Inter",
    bodyFontWeight: "semibold",
    brandFont: "Inter",
    brandFontWeight: "black",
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
    primaryBlue: "#007AFF",
    accentGold: "#FFD700",
    backgroundDark: "#1e293b",
    backgroundLight: "#ffffff",
    textColor: "#2563eb",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "solid",
  },
  timing: {
    scene1Duration: 90,
    scene1Enabled: true,
    scene2Duration: 210,
    scene2Enabled: true,
    scene3Duration: 150,
    scene3Enabled: true,
    wordFlashSpeed: 15,
    animationSpeed: 1,
  },
  visual: {
    dustParticleCount: 30,
    deviceSize: 180,
    sparkleCount: 12,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.1,
      windSpeed: 0.05,
      turbulence: 0.2,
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
    fadeInDuration: 15,
    fadeOutDuration: 15,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade" },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none" },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
