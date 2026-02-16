// Scene Types Definition
// Modular scene library for video ad generation

import type { BackgroundPattern } from "../utils/backgrounds";

export type SceneType =
  | "textReveal"
  | "splitScreen"
  | "productShowcase"
  | "featureList"
  | "countdown"
  | "testimonial"
  | "callToAction"
  | "transition"
  | "logoReveal"
  | "statistics"
  | "beforeAfter"
  | "gallery"
  | "particles"
  | "kinetic"
  | "canvas";

export interface SceneDefinition {
  id: string;
  type: SceneType;
  name: string;
  description: string;
  duration: number; // in frames
  config: SceneConfig;
}

export type ContentPosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'center-left' | 'center' | 'center-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface SceneConfig {
  // Common properties
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  backgroundPattern?: BackgroundPattern;

  // Layout
  contentPosition?: ContentPosition;

  // Text content
  headline?: string;
  subheadline?: string;
  bodyText?: string;

  // Styling
  textColor?: string;
  accentColor?: string;
  primaryColor?: string;

  // Animation
  entranceAnimation?: SceneAnimation;
  exitAnimation?: SceneAnimation;

  // Type-specific configs
  textReveal?: TextRevealConfig;
  splitScreen?: SplitScreenConfig;
  productShowcase?: ProductShowcaseConfig;
  featureList?: FeatureListConfig;
  countdown?: CountdownConfig;
  testimonial?: TestimonialConfig;
  callToAction?: CallToActionConfig;
  transition?: TransitionConfig;
  logoReveal?: LogoRevealConfig;
  statistics?: StatisticsConfig;
  beforeAfter?: BeforeAfterConfig;
  gallery?: GalleryConfig;
  particles?: ParticlesConfig;
  kinetic?: KineticConfig;
  canvas?: CanvasConfig;
}

export type SceneAnimation =
  | "none"
  | "fade"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "zoom"
  | "bounce"
  | "blur";

// Text Reveal Scene
export interface TextRevealConfig {
  text: string;
  fontSize?: "small" | "medium" | "large" | "xlarge";
  textAlign?: "left" | "center" | "right";
  revealStyle?: "fade" | "typewriter" | "wordByWord" | "characterSpin" | "glitch";
  highlightWords?: string[];
  highlightColor?: string;
}

// Split Screen Scene
export interface SplitScreenConfig {
  layout?: "horizontal" | "vertical" | "diagonal";
  leftContent?: {
    text?: string;
    image?: string;
    backgroundColor?: string;
  };
  rightContent?: {
    text?: string;
    image?: string;
    backgroundColor?: string;
  };
  dividerColor?: string;
  dividerWidth?: number;
  animateIn?: "simultaneous" | "leftFirst" | "rightFirst";
}

// Product Showcase Scene
export interface ProductShowcaseConfig {
  productImage?: string;
  productName?: string;
  productTagline?: string;
  features?: string[];
  showGlow?: boolean;
  glowColor?: string;
  rotation?: boolean;
  floatEffect?: boolean;
}

// Feature List Scene
export interface FeatureListConfig {
  features: Array<{
    icon?: string;
    title: string;
    description?: string;
  }>;
  layout?: "vertical" | "grid";
  staggerDelay?: number;
  iconColor?: string;
  showCheckmarks?: boolean;
}

// Countdown Scene
export interface CountdownConfig {
  startNumber?: number;
  endNumber?: number;
  duration?: number;
  format?: "number" | "percentage" | "currency" | "timer";
  prefix?: string;
  suffix?: string;
  showProgress?: boolean;
  countDirection?: "up" | "down";
}

// Testimonial Scene
export interface TestimonialConfig {
  quote: string;
  author?: string;
  authorTitle?: string;
  authorImage?: string;
  showQuoteMarks?: boolean;
  quoteMarkColor?: string;
  layout?: "centered" | "left" | "right";
}

// Call to Action Scene
export interface CallToActionConfig {
  headline: string;
  subheadline?: string;
  buttonText?: string;
  buttonColor?: string;
  showArrow?: boolean;
  urgencyText?: string;
  pulsate?: boolean;
}

