import { VideoConfig, DEFAULT_TEXT_EFFECTS, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Bold style: Energetic reds and oranges, snappy animations
export const boldTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "sharp",
  },
  typography: {
    headlineFont: "Bebas Neue",
    headlineFontWeight: "bold",
    bodyFont: "Oswald",
    bodyFontWeight: "bold",
    brandFont: "Bebas Neue",
    brandFontWeight: "bold",
  },
  textEffects: {
    headline: { ...DEFAULT_TEXT_EFFECTS, shadow: { enabled: true, color: "#000000", offsetX: 4, offsetY: 4, blur: 8 } },
    body: { ...DEFAULT_TEXT_EFFECTS, stroke: { enabled: true, color: "#000000", width: 3 } },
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
    primaryBlue: "#FF4500",
    accentGold: "#FFA500",
    backgroundDark: "#1a1a1a",
    backgroundLight: "#ffffff",
    textColor: "#FF4500",
  },
  backgrounds: {
    scene1Pattern: "noise",
    scene3Pattern: "stripes",
  },
  timing: {
    scene1Duration: 75,
    scene1Enabled: true,
    scene2Duration: 195,
    scene2Enabled: true,
    scene3Duration: 135,
    scene3Enabled: true,
    wordFlashSpeed: 12,
    animationSpeed: 1.3,
  },
  visual: {
    dustParticleCount: 40,
    deviceSize: 200,
    sparkleCount: 15,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: 0.3,
      windSpeed: 0.2,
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
    musicVolume: 0.6,
    musicStartFrom: 0,
    fadeInDuration: 10,
    fadeOutDuration: 10,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "scaleDown", entranceDuration: 10 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "fade", entranceDuration: 8 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "none" },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideLeft", exit: "fade" },
  },
};
