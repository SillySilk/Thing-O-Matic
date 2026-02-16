export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:5";

export interface AspectRatioConfig {
  ratio: AspectRatio;
  width: number;
  height: number;
  label: string;
  description: string;
}

export const ASPECT_RATIOS: Record<AspectRatio, AspectRatioConfig> = {
  "1:1": {
    ratio: "1:1",
    width: 1080,
    height: 1080,
    label: "Square",
    description: "Instagram Feed, Facebook",
  },
  "16:9": {
    ratio: "16:9",
    width: 1920,
    height: 1080,
    label: "Landscape",
    description: "YouTube, Landscape",
  },
  "9:16": {
    ratio: "9:16",
    width: 1080,
    height: 1920,
    label: "Portrait",
    description: "TikTok, Instagram Reels, Stories",
  },
  "4:5": {
    ratio: "4:5",
    width: 1080,
    height: 1350,
    label: "Tall",
    description: "Instagram Feed (Vertical)",
  },
};

export type FontFamily =
  | "Inter"
  | "Roboto"
  | "Poppins"
  | "Montserrat"
  | "Playfair Display"
  | "Bebas Neue"
  | "Oswald"
  | "Raleway"
  | "Lato"
  | "Open Sans";

export type FontWeight = "normal" | "medium" | "semibold" | "bold" | "black";

export const FONT_WEIGHTS: Record<FontWeight, number> = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  black: 900,
};

export interface TextEffects {
  stroke: {
    enabled: boolean;
    color: string;
    width: number;
  };
  shadow: {
    enabled: boolean;
    color: string;
    offsetX: number;
    offsetY: number;
    blur: number;
  };
  glow: {
    enabled: boolean;
    color: string;
    blur: number;
  };
  gradient: {
    enabled: boolean;
    colorStart: string;
    colorEnd: string;
    angle: number; // 0-360 degrees
  };
}

export type AnimationStyle = "smooth" | "bouncy" | "sharp" | "elastic" | "linear";

// Text entrance/exit animation types
export type TextAnimationType =
  | "none"
  | "fade"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scale"
  | "scaleUp"
  | "scaleDown"
  | "rotate"
  | "flip"
  | "blur"
  | "bounce"
  | "elastic"
  | "typewriter"
  | "letterByLetter"
  | "wordByWord";

export interface TextAnimationConfig {
  type: TextAnimationType;
  label: string;
  description: string;
}

export const TEXT_ANIMATIONS: Record<TextAnimationType, TextAnimationConfig> = {
  none: { type: "none", label: "None", description: "No animation" },
  fade: { type: "fade", label: "Fade", description: "Simple fade in/out" },
  slideUp: { type: "slideUp", label: "Slide Up", description: "Slide from bottom" },
  slideDown: { type: "slideDown", label: "Slide Down", description: "Slide from top" },
  slideLeft: { type: "slideLeft", label: "Slide Left", description: "Slide from right" },
  slideRight: { type: "slideRight", label: "Slide Right", description: "Slide from left" },
  scale: { type: "scale", label: "Scale", description: "Grow from center" },
  scaleUp: { type: "scaleUp", label: "Scale Up", description: "Grow from small" },
  scaleDown: { type: "scaleDown", label: "Scale Down", description: "Shrink from large" },
  rotate: { type: "rotate", label: "Rotate", description: "Spin into view" },
  flip: { type: "flip", label: "Flip", description: "3D flip effect" },
  blur: { type: "blur", label: "Blur", description: "Fade with blur" },
  bounce: { type: "bounce", label: "Bounce", description: "Bouncy entrance" },
  elastic: { type: "elastic", label: "Elastic", description: "Rubber band effect" },
  typewriter: { type: "typewriter", label: "Typewriter", description: "Character by character" },
  letterByLetter: { type: "letterByLetter", label: "Letter Pop", description: "Each letter pops in" },
  wordByWord: { type: "wordByWord", label: "Word Pop", description: "Each word pops in" },
};

export interface TextAnimation {
  entrance: TextAnimationType;
  exit: TextAnimationType;
  entranceDuration: number; // frames
  exitDuration: number;     // frames
  stagger: number;          // delay between characters/words (frames)
}

export interface AnimationStyleConfig {
  name: AnimationStyle;
  label: string;
  description: string;
  springDamping: number;
  springStiffness: number;
  springMass: number;
}

export const ANIMATION_STYLES: Record<AnimationStyle, AnimationStyleConfig> = {
  smooth: {
    name: "smooth",
    label: "Smooth",
    description: "Gentle ease-in-out animations",
    springDamping: 200,
    springStiffness: 80,
    springMass: 1,
  },
  bouncy: {
    name: "bouncy",
    label: "Bouncy",
    description: "Overshoot with spring bounce",
    springDamping: 12,
    springStiffness: 100,
    springMass: 1,
  },
  sharp: {
    name: "sharp",
    label: "Sharp",
    description: "Quick, snappy movements",
    springDamping: 25,
    springStiffness: 300,
    springMass: 0.5,
  },
  elastic: {
    name: "elastic",
    label: "Elastic",
    description: "Multiple bounces, rubber-band effect",
    springDamping: 8,
    springStiffness: 150,
    springMass: 2,
  },
  linear: {
    name: "linear",
    label: "Linear",
    description: "Constant speed, no easing",
    springDamping: 500,
    springStiffness: 100,
    springMass: 1,
  },
};

export interface VideoConfig {
  // Video format
  format: {
    aspectRatio: AspectRatio;
  };

  // Animation
  animation: {
    style: AnimationStyle;
  };

