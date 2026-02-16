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
