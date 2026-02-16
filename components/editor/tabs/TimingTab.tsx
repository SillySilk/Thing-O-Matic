'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { calculateTotalDuration } from "@/lib/utils/timing";

export const TimingTab: React.FC = () => {
  const { config, updateTiming } = useVideoConfig();

  const totalDuration = calculateTotalDuration(config);
  const totalSeconds = totalDuration / 30;

  return (
    <div className="space-y-6">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm font-medium text-blue-900">
          Total Duration: {totalSeconds.toFixed(1)}s ({totalDuration} frames at 30fps)
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-gray-900">Scene 1 (Problem)</label>
          <input
            type="checkbox"
            checked={config.timing.scene1Enabled}
            onChange={(e) => updateTiming({ scene1Enabled: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded"
          />
        </div>
        {config.timing.scene1Enabled && (
          <>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration: {(config.timing.scene1Duration / 30).toFixed(1)}s
            </label>
            <input
              type="range"
              min="30"
              max="150"
              step="15"
              value={config.timing.scene1Duration}
              onChange={(e) => updateTiming({ scene1Duration: parseInt(e.target.value) })}
              className="w-full"
            />
            <p className="text-sm text-gray-500 mt-1">
              Problem/hook duration (30-150 frames)
            </p>
          </>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-gray-900">Scene 2 (Action)</label>
          <input
            type="checkbox"
            checked={config.timing.scene2Enabled}
            onChange={(e) => updateTiming({ scene2Enabled: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded"
          />
        </div>
        {config.timing.scene2Enabled && (
          <>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration: {(config.timing.scene2Duration / 30).toFixed(1)}s
            </label>
            <input
              type="range"
              min="120"
              max="300"
              step="15"
              value={config.timing.scene2Duration}
              onChange={(e) => updateTiming({ scene2Duration: parseInt(e.target.value) })}
              className="w-full"
            />
            <p className="text-sm text-gray-500 mt-1">
              Action/solution duration (120-300 frames)
            </p>
          </>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-gray-900">Scene 3 (Brand)</label>
          <input
            type="checkbox"
            checked={config.timing.scene3Enabled}
            onChange={(e) => updateTiming({ scene3Enabled: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded"
          />
        </div>
        {config.timing.scene3Enabled && (
          <>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration: {(config.timing.scene3Duration / 30).toFixed(1)}s
            </label>
            <input
              type="range"
              min="90"
              max="240"
              step="15"
              value={config.timing.scene3Duration}
              onChange={(e) => updateTiming({ scene3Duration: parseInt(e.target.value) })}
              className="w-full"
            />
            <p className="text-sm text-gray-500 mt-1">
              Brand/tagline duration (90-240 frames)
            </p>
          </>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Word Flash Speed: {(config.timing.wordFlashSpeed / 30).toFixed(2)}s per word
        </label>
        <input
          type="range"
          min="10"
          max="30"
          step="1"
          value={config.timing.wordFlashSpeed}
          onChange={(e) => updateTiming({ wordFlashSpeed: parseInt(e.target.value) })}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-1">
          How fast action words flash (10-30 frames)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Animation Speed: {config.timing.animationSpeed}x
        </label>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={config.timing.animationSpeed}
          onChange={(e) => updateTiming({ animationSpeed: parseFloat(e.target.value) })}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-1">
          Overall animation speed multiplier (0.5x-2x)
        </p>
      </div>
    </div>
  );
};
