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
  updateFormat: (aspectRatio: ProjectConfig["format"]["aspectRatio"]) => void;
  updateGlobalStyle: (updates: Partial<ProjectConfig["globalStyle"]>) => void;
  updateGlobalColors: (updates: Partial<ProjectConfig["globalStyle"]["defaultColors"]>) => void;
  updateAudio: (updates: Partial<ProjectConfig["audio"]>) => void;
  addScene: (type: SceneType, index?: number) => void;
  removeScene: (sceneId: string) => void;
  reorderScenes: (fromIndex: number, toIndex: number) => void;
  updateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  updateSceneConfig: (sceneId: string, configUpdates: Partial<SceneConfig>) => void;
  updateTransition: (fromSceneId: string, toSceneId: string, type: ProjectConfig["transitions"][0]["type"]) => void;
  loadTemplate: (project: ProjectConfig) => void;
  resetProject: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const ProjectConfigContext = createContext<ProjectConfigContextType | undefined>(undefined);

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

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProjectInternal(JSON.parse(stored));
    } catch {}
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(project)); } catch {}
    }
  }, [project, isLoaded]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) { redo(); } else { undo(); }
      } else if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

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

  const updateGlobalColors = useCallback((updates: Partial<ProjectConfig["globalStyle"]["defaultColors"]>) => {
    setProject({
      ...project,
      globalStyle: {
        ...project.globalStyle,
        defaultColors: { ...project.globalStyle.defaultColors, ...updates },
      },
    });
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
        t.fromSceneId === fromSceneId && t.toSceneId === toSceneId ? { ...t, type } : t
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
        project, updateFormat, updateGlobalStyle, updateGlobalColors, updateAudio,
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
