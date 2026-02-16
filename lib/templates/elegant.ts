import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Elegant style: Deep purples and golds, graceful animations
export const elegantTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "elastic",
  },
  typography: {
    headlineFont: "Playfair Display",
    headlineFontWeight: "bold",
    bodyFont: "Montserrat",
    bodyFontWeight: "semibold",
    brandFont: "Playfair Display",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: DEFAULT_TEXT_EFFECTS,
    body: DEFAULT_TEXT_EFFECTS,
    brand: { ...DEFAULT_TEXT_EFFECTS, gradient: { enabled: true, colorStart: "#6366F1", colorEnd: "#F59E0B", angle: 135 } },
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
    primaryBlue: "#6366F1",
    accentGold: "#F59E0B",
    backgroundDark: "#0f172a",
    backgroundLight: "#fefce8",
    textColor: "#4F46E5",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "noise",
  },
  timing: {
    scene1Duration: 105,
    scene1Enabled: true,
    scene2Duration: 225,
    scene2Enabled: true,
    scene3Duration: 165,
    scene3Enabled: true,
    wordFlashSpeed: 18,
    animationSpeed: 0.7,
  },
  visual: {
    dustParticleCount: 25,
    deviceSize: 200,
    sparkleCount: 16,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.15,
      windSpeed: 0.08,
      turbulence: 0.25,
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
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "fade", entranceDuration: 25 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "fade" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "none", entranceDuration: 30 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade", entranceDuration: 20 },
  },
};