// Transition Scene
export interface TransitionConfig {
  style?: "wipe" | "fade" | "zoom" | "rotate" | "blinds" | "pixelate";
  direction?: "left" | "right" | "up" | "down";
  color?: string;
  duration?: number;
}

// Logo Reveal Scene
export interface LogoRevealConfig {
  logoUrl?: string;
  logoText?: string;
  revealStyle?: "fade" | "scale" | "draw" | "particles" | "glitch";
  showTagline?: boolean;
  tagline?: string;
  backgroundColor?: string;
}

// Statistics Scene
export interface StatisticsConfig {
  stats: Array<{
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
    color?: string;
  }>;
  layout?: "row" | "grid";
  animateNumbers?: boolean;
  showIcons?: boolean;
}

// Before/After Scene
export interface BeforeAfterConfig {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  transitionStyle?: "slider" | "fade" | "flip" | "split";
  labelPosition?: "top" | "bottom" | "overlay";
}

// Gallery Scene
export interface GalleryConfig {
  images: Array<{
    url: string;
    caption?: string;
  }>;
  layout?: "grid" | "carousel" | "stack" | "masonry";
  columns?: number;
  gap?: number;
  showCaptions?: boolean;
}

// Particles Scene
export interface ParticlesConfig {
  particleCount?: number;
  particleColor?: string;
  particleSize?: "small" | "medium" | "large";
  pattern?: "random" | "explosion" | "rain" | "snow" | "confetti" | "fireworks";
  speed?: number;
  centerText?: string;
}

// Kinetic Typography Scene
export interface KineticConfig {
  words: string[];
  layout?: "sequential" | "overlap" | "bounce" | "cascade";
  fontVariation?: boolean;
  colorVariation?: boolean;
  colors?: string[];
}

// Canvas Element (free-form positioning)
export interface CanvasElement {
  id: string;
  type: 'image' | 'text';
  x: number;          // percentage (0-100) from left
  y: number;          // percentage (0-100) from top
  width: number;      // percentage of frame width
  height: number;     // percentage of frame height
  rotation: number;   // degrees
  zIndex: number;
  opacity: number;    // 0-1
  // Image-specific
  imageSrc?: string;
  imageObjectFit?: 'cover' | 'contain' | 'fill';
  // Text-specific
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  textColor?: string;
  textAlign?: 'left' | 'center' | 'right';
  backgroundColor?: string;
  borderRadius?: number;
}

// Canvas Scene Config
export interface CanvasConfig {
  elements: CanvasElement[];
}

// Scene metadata for the library
export interface SceneMetadata {
  type: SceneType;
  name: string;
  description: string;
  category: "text" | "visual" | "transition" | "data" | "branding";
  thumbnail?: string;
  defaultDuration: number;
  defaultConfig: Partial<SceneConfig>;
}

