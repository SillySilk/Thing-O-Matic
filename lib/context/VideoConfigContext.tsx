'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";
import { VideoConfig, DEFAULT_CONFIG } from "../types/video-config";
import { saveCurrentConfig, loadCurrentConfig } from "../storage";

const MAX_HISTORY_SIZE = 50;
const THROTTLE_MS = 300;

interface VideoConfigContextType {
  config: VideoConfig;
  updateConfig: (updates: Partial<VideoConfig>) => void;
  updateFormat: (updates: Partial<VideoConfig['format']>) => void;
  updateAnimation: (updates: Partial<VideoConfig['animation']>) => void;
  updateTypography: (updates: Partial<VideoConfig['typography']>) => void;
  updateTextEffects: (updates: Partial<VideoConfig['textEffects']>) => void;
  updateText: (updates: Partial<VideoConfig['text']>) => void;
  updateColors: (updates: Partial<VideoConfig['colors']>) => void;
  updateBackgrounds: (updates: Partial<VideoConfig['backgrounds']>) => void;
  updateTiming: (updates: Partial<VideoConfig['timing']>) => void;
  updateVisual: (updates: Partial<VideoConfig['visual']>) => void;
  updateTransitions: (updates: Partial<VideoConfig['transitions']>) => void;
  updateAssets: (updates: Partial<VideoConfig['assets']>) => void;
  updateAudio: (updates: Partial<VideoConfig['audio']>) => void;
  updateTextAnimations: (updates: Partial<VideoConfig['textAnimations']>) => void;
  resetConfig: () => void;
  loadTemplate: (templateConfig: VideoConfig) => void;
  // History functions
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  historyLength: number;
}

const VideoConfigContext = createContext<VideoConfigContextType | undefined>(undefined);

