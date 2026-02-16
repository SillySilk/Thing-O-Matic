'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { ANIMATION_STYLES } from "@/lib/types/video-config";

export const AnimationTab: React.FC = () => {
  const { config, updateAnimation } = useVideoConfig();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Animation Style</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose the animation timing curve for all movements and transitions.
        </p>

        <div className="grid grid-cols-1 gap-3">
          {Object.values(ANIMATION_STYLES).map((styleConfig) => {
            const isSelected = config.animation.style === styleConfig.name;

            return (
              <button
                key={styleConfig.name}
                onClick={() => updateAnimation({ style: styleConfig.name })}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className={`text-base font-bold ${isSelected ? "text-blue-600" : "text-gray-900"}`}>
                      {styleConfig.label}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {styleConfig.description}
                    </div>
                  </div>
                  {isSelected && (
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>

                <div className="text-xs text-gray-400 mt-2 grid grid-cols-3 gap-2">
                  <div>
                    <span className="font-medium">Damping:</span> {styleConfig.springDamping}
                  </div>
                  <div>
                    <span className="font-medium">Stiffness:</span> {styleConfig.springStiffness}
                  </div>
                  <div>
                    <span className="font-medium">Mass:</span> {styleConfig.springMass}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">Animation Guide</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• <strong>Smooth:</strong> Professional, subtle animations</li>
          <li>• <strong>Bouncy:</strong> Playful overshoot effect</li>
          <li>• <strong>Sharp:</strong> Quick, energetic movements</li>
          <li>• <strong>Elastic:</strong> Rubber-band bounce</li>
          <li>• <strong>Linear:</strong> Constant speed, mechanical feel</li>
        </ul>
      </div>
    </div>
  );
};
