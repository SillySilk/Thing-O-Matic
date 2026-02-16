# UI Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the Thing-O-Matic ad generator into a general-purpose video creator with scene-based architecture and wizard UI.

**Architecture:** Replace the monolithic VideoConfig (global text/colors/timing) with a ProjectConfig where scenes are composable building blocks. Each scene carries its own content and config. The UI becomes a 5-step wizard with persistent preview. The Remotion renderer dynamically composes any sequence of scenes.

**Tech Stack:** Next.js 15, React 19, Remotion 4, Tailwind CSS 4, TypeScript 5

---

## Task 1: Create ProjectConfig Type

**Files:**
- Create: `lib/types/project-config.ts`

**Step 1: Create the new ProjectConfig type**

This is the new central data model. It references the existing `SceneDefinition` from `lib/types/scenes.ts` and keeps format/audio/style as global settings. The old `VideoConfig` stays untouched until we swap it out later.

```typescript
// lib/types/project-config.ts
import type { SceneDefinition } from "./scenes";
import type { AspectRatio, AnimationStyle, FontFamily, FontWeight } from "./video-config";

export interface GlobalStyle {
  animationStyle: AnimationStyle;
  defaultFont: FontFamily;
  defaultFontWeight: FontWeight;
  defaultColors: {
    primary: string;
    accent: string;
    background: string;
    text: string;
  };
}

export interface AudioConfig {
  backgroundMusicUrl: string | null;
  musicVolume: number;
  musicStartFrom: number;
  fadeInDuration: number;
  fadeOutDuration: number;
}

export interface TransitionEntry {
  fromSceneId: string;
  toSceneId: string;
  type: "fade" | "slide" | "zoom" | "none";
}

export interface ProjectConfig {
  format: {
    aspectRatio: AspectRatio;
  };
  globalStyle: GlobalStyle;
  audio: AudioConfig;
  scenes: SceneDefinition[];
  transitions: TransitionEntry[];
}

export const DEFAULT_GLOBAL_STYLE: GlobalStyle = {
  animationStyle: "smooth",
  defaultFont: "Inter",
  defaultFontWeight: "bold",
  defaultColors: {
    primary: "#007AFF",
    accent: "#FFD700",
    background: "#1e293b",
    text: "#ffffff",
  },
};

export const DEFAULT_AUDIO: AudioConfig = {
  backgroundMusicUrl: null,
  musicVolume: 0.5,
  musicStartFrom: 0,
  fadeInDuration: 15,
  fadeOutDuration: 15,
};

export const DEFAULT_PROJECT: ProjectConfig = {
  format: { aspectRatio: "1:1" },
  globalStyle: DEFAULT_GLOBAL_STYLE,
  audio: DEFAULT_AUDIO,
  scenes: [],
  transitions: [],
};
```

**Step 2: Verify TypeScript compiles**

Run: `cd "/c/AI/video project" && npx tsc --noEmit --pretty 2>&1 | head -20`
Expected: No errors related to project-config.ts

**Step 3: Commit**

```bash
git add lib/types/project-config.ts
git commit -m "feat: add ProjectConfig type for scene-based architecture"
```

---

## Task 2: Create ProjectConfigContext

**Files:**
- Create: `lib/context/ProjectConfigContext.tsx`

**Step 1: Create the new context provider**

This replaces VideoConfigContext. Simpler API since scenes carry their own config. Keeps undo/redo and localStorage persistence.