  // Typography
  typography: {
    headlineFont: FontFamily;
    headlineFontWeight: FontWeight;
    bodyFont: FontFamily;
    bodyFontWeight: FontWeight;
    brandFont: FontFamily;
    brandFontWeight: FontWeight;
  };

  // Text effects
  textEffects: {
    headline: TextEffects;
    body: TextEffects;
    brand: TextEffects;
  };

  // Text content
  text: {
    headline: string;          // Scene 1: "Chores?", "Mess?", etc.
    headlineAlignment: "left" | "center" | "right";
    cleaningWords: string[];   // Scene 2: ["VACUUM", "SCRUB", ...]
    wordsAlignment: "left" | "center" | "right";
    brandName: string;         // Scene 3: "Thing-O-Matic", "CleanPro+", etc.
    brandAlignment: "left" | "center" | "right";
    tagline: string;           // Scene 3: "Everything. All at once."
    taglineAlignment: "left" | "center" | "right";
  };

  // Colors
  colors: {
    primaryBlue: string;       // Main brand color
    accentGold: string;        // Sparkle/accent color
    backgroundDark: string;    // Scene 1 background
    backgroundLight: string;   // Scene 3 background
    textColor: string;         // Scene 2 cleaning words color
  };

  // Background patterns
  backgrounds: {
    scene1Pattern: "solid" | "gradient" | "noise" | "grid" | "stripes";
    scene3Pattern: "solid" | "gradient" | "noise" | "grid" | "stripes";
  };

  // Timing (in frames, 30fps)
  timing: {
    scene1Duration: number;    // Default: 90 frames (3s)
    scene1Enabled: boolean;    // Show/hide scene 1
    scene2Duration: number;    // Default: 210 frames (7s)
    scene2Enabled: boolean;    // Show/hide scene 2
    scene3Duration: number;    // Default: 150 frames (5s)
    scene3Enabled: boolean;    // Show/hide scene 3
    wordFlashSpeed: number;    // Default: 15 frames per word
    animationSpeed: number;    // Multiplier for spring configs
  };

  // Visual elements
  visual: {
    dustParticleCount: number;     // Scene 1: Default 30
    deviceSize: number;            // Scene 2: Default 180
    sparkleCount: number;          // Scene 3: Default 12
    showSparkles: boolean;         // Toggle sparkle effects
    showParticles: boolean;        // Toggle particle effects
    particlePhysics: {
      gravity: number;             // Gravity effect (-1 to 1)
      windSpeed: number;           // Horizontal wind (-1 to 1)
      turbulence: number;          // Random movement intensity (0-1)
      fadeIn: boolean;             // Fade in particles
      fadeOut: boolean;            // Fade out particles
    };
  };

  // Transitions
  transitions: {
    scene1to2: "fade" | "slide" | "zoom" | "none";
    scene2to3: "fade" | "slide" | "zoom" | "none";
  };

  // Assets (images, logos, videos)
  assets: {
    logoUrl: string | null;              // Custom logo for Scene 3
    scene1BackgroundUrl: string | null;  // Optional background image for Scene 1
    scene3BackgroundUrl: string | null;  // Optional background image for Scene 3
    scene1VideoUrl: string | null;       // Optional background video for Scene 1
    scene2VideoUrl: string | null;       // Optional background video for Scene 2
    scene3VideoUrl: string | null;       // Optional background video for Scene 3
  };

  // Audio
  audio: {
    backgroundMusicUrl: string | null; // Background music audio file
    musicVolume: number;                // Volume (0-1)
    musicStartFrom: number;             // Start time in seconds
    fadeInDuration: number;             // Fade in duration in frames
    fadeOutDuration: number;            // Fade out duration in frames
  };

  // Text animations
  textAnimations: {
    headline: TextAnimation;
    words: TextAnimation;
    brand: TextAnimation;
    tagline: TextAnimation;
  };
}

export const DEFAULT_TEXT_ANIMATION: TextAnimation = {
  entrance: "fade",
  exit: "fade",
  entranceDuration: 15,
  exitDuration: 10,
  stagger: 2,
};

export const DEFAULT_TEXT_EFFECTS: TextEffects = {
  stroke: {
    enabled: false,
    color: "#000000",
    width: 2,
  },
  shadow: {
    enabled: false,
    color: "#000000",
    offsetX: 2,
    offsetY: 2,
    blur: 4,
  },
  glow: {
    enabled: false,
    color: "#ffffff",
    blur: 10,
  },
  gradient: {
    enabled: false,
    colorStart: "#000000",
    colorEnd: "#ffffff",
    angle: 45,
  },
};

export const DEFAULT_CONFIG: VideoConfig = {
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
    headline: "Chores?",
    headlineAlignment: "center",
    cleaningWords: ["VACUUM", "SCRUB", "POLISH", "SANITIZE", "ORGANIZE"],
    wordsAlignment: "center",
    brandName: "Thing-O-Matic",
    brandAlignment: "center",
    tagline: "Everything. All at once.",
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
    scene1Pattern: "solid",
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
      gravity: 0.2,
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
    fadeInDuration: 15,
    fadeOutDuration: 15,
  },
  textAnimations: {
    headline: { ...DEFAULT_TEXT_ANIMATION, entrance: "scaleUp", exit: "fade" },
    words: { ...DEFAULT_TEXT_ANIMATION, entrance: "bounce", exit: "fade", stagger: 0 },
    brand: { ...DEFAULT_TEXT_ANIMATION, entrance: "scale", exit: "none" },
    tagline: { ...DEFAULT_TEXT_ANIMATION, entrance: "slideUp", exit: "fade" },
  },
};
