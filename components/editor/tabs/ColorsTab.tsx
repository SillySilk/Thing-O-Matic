'use client';

import React, { useState } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { ColorPicker } from "@/components/ui/ColorPicker";
import { Card } from "@/components/ui/Card";
import {
  COLOR_PALETTES,
  PALETTE_CATEGORIES,
  getPalettesByCategory,
  type PaletteCategory,
  type ColorPalette,
} from "@/lib/palettes/colorPalettes";

export const ColorsTab: React.FC = () => {
  const { config, updateColors } = useVideoConfig();
  const [selectedCategory, setSelectedCategory] = useState<PaletteCategory | "all">("all");
  const [showPalettes, setShowPalettes] = useState(true);

  const displayedPalettes = selectedCategory === "all"
    ? COLOR_PALETTES
    : getPalettesByCategory(selectedCategory);

  const handleApplyPalette = (palette: ColorPalette) => {
    updateColors(palette.colors);
  };

  return (
    <div className="space-y-6">
      {/* Palette Picker Section */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">Color Palettes</h3>
          <button
            onClick={() => setShowPalettes(!showPalettes)}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            {showPalettes ? "Hide" : "Show"} ({COLOR_PALETTES.length} palettes)
          </button>
        </div>

        {showPalettes && (
          <>
            {/* Category Filters */}
            <div className="flex flex-wrap gap-1 mb-4">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-2 py-1 text-xs rounded-full transition-colors ${
                  selectedCategory === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              {PALETTE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Palette Grid */}
            <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
              {displayedPalettes.map((palette) => (
                <button
                  key={palette.id}
                  onClick={() => handleApplyPalette(palette)}
                  className="group relative p-2 rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all"
                  title={palette.name}
                >
                  {/* Color Preview */}
                  <div className="flex gap-0.5 mb-1">
                    {palette.preview.map((color, idx) => (
                      <div
                        key={idx}
                        className="flex-1 h-6 first:rounded-l last:rounded-r"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  {/* Palette Name */}
                  <div className="text-[10px] text-gray-600 truncate text-center group-hover:text-blue-600">
                    {palette.name}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </Card>

      {/* Current Colors Preview */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Current Colors</h3>
        <div className="flex gap-1 mb-2">
          <div
            className="flex-1 h-8 rounded-l"
            style={{ backgroundColor: config.colors.primaryBlue }}
            title="Primary"
          />
          <div
            className="flex-1 h-8"
            style={{ backgroundColor: config.colors.accentGold }}
            title="Accent"
          />
          <div
            className="flex-1 h-8"
            style={{ backgroundColor: config.colors.backgroundDark }}
            title="Dark BG"
          />
          <div
            className="flex-1 h-8"
            style={{ backgroundColor: config.colors.backgroundLight }}
            title="Light BG"
          />
          <div
            className="flex-1 h-8 rounded-r"
            style={{ backgroundColor: config.colors.textColor }}
            title="Text"
          />
        </div>
        <div className="flex gap-1 text-[9px] text-gray-500 text-center">
          <div className="flex-1">Primary</div>
          <div className="flex-1">Accent</div>
          <div className="flex-1">Dark BG</div>
          <div className="flex-1">Light BG</div>
          <div className="flex-1">Text</div>
        </div>
      </Card>

      {/* Manual Color Controls */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Fine-Tune Colors</h3>
        <div className="space-y-4">
          <ColorPicker
            label="Primary Color"
            value={config.colors.primaryBlue}
            onChange={(color) => updateColors({ primaryBlue: color })}
          />
          <p className="text-xs text-gray-500 -mt-2">
            Main brand color for the device and brand name
          </p>

          <ColorPicker
            label="Accent Color"
            value={config.colors.accentGold}
            onChange={(color) => updateColors({ accentGold: color })}
          />
          <p className="text-xs text-gray-500 -mt-2">
            Sparkles and highlights
          </p>

          <ColorPicker
            label="Text Color"
            value={config.colors.textColor}
            onChange={(color) => updateColors({ textColor: color })}
          />
          <p className="text-xs text-gray-500 -mt-2">
            Action words in Scene 2
          </p>

          <ColorPicker
            label="Dark Background"
            value={config.colors.backgroundDark}
            onChange={(color) => updateColors({ backgroundDark: color })}
          />
          <p className="text-xs text-gray-500 -mt-2">
            Scene 1 background color
          </p>

          <ColorPicker
            label="Light Background"
            value={config.colors.backgroundLight}
            onChange={(color) => updateColors({ backgroundLight: color })}
          />
          <p className="text-xs text-gray-500 -mt-2">
            Scene 3 background color
          </p>
        </div>
      </div>
    </div>
  );
};
