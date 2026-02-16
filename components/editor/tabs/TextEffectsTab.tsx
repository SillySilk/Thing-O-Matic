'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { TextEffects } from "@/lib/types/video-config";
import { ColorPicker } from "@/components/ui/ColorPicker";

export const TextEffectsTab: React.FC = () => {
  const { config, updateTextEffects } = useVideoConfig();

  const updateEffect = (
    textType: 'headline' | 'body' | 'brand',
    effectType: keyof TextEffects,
    updates: any
  ) => {
    updateTextEffects({
      [textType]: {
        ...config.textEffects[textType],
        [effectType]: {
          ...config.textEffects[textType][effectType],
          ...updates,
        },
      },
    });
  };

  const renderEffectControls = (textType: 'headline' | 'body' | 'brand', label: string) => {
    const effects = config.textEffects[textType];

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900">{label}</h3>

        {/* Stroke */}
        <div className="p-3 bg-gray-50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Text Stroke</label>
            <input
              type="checkbox"
              checked={effects.stroke.enabled}
              onChange={(e) => updateEffect(textType, 'stroke', { enabled: e.target.checked })}
              className="rounded"
            />
          </div>
          {effects.stroke.enabled && (
            <>
              <ColorPicker
                label="Stroke Color"
                value={effects.stroke.color}
                onChange={(color) => updateEffect(textType, 'stroke', { color })}
              />
              <div>
                <label className="block text-xs text-gray-600 mb-1">Width: {effects.stroke.width}px</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={effects.stroke.width}
                  onChange={(e) => updateEffect(textType, 'stroke', { width: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>

        {/* Shadow */}
        <div className="p-3 bg-gray-50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Drop Shadow</label>
            <input
              type="checkbox"
              checked={effects.shadow.enabled}
              onChange={(e) => updateEffect(textType, 'shadow', { enabled: e.target.checked })}
              className="rounded"
            />
          </div>
          {effects.shadow.enabled && (
            <>
              <ColorPicker
                label="Shadow Color"
                value={effects.shadow.color}
                onChange={(color) => updateEffect(textType, 'shadow', { color })}
              />
              <div>
                <label className="block text-xs text-gray-600 mb-1">Offset X: {effects.shadow.offsetX}px</label>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  value={effects.shadow.offsetX}
                  onChange={(e) => updateEffect(textType, 'shadow', { offsetX: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Offset Y: {effects.shadow.offsetY}px</label>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  value={effects.shadow.offsetY}
                  onChange={(e) => updateEffect(textType, 'shadow', { offsetY: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Blur: {effects.shadow.blur}px</label>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={effects.shadow.blur}
                  onChange={(e) => updateEffect(textType, 'shadow', { blur: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>

        {/* Glow */}
        <div className="p-3 bg-gray-50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Glow Effect</label>
            <input
              type="checkbox"
              checked={effects.glow.enabled}
              onChange={(e) => updateEffect(textType, 'glow', { enabled: e.target.checked })}
              className="rounded"
            />
          </div>
          {effects.glow.enabled && (
            <>
              <ColorPicker
                label="Glow Color"
                value={effects.glow.color}
                onChange={(color) => updateEffect(textType, 'glow', { color })}
              />
              <div>
                <label className="block text-xs text-gray-600 mb-1">Blur: {effects.glow.blur}px</label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={effects.glow.blur}
                  onChange={(e) => updateEffect(textType, 'glow', { blur: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>

        {/* Gradient */}
        <div className="p-3 bg-gray-50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Gradient Text</label>
            <input
              type="checkbox"
              checked={effects.gradient.enabled}
              onChange={(e) => updateEffect(textType, 'gradient', { enabled: e.target.checked })}
              className="rounded"
            />
          </div>
          {effects.gradient.enabled && (
            <>
              <ColorPicker
                label="Start Color"
                value={effects.gradient.colorStart}
                onChange={(color) => updateEffect(textType, 'gradient', { colorStart: color })}
              />
              <ColorPicker
                label="End Color"
                value={effects.gradient.colorEnd}
                onChange={(color) => updateEffect(textType, 'gradient', { colorEnd: color })}
              />
              <div>
                <label className="block text-xs text-gray-600 mb-1">Angle: {effects.gradient.angle}°</label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={effects.gradient.angle}
                  onChange={(e) => updateEffect(textType, 'gradient', { angle: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {renderEffectControls('headline', 'Headline Effects (Scene 1)')}
      {renderEffectControls('body', 'Body Effects (Scene 2)')}
      {renderEffectControls('brand', 'Brand Effects (Scene 3)')}
    </div>
  );
};
