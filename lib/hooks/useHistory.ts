'use client';

import { useState, useCallback, useRef, useEffect } from "react";
import { VideoConfig } from "../types/video-config";

interface HistoryState {
  past: VideoConfig[];
  present: VideoConfig;
  future: VideoConfig[];
}

const MAX_HISTORY_SIZE = 50; // Maximum number of undo states

export function useHistory(initialState: VideoConfig) {
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: initialState,
    future: [],
  });

  // Throttle updates to avoid too many history entries
  const lastUpdateTime = useRef<number>(0);
  const pendingUpdate = useRef<VideoConfig | null>(null);
  const throttleTimeout = useRef<NodeJS.Timeout | null>(null);
  const THROTTLE_MS = 300; // Minimum time between history entries

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  // Set the present state, adding to history
  const set = useCallback((newPresent: VideoConfig, skipHistory: boolean = false) => {
    if (skipHistory) {
      setHistory((prev) => ({
        ...prev,
        present: newPresent,
      }));
      return;
    }

    const now = Date.now();
    const timeSinceLastUpdate = now - lastUpdateTime.current;

    // If updates are coming too fast, just update pending
    if (timeSinceLastUpdate < THROTTLE_MS) {
      pendingUpdate.current = newPresent;

      // Set up a timeout to commit the pending update
      if (!throttleTimeout.current) {
        throttleTimeout.current = setTimeout(() => {
          if (pendingUpdate.current) {
            commitUpdate(pendingUpdate.current);
            pendingUpdate.current = null;
          }
          throttleTimeout.current = null;
        }, THROTTLE_MS);
      }

      // Still update present immediately for responsive UI
      setHistory((prev) => ({
        ...prev,
        present: newPresent,
      }));
      return;
    }

    commitUpdate(newPresent);
  }, []);

  const commitUpdate = useCallback((newPresent: VideoConfig) => {
    lastUpdateTime.current = Date.now();

    setHistory((prev) => {
      // Don't add duplicate states
      if (JSON.stringify(prev.present) === JSON.stringify(newPresent)) {
        return prev;
      }

      // Add present to past, trim if needed
      const newPast = [...prev.past, prev.present];
      if (newPast.length > MAX_HISTORY_SIZE) {
        newPast.shift();
      }

      return {
        past: newPast,
        present: newPresent,
        future: [], // Clear future on new action
      };
    });
  }, []);

  // Undo: move back in history
  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;

      const previous = prev.past[prev.past.length - 1];
      const newPast = prev.past.slice(0, -1);

      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  // Redo: move forward in history
  const redo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;

      const next = prev.future[0];
      const newFuture = prev.future.slice(1);

      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  // Reset history with a new initial state
  const reset = useCallback((newState: VideoConfig) => {
    setHistory({
      past: [],
      present: newState,
      future: [],
    });
    lastUpdateTime.current = 0;
    pendingUpdate.current = null;
    if (throttleTimeout.current) {
      clearTimeout(throttleTimeout.current);
      throttleTimeout.current = null;
    }
  }, []);

  // Clear history but keep present
  const clearHistory = useCallback(() => {
    setHistory((prev) => ({
      past: [],
      present: prev.present,
      future: [],
    }));
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (throttleTimeout.current) {
        clearTimeout(throttleTimeout.current);
      }
    };
  }, []);

  return {
    state: history.present,
    set,
    undo,
    redo,
    reset,
    clearHistory,
    canUndo,
    canRedo,
    historyLength: history.past.length,
    futureLength: history.future.length,
  };
}
