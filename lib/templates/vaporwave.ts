import { VideoConfig, DEFAULT_TEXT_ANIMATION } from "../types/video-config";

// Vaporwave: 90s internet nostalgia, pastel gradients, Japanese aesthetics
export const vaporwaveTemplate: VideoConfig = {
  format: {
    aspectRatio: "1:1",
  },
  animation: {
    style: "smooth",
  },
  typography: {
    headlineFont: "Oswald",
    headlineFontWeight: "bold",
    bodyFont: "Roboto",
    bodyFontWeight: "medium",
    brandFont: "Bebas Neue",
    brandFontWeight: "black",
  },
  textEffects: {
    headline: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#ff71ce", offsetX: 3, offsetY: 3, blur: 0 },
      glow: { enabled: true, color: "#01cdfe", blur: 20 },
      gradient: { enabled: true, colorStart: "#ff71ce", colorEnd: "#01cdfe", angle: 45 },
    },
    body: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#b967ff", offsetX: 2, offsetY: 2, blur: 0 },
      glow: { enabled: true, color: "#05ffa1", blur: 12 },
      gradient: { enabled: false, colorStart: "#ff71ce", colorEnd: "#01cdfe", angle: 45 },
    },
    brand: {
      stroke: { enabled: false, color: "#000000", width: 0 },
      shadow: { enabled: true, color: "#fffb96", offsetX: 4, offsetY: 4, blur: 0 },
      glow: { enabled: true, color: "#ff71ce", blur: 25 },
      gradient: { enabled: true, colorStart: "#01cdfe", colorEnd: "#b967ff", angle: 90 },
    },
  },
  text: {
    headline: "感情",
    headlineAlignment: "center",
    cleaningWords: ["AESTHETIC", "VIBES", "CHILL", "WAVE", "DREAM"],
    wordsAlignment: "center",
    brandName: "V A P O R",
    brandAlignment: "center",
    tagline: "感情 ・ aesthetic",
    taglineAlignment: "center",
  },
  colors: {
    primaryBlue: "#01cdfe",
    accentGold: "#ff71ce",
    backgroundDark: "#1a1a2e",
    backgroundLight: "#2d1b4e",
    textColor: "#05ffa1",
  },
  backgrounds: {
    scene1Pattern: "gradient",
    scene3Pattern: "gradient",
  },
  timing: {
    scene1Duration: 90,
    scene1Enabled: true,
    scene2Duration: 180,
    scene2Enabled: true,
    scene3Duration: 120,
    scene3Enabled: true,
    wordFlashSpeed: 15,
    animationSpeed: 0.9,
  },
  visual: {
    dustParticleCount: 30,
    deviceSize: 180,
    sparkleCount: 12,
    showSparkles: true,
    showParticles: true,
    particlePhysics: {
      gravity: -0.05,
      windSpeed: 0.1,
      turbulence: 0.3,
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
    fadeInDuration: 20,
    fadeOutDuration: 20,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "blur", exit: "fade", entranceDuration: 25 },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "blur" },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "letterByLetter", exit: "none", stagger: 4, entranceDuration: 30 },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "fade", exit: "fade" },
  },
};
