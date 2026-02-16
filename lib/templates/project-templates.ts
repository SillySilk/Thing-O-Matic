import { ProjectConfig, DEFAULT_GLOBAL_STYLE, DEFAULT_AUDIO } from "../types/project-config";
import { createScene } from "../types/scenes";

export type TemplateCategory = "Product Ad" | "Social Media" | "Event" | "Personal" | "Presentation" | "Creative";

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  sceneCount: number;
  project: ProjectConfig;
}

function buildTransitionsForScenes(project: ProjectConfig): ProjectConfig {
  const scenes = project.scenes;
  const transitions: ProjectConfig["transitions"] = [];
  for (let i = 0; i < scenes.length - 1; i++) {
    transitions.push({
      fromSceneId: scenes[i].id,
      toSceneId: scenes[i + 1].id,
      type: "fade",
    });
  }
  return { ...project, transitions };
}

export const projectTemplates: ProjectTemplate[] = [
  {
    id: "product-launch",
    name: "Product Launch",
    description: "Hook your audience, showcase features, and end with a strong CTA.",
    category: "Product Ad",
    sceneCount: 3,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "1:1" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        defaultColors: { primary: "#007AFF", accent: "#FFD700", background: "#1e293b", text: "#ffffff" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("textReveal", {
          name: "Hook",
          duration: 90,
          config: { textReveal: { text: "Ready for something new?", fontSize: "xlarge", revealStyle: "fade", textAlign: "center" } },
        }),
        createScene("productShowcase", {
          name: "Product",
          duration: 150,
          config: { productShowcase: { productName: "Your Product", productTagline: "The best solution", showGlow: true, floatEffect: true } },
        }),
        createScene("callToAction", {
          name: "CTA",
          duration: 90,
          config: { callToAction: { headline: "Get Started", buttonText: "Learn More", pulsate: true, showArrow: true } },
        }),
      ],
      transitions: [],
    }),
  },
  {
    id: "social-story",
    name: "Social Story",
    description: "Quick, punchy content for Instagram Stories and TikTok.",
    category: "Social Media",
    sceneCount: 3,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "9:16" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        animationStyle: "bouncy",
        defaultFont: "Poppins",
        defaultColors: { primary: "#FF6B6B", accent: "#4ECDC4", background: "#2C3E50", text: "#ffffff" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("kinetic", {
          name: "Intro",
          duration: 60,
          config: { kinetic: { words: ["Wait", "For", "This"], layout: "sequential", fontVariation: true, colorVariation: true } },
        }),
        createScene("textReveal", {
          name: "Main Message",
          duration: 90,
          config: { textReveal: { text: "Your big message here", fontSize: "large", revealStyle: "wordByWord", textAlign: "center" } },
        }),
        createScene("logoReveal", {
          name: "Brand",
          duration: 60,
          config: { logoReveal: { logoText: "Your Brand", revealStyle: "scale", showTagline: true, tagline: "Follow for more" } },
        }),
      ],
      transitions: [],
    }),
  },
  {
    id: "event-countdown",
    name: "Event Countdown",
    description: "Build excitement for an upcoming event or launch date.",
    category: "Event",
    sceneCount: 3,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "16:9" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        animationStyle: "elastic",
        defaultFont: "Montserrat",
        defaultColors: { primary: "#E74C3C", accent: "#F39C12", background: "#1A1A2E", text: "#ffffff" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("countdown", {
          name: "Countdown",
          duration: 120,
          config: { countdown: { startNumber: 10, endNumber: 0, format: "number", countDirection: "down" } },
        }),
        createScene("textReveal", {
          name: "Event Details",
          duration: 120,
          config: { textReveal: { text: "Your Event Name\nDate & Location", fontSize: "large", revealStyle: "typewriter", textAlign: "center" } },
        }),
        createScene("particles", {
          name: "Celebration",
          duration: 90,
          config: { particles: { particleCount: 80, pattern: "confetti", speed: 1.5, centerText: "See you there!" } },
        }),
      ],
      transitions: [],
    }),
  },
  {
    id: "photo-slideshow",
    name: "Photo Slideshow",
    description: "Beautiful photo gallery with captions. Perfect for memories.",
    category: "Personal",
    sceneCount: 3,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "16:9" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        animationStyle: "smooth",
        defaultFont: "Playfair Display",
        defaultColors: { primary: "#D4AF37", accent: "#F5E6CC", background: "#2C2C2C", text: "#ffffff" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("textReveal", {
          name: "Title",
          duration: 60,
          config: { textReveal: { text: "Our Memories", fontSize: "xlarge", revealStyle: "fade", textAlign: "center" } },
        }),
        createScene("gallery", {
          name: "Photos",
          duration: 180,
          config: { gallery: { images: [], layout: "carousel", columns: 1, showCaptions: true } },
        }),
        createScene("textReveal", {
          name: "Closing",
          duration: 60,
          config: { textReveal: { text: "Thank you", fontSize: "xlarge", revealStyle: "fade", textAlign: "center" } },
        }),
      ],
      transitions: [],
    }),
  },
  {
    id: "data-presentation",
    name: "Data Presentation",
    description: "Present statistics and key data points with animated numbers.",
    category: "Presentation",
    sceneCount: 3,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "16:9" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        animationStyle: "smooth",
        defaultFont: "Inter",
        defaultColors: { primary: "#3498DB", accent: "#2ECC71", background: "#ECF0F1", text: "#2C3E50" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("textReveal", {
          name: "Title",
          duration: 60,
          config: { textReveal: { text: "2026 Results", fontSize: "xlarge", revealStyle: "fade", textAlign: "center" } },
        }),
        createScene("statistics", {
          name: "Key Metrics",
          duration: 150,
          config: { statistics: { stats: [{ value: 500, label: "Users", suffix: "K" }, { value: 98, label: "Satisfaction", suffix: "%" }, { value: 4.9, label: "Rating" }], layout: "row", animateNumbers: true } },
        }),
        createScene("featureList", {
          name: "Highlights",
          duration: 120,
          config: { featureList: { features: [{ title: "Achievement 1" }, { title: "Achievement 2" }, { title: "Achievement 3" }], layout: "vertical", staggerDelay: 10, showCheckmarks: true } },
        }),
      ],
      transitions: [],
    }),
  },
  {
    id: "kinetic-text",
    name: "Kinetic Typography",
    description: "Words in motion. Dynamic text animation for maximum impact.",
    category: "Creative",
    sceneCount: 2,
    project: buildTransitionsForScenes({
      format: { aspectRatio: "1:1" },
      globalStyle: {
        ...DEFAULT_GLOBAL_STYLE,
        animationStyle: "bouncy",
        defaultFont: "Bebas Neue",
        defaultColors: { primary: "#FF0055", accent: "#00FFAA", background: "#000000", text: "#ffffff" },
      },
      audio: DEFAULT_AUDIO,
      scenes: [
        createScene("kinetic", {
          name: "Words",
          duration: 150,
          config: { kinetic: { words: ["Create", "Inspire", "Transform", "Elevate"], layout: "bounce", fontVariation: true, colorVariation: true, colors: ["#FF0055", "#00FFAA", "#FFD700", "#007AFF"] } },
        }),
        createScene("logoReveal", {
          name: "Finale",
          duration: 90,
          config: { logoReveal: { logoText: "Your Brand", revealStyle: "particles", showTagline: true, tagline: "Make it happen" } },
        }),
      ],
      transitions: [],
    }),
  },
];

export function getTemplatesByCategory(category: TemplateCategory): ProjectTemplate[] {
  return projectTemplates.filter((t) => t.category === category);
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Product Ad", "Social Media", "Event", "Personal", "Presentation", "Creative",
];
