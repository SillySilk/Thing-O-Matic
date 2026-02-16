'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Input } from "@/components/ui/Input";

export const VisualTab: React.FC = () => {
  const { config, updateVisual, updateBackgrounds } = useVideoConfig();

  const patternOptions: Array<{value: "solid" | "gradient" | "noise" | "grid" | "stripes", label: string}> = [
    { value: "solid", label: "Solid" },
    { value: "gradient", label: "Gradient" },
    { value: "noise", label: "Noise" },
    { value: "grid", label: "Grid" },
    { value: "stripes", label: "Stripes" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Particle Effects</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Show Particles
            </label>
            <input
              type="checkbox"
              checked={config.visual.showParticles}
              onChange={(e) => updateVisual({ showParticles: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
          </div>

          {config.visual.showParticles && (
            <>
              <Input
                label="Dust Particle Count (Scene 1)"
                type="number"
                min="0"
                max="100"
                value={config.visual.dustParticleCount}
                onChange={(e) => updateVisual({ dustParticleCount: parseInt(e.target.value) || 0 })}
              />
              <Input
                label="Sparkle Count (Scene 3)"
                type="number"
                min="0"
                max="30"
                value={config.visual.sparkleCount}
                onChange={(e) => updateVisual({ sparkleCount: parseInt(e.target.value) || 0 })}
              />
            </>
          )}

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Show Sparkles
            </label>
            <input
              type="checkbox"
              checked={config.visual.showSparkles}
              onChange={(e) => updateVisual({ showSparkles: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Particle Physics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Particle Physics</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Gravity ({config.visual.particlePhysics.gravity.toFixed(2)})
            </label>
            <input
              type="range"
              min="-1"
              max="1"
              step="0.05"
              value={config.visual.particlePhysics.gravity}
              onChange={(e) => updateVisual({
                particlePhysics: { ...config.visual.particlePhysics, gravity: parseFloat(e.target.value) }
              })}
              className="w-full"
            />
            <p className="text-xs text-gray-500 mt-1">Negative = float up, Positive = fall down</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Wind Speed ({config.visual.particlePhysics.windSpeed.toFixed(2)})
            </label>
            <input
              type="range"
              min="-1"
              max="1"
              step="0.05"
              value={config.visual.particlePhysics.windSpeed}
              onChange={(e) => updateVisual({
                particlePhysics: { ...config.visual.particlePhysics, windSpeed: parseFloat(e.target.value) }
              })}
              className="w-full"
            />
            <p className="text-xs text-gray-500 mt-1">Negative = left, Positive = right</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Turbulence ({config.visual.particlePhysics.turbulence.toFixed(2)})
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={config.visual.particlePhysics.turbulence}
              onChange={(e) => updateVisual({
                particlePhysics: { ...config.visual.particlePhysics, turbulence: parseFloat(e.target.value) }
              })}
              className="w-full"
            />
            <p className="text-xs text-gray-500 mt-1">Random chaotic movement intensity</p>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Fade In
            </label>
            <input
              type="checkbox"
              checked={config.visual.particlePhysics.fadeIn}
              onChange={(e) => updateVisual({
                particlePhysics: { ...config.visual.particlePhysics, fadeIn: e.target.checked }
              })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Fade Out
            </label>
            <input
              type="checkbox"
              checked={config.visual.particlePhysics.fadeOut}
              onChange={(e) => updateVisual({
                particlePhysics: { ...config.visual.particlePhysics, fadeOut: e.target.checked }
              })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Device Settings</h3>
        <Input
          label="Device Size (Scene 2)"
          type="number"
          min="100"
          max="300"
          value={config.visual.deviceSize}
          onChange={(e) => updateVisual({ deviceSize: parseInt(e.target.value) || 180 })}
        />
        <p className="text-sm text-gray-500 mt-2">
          Size of the animated device in pixels (100-300)
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Background Patterns</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scene 1 Pattern (Problem)
            </label>
            <select
              value={config.backgrounds.scene1Pattern}
              onChange={(e) => updateBackgrounds({ scene1Pattern: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            >
              {patternOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scene 3 Pattern (Brand)
            </label>
            <select
              value={config.backgrounds.scene3Pattern}
              onChange={(e) => updateBackgrounds({ scene3Pattern: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            >
              {patternOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-3">
          Choose different background textures for visual variety
        </p>
      </div>
    </div>
  );
};