// Scene library with all available scenes
export const SCENE_LIBRARY: SceneMetadata[] = [
  {
    type: "textReveal",
    name: "Text Reveal",
    description: "Animated text reveal with multiple styles",
    category: "text",
    defaultDuration: 90,
    defaultConfig: {
      textReveal: {
        text: "Your Message Here",
        fontSize: "large",
        textAlign: "center",
        revealStyle: "fade",
      },
    },
  },
  {
    type: "splitScreen",
    name: "Split Screen",
    description: "Two-panel layout for comparisons or contrasts",
    category: "visual",
    defaultDuration: 90,
    defaultConfig: {
      splitScreen: {
        layout: "horizontal",
        animateIn: "simultaneous",
      },
    },
  },
  {
    type: "productShowcase",
    name: "Product Showcase",
    description: "Highlight a product with effects",
    category: "visual",
    defaultDuration: 120,
    defaultConfig: {
      productShowcase: {
        showGlow: true,
        floatEffect: true,
      },
    },
  },
  {
    type: "featureList",
    name: "Feature List",
    description: "Animated list of features or benefits",
    category: "text",
    defaultDuration: 120,
    defaultConfig: {
      featureList: {
        features: [
          { title: "Feature 1" },
          { title: "Feature 2" },
          { title: "Feature 3" },
        ],
        layout: "vertical",
        staggerDelay: 10,
        showCheckmarks: true,
      },
    },
  },
  {
    type: "countdown",
    name: "Countdown",
    description: "Animated number counter",
    category: "data",
    defaultDuration: 60,
    defaultConfig: {
      countdown: {
        startNumber: 0,
        endNumber: 100,
        format: "number",
        countDirection: "up",
      },
    },
  },
  {
    type: "testimonial",
    name: "Testimonial",
    description: "Customer quote with attribution",
    category: "text",
    defaultDuration: 120,
    defaultConfig: {
      testimonial: {
        quote: "This product changed my life!",
        author: "Happy Customer",
        showQuoteMarks: true,
        layout: "centered",
      },
    },
  },
  {
    type: "callToAction",
    name: "Call to Action",
    description: "Strong CTA with button effect",
    category: "branding",
    defaultDuration: 90,
    defaultConfig: {
      callToAction: {
        headline: "Get Started Today",
        buttonText: "Sign Up Now",
        pulsate: true,
        showArrow: true,
      },
    },
  },
  {
    type: "transition",
    name: "Transition",
    description: "Scene transition effect",
    category: "transition",
    defaultDuration: 30,
    defaultConfig: {
      transition: {
        style: "wipe",
        direction: "right",
      },
    },
  },
  {
    type: "logoReveal",
    name: "Logo Reveal",
    description: "Animated brand/logo reveal",
    category: "branding",
    defaultDuration: 90,
    defaultConfig: {
      logoReveal: {
        revealStyle: "scale",
        showTagline: true,
      },
    },
  },
  {
    type: "statistics",
    name: "Statistics",
    description: "Animated number statistics",
    category: "data",
    defaultDuration: 120,
    defaultConfig: {
      statistics: {
        stats: [
          { value: 1000, label: "Customers", suffix: "+" },
          { value: 99, label: "Satisfaction", suffix: "%" },
          { value: 24, label: "Support", suffix: "/7" },
        ],
        layout: "row",
        animateNumbers: true,
      },
    },
  },
  {
    type: "beforeAfter",
    name: "Before / After",
    description: "Compare before and after states",
    category: "visual",
    defaultDuration: 120,
    defaultConfig: {
      beforeAfter: {
        beforeLabel: "Before",
        afterLabel: "After",
        transitionStyle: "slider",
      },
    },
  },
  {
    type: "gallery",
    name: "Gallery",
    description: "Display multiple images",
    category: "visual",
    defaultDuration: 120,
    defaultConfig: {
      gallery: {
        images: [],
        layout: "grid",
        columns: 3,
        gap: 10,
      },
    },
  },
  {
    type: "particles",
    name: "Particles",
    description: "Particle animation background",
    category: "visual",
    defaultDuration: 90,
    defaultConfig: {
      particles: {
        particleCount: 50,
        pattern: "random",
        speed: 1,
      },
    },
  },
  {
    type: "kinetic",
    name: "Kinetic Typography",
    description: "Moving text animation",
    category: "text",
    defaultDuration: 120,
    defaultConfig: {
      kinetic: {
        words: ["Dynamic", "Bold", "Creative"],
        layout: "sequential",
        fontVariation: true,
        colorVariation: true,
      },
    },
  },
  {
    type: "canvas",
    name: "Free-Form Canvas",
    description: "Place images and text anywhere on the frame",
    category: "visual",
    defaultDuration: 120,
    defaultConfig: {
      canvas: {
        elements: [],
      },
    },
  },
];

// Helper to get scene metadata by type
export function getSceneMetadata(type: SceneType): SceneMetadata | undefined {
  return SCENE_LIBRARY.find((scene) => scene.type === type);
}

// Helper to get scenes by category
export function getScenesByCategory(category: SceneMetadata["category"]): SceneMetadata[] {
  return SCENE_LIBRARY.filter((scene) => scene.category === category);
}

// Helper to create a new scene with defaults
export function createScene(type: SceneType, overrides?: Partial<SceneDefinition>): SceneDefinition {
  const metadata = getSceneMetadata(type);
  if (!metadata) {
    throw new Error(`Unknown scene type: ${type}`);
  }

  return {
    id: `scene-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    name: metadata.name,
    description: metadata.description,
    duration: metadata.defaultDuration,
    config: { ...metadata.defaultConfig },
    ...overrides,
  };
}