```typescript
// lib/context/ProjectConfigContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";
import { ProjectConfig, DEFAULT_PROJECT } from "../types/project-config";
import type { SceneDefinition, SceneConfig, SceneType } from "../types/scenes";
import { createScene } from "../types/scenes";

const MAX_HISTORY_SIZE = 50;
const THROTTLE_MS = 300;
const STORAGE_KEY = "remotion-video-project";

interface ProjectConfigContextType {
  project: ProjectConfig;
  // Project-level updates
  updateFormat: (aspectRatio: ProjectConfig["format"]["aspectRatio"]) => void;
  updateGlobalStyle: (updates: Partial<ProjectConfig["globalStyle"]>) => void;
  updateAudio: (updates: Partial<ProjectConfig["audio"]>) => void;
  // Scene management
  addScene: (type: SceneType, index?: number) => void;
  removeScene: (sceneId: string) => void;
  reorderScenes: (fromIndex: number, toIndex: number) => void;
  updateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  updateSceneConfig: (sceneId: string, configUpdates: Partial<SceneConfig>) => void;
  // Transitions
  updateTransition: (fromSceneId: string, toSceneId: string, type: ProjectConfig["transitions"][0]["type"]) => void;
  // Template loading
  loadTemplate: (project: ProjectConfig) => void;
  resetProject: () => void;
  // History
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const ProjectConfigContext = createContext<ProjectConfigContextType | undefined>(undefined);

export function ProjectConfigProvider({ children }: { children: ReactNode }) {
  const [project, setProjectInternal] = useState<ProjectConfig>(DEFAULT_PROJECT);
  const [past, setPast] = useState<ProjectConfig[]>([]);
  const [future, setFuture] = useState<ProjectConfig[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const lastUpdateTime = useRef<number>(0);
  const pendingProject = useRef<ProjectConfig | null>(null);
  const throttleTimeout = useRef<NodeJS.Timeout | null>(null);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProjectInternal(JSON.parse(stored));
    } catch {}
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      } catch {}
    }
  }, [project, isLoaded]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [past, future, project]);

  useEffect(() => {
    return () => { if (throttleTimeout.current) clearTimeout(throttleTimeout.current); };
  }, []);

  const commitToHistory = useCallback((newProject: ProjectConfig, current: ProjectConfig) => {
    if (JSON.stringify(current) === JSON.stringify(newProject)) return;
    setPast((prev) => {
      const newPast = [...prev, current];
      if (newPast.length > MAX_HISTORY_SIZE) newPast.shift();
      return newPast;
    });
    setFuture([]);
  }, []);

  const setProject = useCallback((newProject: ProjectConfig, skipHistory = false) => {
    if (skipHistory) { setProjectInternal(newProject); return; }
    const now = Date.now();
    if (now - lastUpdateTime.current < THROTTLE_MS) {
      if (!pendingProject.current) pendingProject.current = project;
      if (!throttleTimeout.current) {
        throttleTimeout.current = setTimeout(() => {
          if (pendingProject.current) {
            commitToHistory(newProject, pendingProject.current);
            pendingProject.current = null;
          }
          throttleTimeout.current = null;
          lastUpdateTime.current = Date.now();
        }, THROTTLE_MS);
      }
      setProjectInternal(newProject);
      return;
    }
    lastUpdateTime.current = now;
    commitToHistory(newProject, project);
    setProjectInternal(newProject);
  }, [project, commitToHistory]);

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setPast((prev) => prev.slice(0, -1));
    setFuture((prev) => [project, ...prev]);
    setProjectInternal(previous);
  }, [past, project]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((prev) => prev.slice(1));
    setPast((prev) => [...prev, project]);
    setProjectInternal(next);
  }, [future, project]);

  const updateFormat = useCallback((aspectRatio: ProjectConfig["format"]["aspectRatio"]) => {
    setProject({ ...project, format: { aspectRatio } });
  }, [project, setProject]);

  const updateGlobalStyle = useCallback((updates: Partial<ProjectConfig["globalStyle"]>) => {
    setProject({ ...project, globalStyle: { ...project.globalStyle, ...updates } });
  }, [project, setProject]);

  const updateAudio = useCallback((updates: Partial<ProjectConfig["audio"]>) => {
    setProject({ ...project, audio: { ...project.audio, ...updates } });
  }, [project, setProject]);

  const addScene = useCallback((type: SceneType, index?: number) => {
    if (project.scenes.length >= 5) return;
    const scene = createScene(type);
    const scenes = [...project.scenes];
    if (index !== undefined) {
      scenes.splice(index, 0, scene);
    } else {
      scenes.push(scene);
    }
    // Auto-create transitions
    const transitions = buildTransitions(scenes);
    setProject({ ...project, scenes, transitions });
  }, [project, setProject]);

  const removeScene = useCallback((sceneId: string) => {
    const scenes = project.scenes.filter((s) => s.id !== sceneId);
    const transitions = buildTransitions(scenes);
    setProject({ ...project, scenes, transitions });
  }, [project, setProject]);

  const reorderScenes = useCallback((fromIndex: number, toIndex: number) => {
    const scenes = [...project.scenes];
    const [moved] = scenes.splice(fromIndex, 1);
    scenes.splice(toIndex, 0, moved);
    const transitions = buildTransitions(scenes);
    setProject({ ...project, scenes, transitions });
  }, [project, setProject]);

  const updateScene = useCallback((sceneId: string, updates: Partial<SceneDefinition>) => {
    const scenes = project.scenes.map((s) =>
      s.id === sceneId ? { ...s, ...updates } : s
    );
    setProject({ ...project, scenes });
  }, [project, setProject]);

  const updateSceneConfig = useCallback((sceneId: string, configUpdates: Partial<SceneConfig>) => {
    const scenes = project.scenes.map((s) =>
      s.id === sceneId ? { ...s, config: { ...s.config, ...configUpdates } } : s
    );
    setProject({ ...project, scenes });
  }, [project, setProject]);

  const updateTransition = useCallback(
    (fromSceneId: string, toSceneId: string, type: ProjectConfig["transitions"][0]["type"]) => {
      const transitions = project.transitions.map((t) =>
        t.fromSceneId === fromSceneId && t.toSceneId === toSceneId
          ? { ...t, type }
          : t
      );
      setProject({ ...project, transitions });
    },
    [project, setProject]
  );

  const loadTemplate = useCallback((templateProject: ProjectConfig) => {
    setProject(templateProject);
  }, [setProject]);

  const resetProject = useCallback(() => {
    setProject(DEFAULT_PROJECT);
    setPast([]);
    setFuture([]);
  }, [setProject]);

  return (
    <ProjectConfigContext.Provider
      value={{
        project, updateFormat, updateGlobalStyle, updateAudio,
        addScene, removeScene, reorderScenes, updateScene, updateSceneConfig,
        updateTransition, loadTemplate, resetProject,
        undo, redo, canUndo, canRedo,
      }}
    >
      {children}
    </ProjectConfigContext.Provider>
  );
}

export function useProjectConfig() {
  const context = useContext(ProjectConfigContext);
  if (!context) throw new Error("useProjectConfig must be used within ProjectConfigProvider");
  return context;
}

// Helper: build default transitions between adjacent scenes
function buildTransitions(scenes: SceneDefinition[]): ProjectConfig["transitions"] {
  const transitions: ProjectConfig["transitions"] = [];
  for (let i = 0; i < scenes.length - 1; i++) {
    transitions.push({
      fromSceneId: scenes[i].id,
      toSceneId: scenes[i + 1].id,
      type: "fade",
    });
  }
  return transitions;
}
```

