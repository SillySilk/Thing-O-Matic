'use client';

import React, { useState } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { VideoPlayer } from "../video/VideoPlayer";
import { Card } from "../ui/Card";
import { TimelineEditor } from "./TimelineEditor";
import { SceneDefinition, createScene } from "@/lib/types/scenes";

export const PreviewPanel: React.FC = () => {
  const { config } = useVideoConfig();
  const [currentFrame, setCurrentFrame] = useState(0);
  const [showTimeline, setShowTimeline] = useState(true);

  // Demo scenes for the timeline
  const [scenes, setScenes] = useState<SceneDefinition[]>(() => [
    createScene("textReveal", { name: "Hook", duration: config.timing.scene1Duration }),
    createScene("kinetic", { name: "Features", duration: config.timing.scene2Duration }),
    createScene("logoReveal", { name: "Brand", duration: config.timing.scene3Duration }),
  ]);

  return (
    <Card title="Live Preview" className="h-full flex flex-col">
      <div className="flex items-center justify-center flex-1">
        <VideoPlayer config={config} className="w-full max-w-lg" />
      </div>

      {/* Timeline Toggle */}
      <div className="flex items-center justify-between mt-4 mb-2">
        <button
          onClick={() => setShowTimeline(!showTimeline)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <svg
            className={`w-4 h-4 transition-transform ${showTimeline ? "rotate-90" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
          Timeline Editor
        </button>
        <span className="text-xs text-gray-400">
          {scenes.length} scenes
        </span>
      </div>

      {/* Timeline */}
      {showTimeline && (
        <TimelineEditor
          scenes={scenes}
          onScenesChange={setScenes}
          currentFrame={currentFrame}
          onSeek={setCurrentFrame}
        />
      )}

      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600 text-center">
          Drag scenes to reorder. Resize by dragging edges. Changes update in real-time.
        </p>
      </div>
    </Card>
  );
};
