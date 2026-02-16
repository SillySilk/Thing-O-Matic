'use client';

import React, { useState, useRef, useCallback } from "react";
import { SceneDefinition, SceneType, createScene, SCENE_LIBRARY } from "@/lib/types/scenes";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";

interface TimelineEditorProps {
  scenes: SceneDefinition[];
  onScenesChange: (scenes: SceneDefinition[]) => void;
  currentFrame?: number;
  onSeek?: (frame: number) => void;
}

export const TimelineEditor: React.FC<TimelineEditorProps> = ({
  scenes,
  onScenesChange,
  currentFrame = 0,
  onSeek,
}) => {
  useVideoConfig(); // Context for future features
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
  const [isResizing, setIsResizing] = useState<{ index: number; edge: "start" | "end" } | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);
  const fps = 30;

  // Calculate cumulative start frames for each scene
  const sceneStarts = scenes.reduce<number[]>((acc, scene, i) => {
    if (i === 0) return [0];
    return [...acc, acc[i - 1] + scenes[i - 1].duration];
  }, []);

  // Get scene color based on type
  const getSceneColor = (type: SceneType) => {
    const colorMap: Record<SceneType, string> = {
      textReveal: "#3B82F6",
      splitScreen: "#8B5CF6",
      productShowcase: "#EC4899",
      featureList: "#10B981",
      countdown: "#F59E0B",
      testimonial: "#6366F1",
      callToAction: "#EF4444",
      transition: "#6B7280",
      logoReveal: "#F59E0B",
      statistics: "#14B8A6",
      beforeAfter: "#F97316",
      gallery: "#A855F7",
      particles: "#FBBF24",
      kinetic: "#06B6D4",
      canvas: "#10B981",
    };
    return colorMap[type] || "#6B7280";
  };

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (draggedIndex !== null && draggedIndex !== index) {
      setDropTargetIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDropTargetIndex(null);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDropTargetIndex(null);
      return;
    }

    const newScenes = [...scenes];
    const [movedScene] = newScenes.splice(draggedIndex, 1);
    const adjustedIndex = targetIndex > draggedIndex ? targetIndex - 1 : targetIndex;
    newScenes.splice(adjustedIndex, 0, movedScene);

    onScenesChange(newScenes);
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

  // Scene manipulation
  const handleDeleteScene = (index: number) => {
    const newScenes = scenes.filter((_, i) => i !== index);
    onScenesChange(newScenes);
    if (scenes[index].id === selectedSceneId) {
      setSelectedSceneId(null);
    }
  };

  const handleDuplicateScene = (index: number) => {
    const scene = scenes[index];
    const duplicatedScene: SceneDefinition = {
      ...scene,
      id: `scene-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: `${scene.name} (Copy)`,
    };
    const newScenes = [...scenes];
    newScenes.splice(index + 1, 0, duplicatedScene);
    onScenesChange(newScenes);
  };

  const handleUpdateDuration = (index: number, newDuration: number) => {
    const minDuration = 15; // 0.5 seconds minimum
    const maxDuration = 300; // 10 seconds maximum
    const clampedDuration = Math.max(minDuration, Math.min(maxDuration, newDuration));

    const newScenes = scenes.map((scene, i) =>
      i === index ? { ...scene, duration: clampedDuration } : scene
    );
    onScenesChange(newScenes);
  };

  // Timeline click to seek
  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current || !onSeek || isResizing) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const frame = Math.round(percentage * totalDuration);
    onSeek(Math.max(0, Math.min(totalDuration, frame)));
  };

  // Resize handlers
  const handleResizeStart = (e: React.MouseEvent, index: number, edge: "start" | "end") => {
    e.stopPropagation();
    setIsResizing({ index, edge });
  };

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing || !timelineRef.current) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const frame = Math.round(percentage * totalDuration);

    const { index, edge } = isResizing;
    const scene = scenes[index];
    const startFrame = sceneStarts[index];

    if (edge === "end") {
      const newDuration = frame - startFrame;
      handleUpdateDuration(index, newDuration);
    } else if (edge === "start" && index > 0) {
      // Adjust both this scene and the previous one
      const prevScene = scenes[index - 1];
      const prevStart = sceneStarts[index - 1];
      const newPrevDuration = frame - prevStart;
      const durationDiff = newPrevDuration - prevScene.duration;

      if (newPrevDuration >= 15 && scene.duration - durationDiff >= 15) {
        const newScenes = scenes.map((s, i) => {
          if (i === index - 1) return { ...s, duration: newPrevDuration };
          if (i === index) return { ...s, duration: s.duration - durationDiff };
          return s;
        });
        onScenesChange(newScenes);
      }
    }
  }, [isResizing, scenes, sceneStarts, totalDuration, onScenesChange]);

  const handleResizeEnd = useCallback(() => {
    setIsResizing(null);
  }, []);

  // Attach resize event listeners
  React.useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", handleResizeMove);
      window.addEventListener("mouseup", handleResizeEnd);
      return () => {
        window.removeEventListener("mousemove", handleResizeMove);
        window.removeEventListener("mouseup", handleResizeEnd);
      };
    }
  }, [isResizing, handleResizeMove, handleResizeEnd]);

  // Calculate playhead position
  const playheadPosition = totalDuration > 0 ? (currentFrame / totalDuration) * 100 : 0;

  // Format time
  const formatTime = (frames: number) => {
    const seconds = frames / fps;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.round((seconds % 1) * 10);
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, "0")}.${ms}` : `${secs}.${ms}s`;
  };

  return (
    <div className="bg-gray-900 rounded-xl p-4 select-none">
      {/* Timeline Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-medium text-white">Timeline</h3>
          <span className="text-xs text-gray-400">
            {scenes.length} scene{scenes.length !== 1 ? "s" : ""} • {formatTime(totalDuration)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">
            {formatTime(currentFrame)}
          </span>
        </div>
      </div>

      {/* Time Ruler */}
      <div className="relative h-6 mb-2 border-b border-gray-700">
        {totalDuration > 0 && Array.from({ length: Math.ceil(totalDuration / fps) + 1 }).map((_, i) => {
          const frame = i * fps;
          const position = (frame / totalDuration) * 100;
          if (position > 100) return null;
          return (
            <div
              key={i}
              className="absolute flex flex-col items-center"
              style={{ left: `${position}%` }}
            >
              <div className="w-px h-2 bg-gray-600" />
              <span className="text-[10px] text-gray-500 mt-0.5">{i}s</span>
            </div>
          );
        })}
      </div>

      {/* Timeline Track */}
      <div
        ref={timelineRef}
        className="relative h-16 bg-gray-800 rounded-lg overflow-hidden cursor-pointer"
        onClick={handleTimelineClick}
      >
        {/* Scene blocks */}
        {scenes.map((scene, index) => {
          const startPercent = (sceneStarts[index] / totalDuration) * 100;
          const widthPercent = (scene.duration / totalDuration) * 100;
          const isSelected = scene.id === selectedSceneId;
          const isDragged = draggedIndex === index;
          const isDropTarget = dropTargetIndex === index;

          return (
            <div
              key={scene.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSceneId(scene.id);
              }}
              className={`absolute top-1 bottom-1 rounded-md cursor-grab active:cursor-grabbing transition-all ${
                isDragged ? "opacity-50 scale-95" : ""
              } ${isDropTarget ? "ring-2 ring-white ring-offset-1 ring-offset-gray-800" : ""} ${
                isSelected ? "ring-2 ring-blue-400" : ""
              }`}
              style={{
                left: `${startPercent}%`,
                width: `${widthPercent}%`,
                backgroundColor: getSceneColor(scene.type),
                minWidth: 40,
              }}
            >
              {/* Scene Content */}
              <div className="absolute inset-0 flex items-center px-2 overflow-hidden">
                <span className="text-xs font-medium text-white truncate drop-shadow">
                  {scene.name}
                </span>
              </div>

              {/* Resize handles */}
              <div
                className="absolute left-0 top-0 bottom-0 w-2 cursor-ew-resize hover:bg-white/20"
                onMouseDown={(e) => handleResizeStart(e, index, "start")}
              />
              <div
                className="absolute right-0 top-0 bottom-0 w-2 cursor-ew-resize hover:bg-white/20"
                onMouseDown={(e) => handleResizeStart(e, index, "end")}
              />
            </div>
          );
        })}

        {/* Playhead */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10 pointer-events-none"
          style={{ left: `${playheadPosition}%` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full" />
        </div>

        {/* Empty state */}
        {scenes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm text-gray-500">
              Drag scenes here or add from the Scenes tab
            </span>
          </div>
        )}
      </div>

      {/* Scene Actions (when selected) */}
      {selectedSceneId && (
        <div className="mt-3 flex items-center gap-2">
          {(() => {
            const selectedIndex = scenes.findIndex(s => s.id === selectedSceneId);
            const selectedScene = scenes[selectedIndex];
            if (!selectedScene) return null;

            return (
              <>
                <span className="text-xs text-gray-400 flex-shrink-0">
                  {selectedScene.name}
                </span>
                <div className="flex-1" />
                <div className="flex items-center gap-1">
                  <label className="text-xs text-gray-400">Duration:</label>
                  <input
                    type="number"
                    value={(selectedScene.duration / fps).toFixed(1)}
                    onChange={(e) => handleUpdateDuration(selectedIndex, parseFloat(e.target.value) * fps)}
                    className="w-16 px-2 py-1 text-xs bg-gray-800 border border-gray-700 rounded text-white"
                    step="0.1"
                    min="0.5"
                    max="10"
                  />
                  <span className="text-xs text-gray-400">s</span>
                </div>
                <button
                  onClick={() => handleDuplicateScene(selectedIndex)}
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                  title="Duplicate"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDeleteScene(selectedIndex)}
                  className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded"
                  title="Delete"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
                <button
                  onClick={() => setSelectedSceneId(null)}
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded"
                  title="Deselect"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </>
            );
          })()}
        </div>
      )}

      {/* Quick Add */}
      <div className="mt-3 pt-3 border-t border-gray-700">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-xs text-gray-400 flex-shrink-0">Quick add:</span>
          {SCENE_LIBRARY.slice(0, 6).map((sceneMeta) => (
            <button
              key={sceneMeta.type}
              onClick={() => {
                const newScene = createScene(sceneMeta.type);
                onScenesChange([...scenes, newScene]);
              }}
              className="flex-shrink-0 px-2 py-1 text-xs rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 transition-colors"
            >
              + {sceneMeta.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