**Step 2: Verify TypeScript compiles**

Run: `cd "/c/AI/video project" && npx tsc --noEmit --pretty 2>&1 | head -20`

**Step 3: Commit**

```bash
git add lib/context/ProjectConfigContext.tsx
git commit -m "feat: add ProjectConfigContext with scene management and undo/redo"
```

---

## Task 3: Create DynamicComposition Renderer

**Files:**
- Create: `src/DynamicComposition/DynamicComposition.tsx`

**Step 1: Create the dynamic composition**

This replaces AdComposition. It reads scenes from ProjectConfig and renders them using the existing SCENE_COMPONENTS registry.

```typescript
// src/DynamicComposition/DynamicComposition.tsx
import React from "react";
import { AbsoluteFill, Sequence, Audio, useVideoConfig, useCurrentFrame, interpolate } from "remotion";
import { ProjectConfig, DEFAULT_PROJECT } from "../../lib/types/project-config";
import { DEFAULT_CONFIG } from "../../lib/types/video-config";
import { getSceneComponent } from "../../lib/scenes";
import { TransitionWrapper } from "../../components/video/TransitionWrapper";

export interface DynamicCompositionProps {
  projectConfig?: ProjectConfig;
}

export const DynamicComposition: React.FC<DynamicCompositionProps> = ({
  projectConfig = DEFAULT_PROJECT,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = projectConfig.scenes;

  // Calculate scene start frames
  const sceneStarts: number[] = [];
  let currentStart = 0;
  for (const scene of scenes) {
    sceneStarts.push(currentStart);
    currentStart += scene.duration;
  }
  const totalDuration = currentStart || 1;

  // Build a compatibility VideoConfig from global style for BaseSceneProps
  // Scene components expect a VideoConfig - we build a minimal one from global style
  const compatConfig = {
    ...DEFAULT_CONFIG,
    format: projectConfig.format,
    animation: { style: projectConfig.globalStyle.animationStyle },
    typography: {
      headlineFont: projectConfig.globalStyle.defaultFont,
      headlineFontWeight: projectConfig.globalStyle.defaultFontWeight,
      bodyFont: projectConfig.globalStyle.defaultFont,
      bodyFontWeight: projectConfig.globalStyle.defaultFontWeight,
      brandFont: projectConfig.globalStyle.defaultFont,
      brandFontWeight: projectConfig.globalStyle.defaultFontWeight,
    },
    colors: {
      primaryBlue: projectConfig.globalStyle.defaultColors.primary,
      accentGold: projectConfig.globalStyle.defaultColors.accent,
      backgroundDark: projectConfig.globalStyle.defaultColors.background,
      backgroundLight: "#ffffff",
      textColor: projectConfig.globalStyle.defaultColors.text,
    },
  };

  // Audio volume with fade
  const audioVolume = React.useMemo(() => {
    if (!projectConfig.audio.backgroundMusicUrl) return 0;
    const { fadeInDuration, fadeOutDuration, musicVolume } = projectConfig.audio;
    if (frame < fadeInDuration) {
      return interpolate(frame, [0, fadeInDuration], [0, musicVolume], { extrapolateRight: "clamp" });
    }
    if (frame > totalDuration - fadeOutDuration) {
      return interpolate(frame, [totalDuration - fadeOutDuration, totalDuration], [musicVolume, 0], { extrapolateRight: "clamp" });
    }
    return musicVolume;
  }, [frame, projectConfig.audio, totalDuration]);

  // Find transition type between two scenes
  const getTransitionType = (fromId: string, toId: string): "fade" | "slide" | "zoom" | "none" => {
    const t = projectConfig.transitions.find(
      (tr) => tr.fromSceneId === fromId && tr.toSceneId === toId
    );
    return t?.type ?? "fade";
  };

  return (
    <AbsoluteFill style={{ backgroundColor: projectConfig.globalStyle.defaultColors.background }}>
      {scenes.map((scene, index) => {
        const SceneComponent = getSceneComponent(scene.type);
        const transitionIn = index === 0
          ? "none"
          : getTransitionType(scenes[index - 1].id, scene.id);
        const transitionOut = index === scenes.length - 1
          ? "none"
          : getTransitionType(scene.id, scenes[index + 1].id);

        return (
          <Sequence
            key={scene.id}
            from={sceneStarts[index]}
            durationInFrames={scene.duration}
            premountFor={Math.round(fps * 0.5)}
          >
            <TransitionWrapper
              transitionIn={transitionIn}
              transitionOut={transitionOut}
              sceneDuration={scene.duration}
            >
              <SceneComponent
                config={compatConfig}
                sceneConfig={scene.config}
                durationInFrames={scene.duration}
              />
            </TransitionWrapper>
          </Sequence>
        );
      })}

      {projectConfig.audio.backgroundMusicUrl && (
        <Audio
          src={projectConfig.audio.backgroundMusicUrl}
          startFrom={Math.floor(projectConfig.audio.musicStartFrom * fps)}
          volume={audioVolume}
          loop
        />
      )}
    </AbsoluteFill>
  );
};

// Helper to calculate total duration from a ProjectConfig
export function calculateProjectDuration(project: ProjectConfig): number {
  return Math.max(
    project.scenes.reduce((sum, scene) => sum + scene.duration, 0),
    1
  );
}
```