export function VideoConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfigInternal] = useState<VideoConfig>(DEFAULT_CONFIG);
  const [past, setPast] = useState<VideoConfig[]>([]);
  const [future, setFuture] = useState<VideoConfig[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Throttle refs
  const lastUpdateTime = useRef<number>(0);
  const pendingConfig = useRef<VideoConfig | null>(null);
  const throttleTimeout = useRef<NodeJS.Timeout | null>(null);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadCurrentConfig();
    if (saved) {
      setConfigInternal(saved);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change (after initial load)
  useEffect(() => {
    if (isLoaded) {
      saveCurrentConfig(config);
    }
  }, [config, isLoaded]);

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [past, future, config]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (throttleTimeout.current) {
        clearTimeout(throttleTimeout.current);
      }
    };
  }, []);

  // Commit an update to history
  const commitToHistory = useCallback((newConfig: VideoConfig, currentConfig: VideoConfig) => {
    if (JSON.stringify(currentConfig) === JSON.stringify(newConfig)) {
      return;
    }

    setPast((prev) => {
      const newPast = [...prev, currentConfig];
      if (newPast.length > MAX_HISTORY_SIZE) {
        newPast.shift();
      }
      return newPast;
    });
    setFuture([]);
  }, []);

  // Internal set with history tracking
  const setConfig = useCallback((newConfig: VideoConfig, skipHistory: boolean = false) => {
    if (skipHistory) {
      setConfigInternal(newConfig);
      return;
    }

    const now = Date.now();
    const timeSinceLastUpdate = now - lastUpdateTime.current;

    if (timeSinceLastUpdate < THROTTLE_MS) {
      // Update pending and set a timeout to commit
      if (!pendingConfig.current) {
        // Store the current config before any changes
        pendingConfig.current = config;
      }

      if (!throttleTimeout.current) {
        throttleTimeout.current = setTimeout(() => {
          if (pendingConfig.current) {
            commitToHistory(newConfig, pendingConfig.current);
            pendingConfig.current = null;
          }
          throttleTimeout.current = null;
          lastUpdateTime.current = Date.now();
        }, THROTTLE_MS);
      }

      setConfigInternal(newConfig);
      return;
    }

    lastUpdateTime.current = now;
    commitToHistory(newConfig, config);
    setConfigInternal(newConfig);
  }, [config, commitToHistory]);

  const undo = useCallback(() => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    setPast((prev) => prev.slice(0, -1));
    setFuture((prev) => [config, ...prev]);
    setConfigInternal(previous);
  }, [past, config]);

  const redo = useCallback(() => {
    if (future.length === 0) return;

    const next = future[0];
    setFuture((prev) => prev.slice(1));
    setPast((prev) => [...prev, config]);
    setConfigInternal(next);
  }, [future, config]);

  const updateConfig = useCallback((updates: Partial<VideoConfig>) => {
    setConfig({ ...config, ...updates });
  }, [config, setConfig]);

  const updateFormat = useCallback((updates: Partial<VideoConfig['format']>) => {
    setConfig({
      ...config,
      format: { ...config.format, ...updates },
    });
  }, [config, setConfig]);

  const updateAnimation = useCallback((updates: Partial<VideoConfig['animation']>) => {
    setConfig({
      ...config,
      animation: { ...config.animation, ...updates },
    });
  }, [config, setConfig]);

  const updateTypography = useCallback((updates: Partial<VideoConfig['typography']>) => {
    setConfig({
      ...config,
      typography: { ...config.typography, ...updates },
    });
  }, [config, setConfig]);

  const updateTextEffects = useCallback((updates: Partial<VideoConfig['textEffects']>) => {
    setConfig({
      ...config,
      textEffects: { ...config.textEffects, ...updates },
    });
  }, [config, setConfig]);

  const updateText = useCallback((updates: Partial<VideoConfig['text']>) => {
    setConfig({
      ...config,
      text: { ...config.text, ...updates },
    });
  }, [config, setConfig]);

  const updateColors = useCallback((updates: Partial<VideoConfig['colors']>) => {
    setConfig({
      ...config,
      colors: { ...config.colors, ...updates },
    });
  }, [config, setConfig]);

  const updateBackgrounds = useCallback((updates: Partial<VideoConfig['backgrounds']>) => {
    setConfig({
      ...config,
      backgrounds: { ...config.backgrounds, ...updates },
    });
  }, [config, setConfig]);

  const updateTiming = useCallback((updates: Partial<VideoConfig['timing']>) => {
    setConfig({
      ...config,
      timing: { ...config.timing, ...updates },
    });
  }, [config, setConfig]);

  const updateVisual = useCallback((updates: Partial<VideoConfig['visual']>) => {
    setConfig({
      ...config,
      visual: { ...config.visual, ...updates },
    });
  }, [config, setConfig]);

  const updateTransitions = useCallback((updates: Partial<VideoConfig['transitions']>) => {
    setConfig({
      ...config,
      transitions: { ...config.transitions, ...updates },
    });
  }, [config, setConfig]);

  const updateAssets = useCallback((updates: Partial<VideoConfig['assets']>) => {
    setConfig({
      ...config,
      assets: { ...config.assets, ...updates },
    });
  }, [config, setConfig]);

  const updateAudio = useCallback((updates: Partial<VideoConfig['audio']>) => {
    setConfig({
      ...config,
      audio: { ...config.audio, ...updates },
    });
  }, [config, setConfig]);

  const updateTextAnimations = useCallback((updates: Partial<VideoConfig['textAnimations']>) => {
    setConfig({
      ...config,
      textAnimations: { ...config.textAnimations, ...updates },
    });
  }, [config, setConfig]);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
    setPast([]);
    setFuture([]);
  }, [setConfig]);

  const loadTemplate = useCallback((templateConfig: VideoConfig) => {
    setConfig(templateConfig);
  }, [setConfig]);

  return (
    <VideoConfigContext.Provider
      value={{
        config,
        updateConfig,
        updateFormat,
        updateAnimation,
        updateTypography,
        updateTextEffects,
        updateText,
        updateColors,
        updateBackgrounds,
        updateTiming,
        updateVisual,
        updateTransitions,
        updateAssets,
        updateAudio,
        updateTextAnimations,
        resetConfig,
        loadTemplate,
        undo,
        redo,
        canUndo,
        canRedo,
        historyLength: past.length,
      }}
    >
      {children}
    </VideoConfigContext.Provider>
  );
}

export function useVideoConfig() {
  const context = useContext(VideoConfigContext);
  if (!context) {
    throw new Error("useVideoConfig must be used within VideoConfigProvider");
  }
  return context;
}
