'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { ASPECT_RATIOS } from "@/lib/types/video-config";

export const FormatTab: React.FC = () => {
  const { config, updateFormat } = useVideoConfig();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Aspect Ratio</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose the aspect ratio for your video based on where you'll publish it.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {Object.values(ASPECT_RATIOS).map((aspectRatioConfig) => {
            const isSelected = config.format.aspectRatio === aspectRatioConfig.ratio;

            return (
              <button
                key={aspectRatioConfig.ratio}
                onClick={() => updateFormat({ aspectRatio: aspectRatioConfig.ratio })}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`text-2xl font-bold ${isSelected ? "text-blue-600" : "text-gray-900"}`}>
                    {aspectRatioConfig.ratio}
                  </div>
                  {isSelected && (
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className={`font-medium mb-1 ${isSelected ? "text-blue-900" : "text-gray-700"}`}>
                  {aspectRatioConfig.label}
                </div>
                <div className="text-xs text-gray-500">
                  {aspectRatioConfig.description}
                </div>
                <div className="text-xs text-gray-400 mt-2">
                  {aspectRatioConfig.width} × {aspectRatioConfig.height}
                </div>

                {/* Visual representation */}
                <div className="mt-3 flex items-center justify-center">
                  <div
                    className={`border-2 ${isSelected ? "border-blue-400" : "border-gray-300"}`}
                    style={{
                      width: aspectRatioConfig.width > aspectRatioConfig.height ? "60px" : `${(aspectRatioConfig.width / aspectRatioConfig.height) * 60}px`,
                      height: aspectRatioConfig.height > aspectRatioConfig.width ? "60px" : `${(aspectRatioConfig.height / aspectRatioConfig.width) * 60}px`,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">Platform Recommendations</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• <strong>1:1 Square:</strong> Instagram Feed, Facebook</li>
          <li>• <strong>16:9 Landscape:</strong> YouTube, Desktop</li>
          <li>• <strong>9:16 Portrait:</strong> TikTok, Instagram Reels/Stories</li>
          <li>• <strong>4:5 Tall:</strong> Instagram Feed (Vertical)</li>
        </ul>
      </div>
    </div>
  );
};
