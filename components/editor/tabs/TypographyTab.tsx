'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { FontFamily, FontWeight, FONT_WEIGHTS } from "@/lib/types/video-config";

const FONT_OPTIONS: FontFamily[] = [
  "Inter",
  "Roboto",
  "Poppins",
  "Montserrat",
  "Playfair Display",
  "Bebas Neue",
  "Oswald",
  "Raleway",
  "Lato",
  "Open Sans",
];

const WEIGHT_OPTIONS: FontWeight[] = ["normal", "medium", "semibold", "bold", "black"];

export const TypographyTab: React.FC = () => {
  const { config, updateTypography } = useVideoConfig();

  return (
    <div className="space-y-8">
      {/* Headline Font */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Headline Font</h3>
        <p className="text-xs text-gray-600 mb-3">Used in Scene 1 (Problem)</p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Family</label>
            <select
              value={config.typography.headlineFont}
              onChange={(e) => updateTypography({ headlineFont: e.target.value as FontFamily })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Weight</label>
            <select
              value={config.typography.headlineFontWeight}
              onChange={(e) => updateTypography({ headlineFontWeight: e.target.value as FontWeight })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {WEIGHT_OPTIONS.map((weight) => (
                <option key={weight} value={weight}>
                  {weight.charAt(0).toUpperCase() + weight.slice(1)} ({FONT_WEIGHTS[weight]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Body Font */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Body Font</h3>
        <p className="text-xs text-gray-600 mb-3">Used in Scene 2 (Action Words)</p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Family</label>
            <select
              value={config.typography.bodyFont}
              onChange={(e) => updateTypography({ bodyFont: e.target.value as FontFamily })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Weight</label>
            <select
              value={config.typography.bodyFontWeight}
              onChange={(e) => updateTypography({ bodyFontWeight: e.target.value as FontWeight })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {WEIGHT_OPTIONS.map((weight) => (
                <option key={weight} value={weight}>
                  {weight.charAt(0).toUpperCase() + weight.slice(1)} ({FONT_WEIGHTS[weight]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Brand Font */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Brand Font</h3>
        <p className="text-xs text-gray-600 mb-3">Used in Scene 3 (Brand Name & Tagline)</p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Family</label>
            <select
              value={config.typography.brandFont}
              onChange={(e) => updateTypography({ brandFont: e.target.value as FontFamily })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Font Weight</label>
            <select
              value={config.typography.brandFontWeight}
              onChange={(e) => updateTypography({ brandFontWeight: e.target.value as FontWeight })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            >
              {WEIGHT_OPTIONS.map((weight) => (
                <option key={weight} value={weight}>
                  {weight.charAt(0).toUpperCase() + weight.slice(1)} ({FONT_WEIGHTS[weight]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2 text-sm">Font Preview</h4>
        <div className="space-y-3">
          <div className="p-3 bg-white rounded border border-blue-200">
            <div className="text-xs text-gray-600 mb-1">Headline:</div>
            <div
              className="text-xl"
              style={{
                fontFamily: config.typography.headlineFont,
                fontWeight: FONT_WEIGHTS[config.typography.headlineFontWeight],
              }}
            >
              {config.text.headline || "Preview"}
            </div>
          </div>
          <div className="p-3 bg-white rounded border border-blue-200">
            <div className="text-xs text-gray-600 mb-1">Body:</div>
            <div
              className="text-lg"
              style={{
                fontFamily: config.typography.bodyFont,
                fontWeight: FONT_WEIGHTS[config.typography.bodyFontWeight],
              }}
            >
              {config.text.cleaningWords[0] || "ACTION"}
            </div>
          </div>
          <div className="p-3 bg-white rounded border border-blue-200">
            <div className="text-xs text-gray-600 mb-1">Brand:</div>
            <div
              className="text-lg"
              style={{
                fontFamily: config.typography.brandFont,
                fontWeight: FONT_WEIGHTS[config.typography.brandFontWeight],
              }}
            >
              {config.text.brandName || "Your Brand"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
