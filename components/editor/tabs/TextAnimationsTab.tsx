'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Card } from "@/components/ui/Card";
import {
  TEXT_ANIMATIONS,
  TextAnimationType,
  TextAnimation,
} from "@/lib/types/video-config";
import { ANIMATION_PRESETS } from "@/lib/utils/textAnimations";

interface AnimationControlProps {
  label: string;
  animation: TextAnimation;
  onChange: (animation: TextAnimation) => void;
}

const AnimationControl: React.FC<AnimationControlProps> = ({
  label,
  animation,
  onChange,
}) => {
  const animationOptions = Object.values(TEXT_ANIMATIONS);

  return (
    <Card className="p-4">
      <h4 className="text-sm font-semibold mb-3">{label}</h4>

      <div className="space-y-4">
        {/* Entrance Animation */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Entrance
          </label>
          <select
            value={animation.entrance}
            onChange={(e) =>
              onChange({ ...animation, entrance: e.target.value as TextAnimationType })
            }
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {animationOptions.map((opt) => (
              <option key={opt.type} value={opt.type}>
                {opt.label} - {opt.description}
              </option>
            ))}
          </select>
        </div>

        {/* Exit Animation */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Exit
          </label>
          <select
            value={animation.exit}
            onChange={(e) =>
              onChange({ ...animation, exit: e.target.value as TextAnimationType })
            }
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {animationOptions.map((opt) => (
              <option key={opt.type} value={opt.type}>
                {opt.label} - {opt.description}
              </option>
            ))}
          </select>
        </div>

        {/* Duration Controls */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Entrance Duration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={5}
                max={60}
                value={animation.entranceDuration}
                onChange={(e) =>
                  onChange({ ...animation, entranceDuration: Number(e.target.value) })
                }
                className="flex-1"
              />
              <span className="text-xs text-gray-500 w-8">
                {Math.round(animation.entranceDuration / 30 * 10) / 10}s
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Exit Duration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={5}
                max={60}
                value={animation.exitDuration}
                onChange={(e) =>
                  onChange({ ...animation, exitDuration: Number(e.target.value) })
                }
                className="flex-1"
              />
              <span className="text-xs text-gray-500 w-8">
                {Math.round(animation.exitDuration / 30 * 10) / 10}s
              </span>
            </div>
          </div>
        </div>

        {/* Stagger (for letter/word animations) */}
        {(animation.entrance === "letterByLetter" ||
          animation.entrance === "wordByWord" ||
          animation.entrance === "typewriter") && (
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Stagger Delay
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={1}
                max={10}
                value={animation.stagger}
                onChange={(e) =>
                  onChange({ ...animation, stagger: Number(e.target.value) })
                }
                className="flex-1"
              />
              <span className="text-xs text-gray-500 w-8">
                {animation.stagger}f
              </span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export const TextAnimationsTab: React.FC = () => {
  const { config, updateTextAnimations } = useVideoConfig();

  const applyPreset = (presetName: keyof typeof ANIMATION_PRESETS) => {
    const preset = ANIMATION_PRESETS[presetName];
    updateTextAnimations({
      headline: { ...preset },
      words: { ...preset },
      brand: { ...preset },
      tagline: { ...preset },
    });
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Animation Presets</h3>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(ANIMATION_PRESETS).map(([name, preset]) => (
            <button
              key={name}
              onClick={() => applyPreset(name as keyof typeof ANIMATION_PRESETS)}
              className="px-3 py-2 text-xs bg-gray-100 hover:bg-blue-100 hover:text-blue-700 rounded-lg transition-colors capitalize"
            >
              {name}
            </button>
          ))}
        </div>
      </Card>

      {/* Individual Controls */}
      <div className="space-y-4">
        <AnimationControl
          label="Headline Animation (Scene 1)"
          animation={config.textAnimations.headline}
          onChange={(anim) => updateTextAnimations({ headline: anim })}
        />

        <AnimationControl
          label="Words Animation (Scene 2)"
          animation={config.textAnimations.words}
          onChange={(anim) => updateTextAnimations({ words: anim })}
        />

        <AnimationControl
          label="Brand Name Animation (Scene 3)"
          animation={config.textAnimations.brand}
          onChange={(anim) => updateTextAnimations({ brand: anim })}
        />

        <AnimationControl
          label="Tagline Animation (Scene 3)"
          animation={config.textAnimations.tagline}
          onChange={(anim) => updateTextAnimations({ tagline: anim })}
        />
      </div>

      {/* Tips */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h4 className="text-sm font-semibold text-blue-800 mb-2">Animation Tips</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Use "Subtle" preset for professional/corporate videos</li>
          <li>• "Dynamic" and "Playful" work great for social media</li>
          <li>• "Cinematic" adds dramatic effect with blur transitions</li>
          <li>• Letter/word animations work best with short text</li>
          <li>• Keep entrance times longer than exits for better flow</li>
        </ul>
      </Card>
    </div>
  );
};
