// Brand Kit Type Definitions
// Allows users to save and manage brand assets for consistent video creation

export interface BrandKit {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;

  // Brand Identity
  identity: {
    companyName: string;
    tagline: string;
    industry: string;
    description?: string;
  };

  // Logo Assets
  logos: {
    primary?: string; // URL or base64
    secondary?: string;
    icon?: string;
    darkVersion?: string;
    lightVersion?: string;
  };

  // Color Palette
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    backgroundAlt: string;
    text: string;
    textAlt: string;
    success?: string;
    warning?: string;
    error?: string;
  };

  // Typography
  typography: {
    headlineFont: string;
    headlineFontWeight: number;
    bodyFont: string;
    bodyFontWeight: number;
    accentFont?: string;
    accentFontWeight?: number;
  };

  // Tone & Voice
  voice: {
    tone: BrandTone;
    adjectives: string[]; // e.g., ["professional", "innovative", "friendly"]
    keywords: string[]; // Brand-specific keywords to use
    avoidWords: string[]; // Words to avoid
  };

  // Visual Style
  visualStyle: {
    animationStyle: "subtle" | "dynamic" | "elegant" | "playful" | "minimal";
    transitionStyle: "fade" | "slide" | "zoom" | "wipe";
    particleStyle: boolean;
    gradientPreference: boolean;
  };

  // Social Media Presets
  socialPresets: {
    instagram?: SocialPreset;
    youtube?: SocialPreset;
    tiktok?: SocialPreset;
    linkedin?: SocialPreset;
    twitter?: SocialPreset;
  };

  // Brand Assets Library
  assets: {
    images: BrandAsset[];
    videos: BrandAsset[];
    audio: BrandAsset[];
    fonts: BrandAsset[];
  };
}

export type BrandTone =
  | "professional"
  | "casual"
  | "luxurious"
  | "playful"
  | "bold"
  | "minimal"
  | "tech"
  | "organic"
  | "vintage"
  | "modern";

export interface SocialPreset {
  width: number;
  height: number;
  duration: number; // in seconds
  format: string;
  aspectRatio: string;
}

export interface BrandAsset {
  id: string;
  name: string;
  type: "image" | "video" | "audio" | "font";
  url: string;
  thumbnail?: string;
  tags: string[];
  uploadedAt: string;
}

// Default social presets
export const DEFAULT_SOCIAL_PRESETS: Record<string, SocialPreset> = {
  instagram: { width: 1080, height: 1080, duration: 30, format: "mp4", aspectRatio: "1:1" },
  instagramStory: { width: 1080, height: 1920, duration: 15, format: "mp4", aspectRatio: "9:16" },
  instagramReel: { width: 1080, height: 1920, duration: 30, format: "mp4", aspectRatio: "9:16" },
  youtube: { width: 1920, height: 1080, duration: 60, format: "mp4", aspectRatio: "16:9" },
  youtubeShort: { width: 1080, height: 1920, duration: 60, format: "mp4", aspectRatio: "9:16" },
  tiktok: { width: 1080, height: 1920, duration: 60, format: "mp4", aspectRatio: "9:16" },
  linkedin: { width: 1920, height: 1080, duration: 30, format: "mp4", aspectRatio: "16:9" },
  twitter: { width: 1280, height: 720, duration: 140, format: "mp4", aspectRatio: "16:9" },
};

// Create default brand kit
export function createDefaultBrandKit(name: string = "My Brand"): BrandKit {
  const now = new Date().toISOString();
  return {
    id: `brand-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name,
    createdAt: now,
    updatedAt: now,
    identity: {
      companyName: name,
      tagline: "Your tagline here",
      industry: "General",
    },
    logos: {},
    colors: {
      primary: "#3B82F6",
      secondary: "#1E40AF",
      accent: "#F59E0B",
      background: "#0F172A",
      backgroundAlt: "#1E293B",
      text: "#F8FAFC",
      textAlt: "#94A3B8",
    },
    typography: {
      headlineFont: "Inter",
      headlineFontWeight: 700,
      bodyFont: "Inter",
      bodyFontWeight: 400,
    },
    voice: {
      tone: "professional",
      adjectives: ["professional", "reliable", "innovative"],
      keywords: [],
      avoidWords: [],
    },
    visualStyle: {
      animationStyle: "dynamic",
      transitionStyle: "fade",
      particleStyle: true,
      gradientPreference: true,
    },
    socialPresets: {
      instagram: DEFAULT_SOCIAL_PRESETS.instagram,
      youtube: DEFAULT_SOCIAL_PRESETS.youtube,
      tiktok: DEFAULT_SOCIAL_PRESETS.tiktok,
    },
    assets: {
      images: [],
      videos: [],
      audio: [],
      fonts: [],
    },
  };
}

// Convert brand kit to video config
export function brandKitToVideoConfig(brandKit: BrandKit) {
  return {
    text: {
      brandName: brandKit.identity.companyName,
      tagline: brandKit.identity.tagline,
    },
    colors: {
      primaryBlue: brandKit.colors.primary,
      accentGold: brandKit.colors.accent,
      backgroundDark: brandKit.colors.background,
      backgroundLight: brandKit.colors.backgroundAlt,
      textColor: brandKit.colors.text,
    },
    typography: {
      headlineFont: brandKit.typography.headlineFont,
      headlineFontWeight: brandKit.typography.headlineFontWeight,
      bodyFont: brandKit.typography.bodyFont,
      bodyFontWeight: brandKit.typography.bodyFontWeight,
      brandFont: brandKit.typography.headlineFont,
      brandFontWeight: brandKit.typography.headlineFontWeight,
    },
    assets: {
      logoUrl: brandKit.logos.primary,
    },
  };
}

// Storage keys
export const BRAND_KITS_STORAGE_KEY = "video-ad-generator-brand-kits";
export const ACTIVE_BRAND_KIT_KEY = "video-ad-generator-active-brand-kit";