**Step 2: Update Remotion Root to register the new composition**

Modify `src/Root.tsx` to register a `"Video"` composition using DynamicComposition alongside the existing ones (don't remove old ones yet).

**Step 3: Verify Remotion can resolve the new composition**

Run: `cd "/c/AI/video project" && npx remotion compositions src/index.ts 2>&1 | head -20`

**Step 4: Commit**

```bash
git add src/DynamicComposition/ src/Root.tsx
git commit -m "feat: add DynamicComposition renderer for scene-based architecture"
```

---

## Task 4: Create VideoPlayer for ProjectConfig

**Files:**
- Create: `components/video/ProjectVideoPlayer.tsx`

**Step 1: Create the new player component**

Wraps @remotion/player using DynamicComposition instead of AdComposition.

```typescript
// components/video/ProjectVideoPlayer.tsx
'use client';

import React from "react";
import { Player } from "@remotion/player";
import { DynamicComposition, calculateProjectDuration } from "@/src/DynamicComposition/DynamicComposition";
import { ProjectConfig, DEFAULT_PROJECT } from "@/lib/types/project-config";
import { ASPECT_RATIOS } from "@/lib/types/video-config";

interface ProjectVideoPlayerProps {
  project: ProjectConfig;
  className?: string;
}

export const ProjectVideoPlayer: React.FC<ProjectVideoPlayerProps> = ({ project, className }) => {
  const totalDuration = calculateProjectDuration(project);
  const aspectRatio = project.format.aspectRatio;
  const { width, height, ratio } = ASPECT_RATIOS[aspectRatio];

  return (
    <div className={className}>
      <Player
        component={DynamicComposition}
        inputProps={{ projectConfig: project }}
        durationInFrames={totalDuration}
        fps={30}
        compositionWidth={width}
        compositionHeight={height}
        style={{
          width: "100%",
          aspectRatio: ratio.replace(":", "/"),
          borderRadius: "0.5rem",
          overflow: "hidden",
        }}
        controls
        loop
      />
    </div>
  );
};
```

**Step 2: Commit**

```bash
git add components/video/ProjectVideoPlayer.tsx
git commit -m "feat: add ProjectVideoPlayer using DynamicComposition"
```

---

## Task 5: Create New Template System

**Files:**
- Create: `lib/templates/project-templates.ts`

**Step 1: Create scene-based templates**

Templates are now ProjectConfig objects with pre-assembled scene sequences. Create 6 diverse templates spanning different use cases.

```typescript
// lib/templates/project-templates.ts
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

export const projectTemplates: ProjectTemplate[] = [
  {
    id: "product-launch",
    name: "Product Launch",
    description: "Hook your audience, showcase features, and end with a strong CTA.",
    category: "Product Ad",
    sceneCount: 3,
    project: {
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
    },
  },
  {
    id: "social-story",
    name: "Social Story",
    description: "Quick, punchy content for Instagram Stories and TikTok.",
    category: "Social Media",
    sceneCount: 3,
    project: {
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
    },
  },
  {
    id: "event-countdown",
    name: "Event Countdown",
    description: "Build excitement for an upcoming event or launch date.",
    category: "Event",
    sceneCount: 3,
    project: {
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
    },
  },
  {
    id: "photo-slideshow",
    name: "Photo Slideshow",
    description: "Beautiful photo gallery with captions. Perfect for memories.",
    category: "Personal",
    sceneCount: 3,
    project: {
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
    },
  },
  {
    id: "data-presentation",
    name: "Data Presentation",
    description: "Present statistics and key data points with animated numbers.",
    category: "Presentation",
    sceneCount: 3,
    project: {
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
          config: { statistics: { stats: [{ value: 500, label: "Users", suffix: "K" }, { value: 98, label: "Satisfaction", suffix: "%" }, { value: 4.9, label: "Rating", prefix: "" }], layout: "row", animateNumbers: true } },
        }),
        createScene("featureList", {
          name: "Highlights",
          duration: 120,
          config: { featureList: { features: [{ title: "Achievement 1" }, { title: "Achievement 2" }, { title: "Achievement 3" }], layout: "vertical", staggerDelay: 10, showCheckmarks: true } },
        }),
      ],
      transitions: [],
    },
  },
  {
    id: "kinetic-text",
    name: "Kinetic Typography",
    description: "Words in motion. Dynamic text animation for maximum impact.",
    category: "Creative",
    sceneCount: 2,
    project: {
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
    },
  },
];

// Build transitions after template creation
projectTemplates.forEach((template) => {
  const scenes = template.project.scenes;
  template.project.transitions = [];
  for (let i = 0; i < scenes.length - 1; i++) {
    template.project.transitions.push({
      fromSceneId: scenes[i].id,
      toSceneId: scenes[i + 1].id,
      type: "fade",
    });
  }
});

export function getTemplatesByCategory(category: TemplateCategory): ProjectTemplate[] {
  return projectTemplates.filter((t) => t.category === category);
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Product Ad", "Social Media", "Event", "Personal", "Presentation", "Creative",
];
```

**Step 2: Commit**

```bash
git add lib/templates/project-templates.ts
git commit -m "feat: add scene-based project templates across 6 categories"
```

---

## Task 6: Build Wizard UI - Shell and Step Navigation

**Files:**
- Create: `components/wizard/WizardShell.tsx`
- Create: `components/wizard/StepNavigation.tsx`

**Step 1: Create the wizard shell (layout + step state)**

The shell manages which step is active and provides the 2-zone layout (preview left, wizard right).

**Step 2: Create the step navigation bar**

Horizontal progress bar with clickable step indicators.

**Step 3: Commit**

```bash
git add components/wizard/
git commit -m "feat: add wizard shell and step navigation components"
```

---

## Task 7: Build Wizard Step 1 - Start/Template Selection

**Files:**
- Create: `components/wizard/steps/StartStep.tsx`

**Step 1: Create the start step**

Grid of template cards organized by category. Each card shows name, description, scene count, color preview. "Start from Scratch" button creates empty project. Selecting a template calls `loadTemplate()` and advances to Step 2.

**Step 2: Commit**

```bash
git add components/wizard/steps/StartStep.tsx
git commit -m "feat: add wizard Step 1 - template selection"
```

---

## Task 8: Build Wizard Step 2 - Scene Editor

**Files:**
- Create: `components/wizard/steps/ScenesStep.tsx`
- Create: `components/wizard/SceneCard.tsx`
- Create: `components/wizard/SceneContentEditor.tsx`
- Create: `components/wizard/AddSceneModal.tsx`

**Step 1: Create the scenes step**

Shows the scene sequence as vertical cards. Each card is expandable to show the per-scene content editor. "Add Scene" button opens a modal with the 14 scene types from `SCENE_LIBRARY`.

**Step 2: Create SceneCard**

Displays scene type icon, name, duration. Click to expand. Drag handle for reorder. Delete button. Duration adjuster.

**Step 3: Create SceneContentEditor**

Dynamic form that renders different inputs based on scene type. Uses a switch on `scene.type` to render the appropriate fields from the scene's config interface (e.g., TextRevealConfig fields for textReveal, GalleryConfig fields for gallery).

**Step 4: Create AddSceneModal**

Grid of scene types from SCENE_LIBRARY, grouped by category (text, visual, transition, data, branding). Click to add.

**Step 5: Commit**

```bash
git add components/wizard/steps/ScenesStep.tsx components/wizard/SceneCard.tsx components/wizard/SceneContentEditor.tsx components/wizard/AddSceneModal.tsx
git commit -m "feat: add wizard Step 2 - scene editing with per-scene content forms"
```

---

## Task 9: Build Wizard Step 3 - Style

**Files:**
- Create: `components/wizard/steps/StyleStep.tsx`

**Step 1: Create the style step**

Consolidates the old Colors, Typography, Animation, and Transitions tabs into one cohesive panel:
- Color palette section (4 colors: primary, accent, background, text) with presets + custom picker
- Font picker (single font for consistency, weight selector)
- Animation style picker (5 styles with visual indicators)
- Transition style between each scene pair

**Step 2: Commit**

```bash
git add components/wizard/steps/StyleStep.tsx
git commit -m "feat: add wizard Step 3 - global style configuration"
```

---

## Task 10: Build Wizard Step 4 - Fine-tune

**Files:**
- Create: `components/wizard/steps/FineTuneStep.tsx`

**Step 1: Create the fine-tune step**

Collapsible accordion sections for advanced controls:
- Per-scene advanced settings (click a scene to expand its advanced options)
- Audio settings (music URL, volume slider, fade durations)
- Format settings (aspect ratio change)
- Per-scene background override (image/video URL)

**Step 2: Commit**

```bash
git add components/wizard/steps/FineTuneStep.tsx
git commit -m "feat: add wizard Step 4 - fine-tune advanced settings"
```

---

## Task 11: Build Wizard Step 5 - Export

**Files:**
- Create: `components/wizard/steps/ExportStep.tsx`

**Step 1: Create the export step**

Adapts the existing ExportTab logic to work with ProjectConfig:
- Format summary (resolution, scene count, total duration)
- Quality preset selector (Draft/Standard/High/Ultra)
- Render button
- Progress indicator
- Download link

**Step 2: Commit**

```bash
git add components/wizard/steps/ExportStep.tsx
git commit -m "feat: add wizard Step 5 - export and render"
```

---

## Task 12: Wire Up the New Page

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

**Step 1: Replace the old page with the wizard layout**

Replace the 3-panel layout in `app/page.tsx` with the WizardShell component. The page becomes simple: just renders `<WizardShell />`.

**Step 2: Swap context provider in layout**

In `app/layout.tsx`, replace `<VideoConfigProvider>` with `<ProjectConfigProvider>`.

**Step 3: Update metadata**

Change title from "Remotion Video Ad Generator" to "Video Creator" and update description.

**Step 4: Verify the app loads**

Run: `cd "/c/AI/video project" && npm run dev`
Open http://localhost:3000 and verify the wizard renders.

**Step 5: Commit**

```bash
git add app/page.tsx app/layout.tsx
git commit -m "feat: wire up wizard UI as main page with ProjectConfigProvider"
```

---

## Task 13: Update Remotion Root for New Composition

**Files:**
- Modify: `src/Root.tsx`

**Step 1: Register DynamicComposition as primary**

Add a `"Video"` composition that uses `DynamicComposition` with `calculateMetadata` based on `ProjectConfig`. Keep the old `"VideoAd"` composition for backwards compatibility.

**Step 2: Commit**

```bash
git add src/Root.tsx
git commit -m "feat: register DynamicComposition in Remotion root"
```

---

## Task 14: Clean Up Old Ad-Specific Code

**Files:**
- Delete: `src/AdComposition/AdComposition.tsx`
- Delete: `src/AdComposition/Scene1Chaos.tsx`
- Delete: `src/AdComposition/Scene2Solution.tsx`
- Delete: `src/AdComposition/Scene3Zen.tsx`
- Delete: `src/AdComposition/DeviceSVG.tsx`
- Delete: Old editor tab components no longer needed (components/editor/tabs/*)
- Delete: Old editor panel components replaced by wizard (CustomizationPanel, TemplateSelector, etc.)

**Step 1: Remove old AdComposition directory**

Delete the entire `src/AdComposition/` directory.

**Step 2: Remove old editor components**

Delete components that are fully replaced by wizard steps:
- `components/editor/CustomizationPanel.tsx` and all tabs in `components/editor/tabs/`
- `components/editor/TemplateSelector.tsx`
- `components/editor/PreviewPanel.tsx`
- `components/editor/SceneLibraryPanel.tsx`
- `components/editor/CollaborationPanel.tsx`
- `components/editor/WizardOnboarding.tsx`

Keep: `components/editor/TimelineEditor.tsx` (may be reused), `components/editor/UndoRedoControls.tsx`

**Step 3: Remove old template files**

The 19 individual template files in `lib/templates/` can be removed since `project-templates.ts` replaces them. Keep `lib/templates/index.ts` but update it to re-export from `project-templates.ts`.

**Step 4: Verify build**

Run: `cd "/c/AI/video project" && npx tsc --noEmit --pretty 2>&1 | head -30`
Fix any remaining import references to deleted files.

**Step 5: Commit**

```bash
git add -A
git commit -m "refactor: remove old ad-specific composition and editor components"
```

---

## Task 15: Update Storage Layer

**Files:**
- Modify: `lib/storage.ts`

**Step 1: Update storage to use ProjectConfig**

Change `SavedConfig` to store `ProjectConfig` instead of `VideoConfig`. Update the storage key to avoid conflicts with old data.

**Step 2: Commit**

```bash
git add lib/storage.ts
git commit -m "refactor: update storage layer for ProjectConfig"
```

---

## Task 16: End-to-End Smoke Test

**Step 1: Start dev server and verify full flow**

Run: `cd "/c/AI/video project" && npm run dev`

Test the complete wizard flow:
1. Page loads with Step 1 (template selection)
2. Select a template - scenes populate, advance to Step 2
3. Scene cards are visible, expandable, content editable
4. Add a new scene from the library
5. Advance to Step 3 - change colors and font
6. Preview updates in real-time throughout
7. Advance to Step 5 - export panel renders

**Step 2: Fix any issues found**

**Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete UI redesign - general-purpose video creator with wizard UI"
```

---

## Execution Order Summary

| Task | Description | Dependencies |
|------|-------------|-------------|
| 1 | ProjectConfig type | None |
| 2 | ProjectConfigContext | Task 1 |
| 3 | DynamicComposition renderer | Task 1 |
| 4 | ProjectVideoPlayer | Task 3 |
| 5 | New template system | Task 1 |
| 6 | Wizard shell + navigation | None (UI only) |
| 7 | Step 1: Start/Templates | Tasks 2, 5, 6 |
| 8 | Step 2: Scene Editor | Tasks 2, 6 |
| 9 | Step 3: Style | Tasks 2, 6 |
| 10 | Step 4: Fine-tune | Tasks 2, 6 |
| 11 | Step 5: Export | Tasks 2, 4, 6 |
| 12 | Wire up page | Tasks 2, 4, 6-11 |
| 13 | Update Remotion Root | Task 3 |
| 14 | Clean up old code | Task 12 |
| 15 | Update storage | Task 2 |
| 16 | Smoke test | All |

**Parallelizable groups:**
- **Group A (data layer):** Tasks 1 → 2, 3, 5 (in parallel after 1)
- **Group B (UI components):** Task 6 → Tasks 7, 8, 9, 10, 11 (in parallel after 6)
- **Group C (integration):** Tasks 4, 12, 13 (after A and B)
- **Group D (cleanup):** Tasks 14, 15, 16 (sequential, after C)
