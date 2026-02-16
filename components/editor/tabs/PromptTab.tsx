'use client';

import React, { useState } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Card } from "@/components/ui/Card";
import { parsePromptToConfig } from "@/lib/utils/promptParser";
import type { VideoConfig } from "@/lib/types/video-config";

export const PromptTab: React.FC = () => {
  const { updateConfig } = useVideoConfig();
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<Partial<VideoConfig> | null>(null);

  const examplePrompts = [
    "Create an energetic promo with neon colors and fast animations",
    "Make a calm, minimalist video with soft blues and smooth transitions",
    "Design a retro 80s style ad with synthwave vibes and glitch effects",
    "Build a funny meme-style video with bold text and bouncy animations",
    "Create a cinematic trailer with dark tones and dramatic reveals",
    "Make a cute playful video with pastel colors and sparkles",
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);

    // Parse the prompt and generate config suggestions
    const generatedConfig = parsePromptToConfig(prompt);
    setSuggestions(generatedConfig);

    setIsGenerating(false);
  };

  const handleApplySuggestions = () => {
    if (suggestions) {
      // Merge suggestions with current config
      updateConfig(suggestions as Partial<VideoConfig>);
      setSuggestions(null);
      setPrompt("");
    }
  };

  const handleUseExample = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="space-y-6">
      {/* Main Prompt Input */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Describe Your Video</h3>
        <p className="text-xs text-gray-600 mb-3">
          Tell us what kind of video you want to create. Include details about mood, colors, style, and content.
        </p>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a high-energy video with vibrant neon colors, fast bouncy animations, and a cyberpunk vibe. The text should glow and have a futuristic feel..."
          className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none text-sm"
        />

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className={`w-full mt-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            !prompt.trim() || isGenerating
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700"
          }`}
        >
          {isGenerating ? "Generating..." : "Generate Video Settings"}
        </button>
      </Card>

      {/* Generated Suggestions */}
      {suggestions && (
        <Card className="p-4 border-2 border-purple-500 bg-purple-50">
          <h3 className="text-sm font-semibold mb-3 text-purple-800">Generated Settings</h3>

          <div className="space-y-2 text-xs text-gray-700 mb-4">
            {suggestions.animation?.style && (
              <div className="flex justify-between">
                <span>Animation Style:</span>
                <span className="font-medium capitalize">{suggestions.animation.style}</span>
              </div>
            )}
            {suggestions.colors && (
              <div className="flex justify-between items-center">
                <span>Colors:</span>
                <div className="flex gap-1">
                  {suggestions.colors.primaryBlue && (
                    <div
                      className="w-5 h-5 rounded border"
                      style={{ backgroundColor: suggestions.colors.primaryBlue }}
                      title="Primary"
                    />
                  )}
                  {suggestions.colors.accentGold && (
                    <div
                      className="w-5 h-5 rounded border"
                      style={{ backgroundColor: suggestions.colors.accentGold }}
                      title="Accent"
                    />
                  )}
                  {suggestions.colors.backgroundDark && (
                    <div
                      className="w-5 h-5 rounded border"
                      style={{ backgroundColor: suggestions.colors.backgroundDark }}
                      title="Background"
                    />
                  )}
                </div>
              </div>
            )}
            {suggestions.typography?.headlineFont && (
              <div className="flex justify-between">
                <span>Headline Font:</span>
                <span className="font-medium">{suggestions.typography.headlineFont}</span>
              </div>
            )}
            {suggestions.textEffects?.headline && (
              <div className="flex justify-between">
                <span>Text Effects:</span>
                <span className="font-medium">
                  {[
                    suggestions.textEffects.headline.glow?.enabled && "Glow",
                    suggestions.textEffects.headline.stroke?.enabled && "Stroke",
                    suggestions.textEffects.headline.shadow?.enabled && "Shadow",
                    suggestions.textEffects.headline.gradient?.enabled && "Gradient",
                  ].filter(Boolean).join(", ") || "None"}
                </span>
              </div>
            )}
            {suggestions.visual?.particlePhysics && (
              <div className="flex justify-between">
                <span>Particle Style:</span>
                <span className="font-medium">
                  {suggestions.visual.particlePhysics.turbulence > 0.5 ? "Chaotic" :
                   suggestions.visual.particlePhysics.turbulence > 0.2 ? "Dynamic" : "Calm"}
                </span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleApplySuggestions}
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium"
            >
              Apply Settings
            </button>
            <button
              onClick={() => setSuggestions(null)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
            >
              Dismiss
            </button>
          </div>
        </Card>
      )}

      {/* Quick Prompts */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Quick Start Prompts</h3>
        <p className="text-xs text-gray-600 mb-3">
          Click any example to use it as a starting point
        </p>

        <div className="space-y-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => handleUseExample(example)}
              className="w-full text-left px-3 py-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </Card>

      {/* Tips */}
      <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded-lg">
        <strong>Tips for better results:</strong>
        <ul className="list-disc ml-4 mt-1 space-y-1">
          <li>Mention colors: "neon pink", "dark moody", "pastel soft"</li>
          <li>Describe energy: "fast", "calm", "bouncy", "smooth"</li>
          <li>Reference styles: "retro", "cyberpunk", "minimal", "playful"</li>
          <li>Specify effects: "glowing text", "particles", "sparkles"</li>
          <li>Set the mood: "dramatic", "funny", "mysterious", "epic"</li>
        </ul>
      </div>
    </div>
  );
};
