'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Input } from "@/components/ui/Input";

export const TextTab: React.FC = () => {
  const { config, updateText } = useVideoConfig();

  const handleCleaningWordChange = (index: number, value: string) => {
    const newWords = [...config.text.cleaningWords];
    newWords[index] = value;
    updateText({ cleaningWords: newWords });
  };

  const alignmentOptions: Array<{value: "left" | "center" | "right", label: string}> = [
    { value: "left", label: "Left" },
    { value: "center", label: "Center" },
    { value: "right", label: "Right" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scene 1: Problem/Hook</h3>
        <Input
          label="Problem Question"
          value={config.text.headline}
          onChange={(e) => updateText({ headline: e.target.value })}
          placeholder="e.g., Chores? Tired? Hungry?"
        />
        <div className="mt-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">Text Alignment</label>
          <select
            value={config.text.headlineAlignment}
            onChange={(e) => updateText({ headlineAlignment: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {alignmentOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          A single word or short question that grabs attention
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scene 2: Action Words</h3>
        <div className="space-y-3">
          {config.text.cleaningWords.map((word, index) => (
            <Input
              key={index}
              label={`Action Word ${index + 1}`}
              value={word}
              onChange={(e) => handleCleaningWordChange(index, e.target.value)}
              placeholder={`e.g., ${['VACUUM', 'SCRUB', 'POLISH', 'SANITIZE', 'ORGANIZE'][index]}`}
            />
          ))}
        </div>
        <div className="mt-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">Text Alignment</label>
          <select
            value={config.text.wordsAlignment}
            onChange={(e) => updateText({ wordsAlignment: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {alignmentOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          5 impactful words that flash on screen (all caps recommended)
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scene 3: Brand & Tagline</h3>
        <div className="space-y-3">
          <Input
            label="Brand Name"
            value={config.text.brandName}
            onChange={(e) => updateText({ brandName: e.target.value })}
            placeholder="e.g., Your Brand Name"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand Alignment</label>
            <select
              value={config.text.brandAlignment}
              onChange={(e) => updateText({ brandAlignment: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {alignmentOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <Input
            label="Tagline"
            value={config.text.tagline}
            onChange={(e) => updateText({ tagline: e.target.value })}
            placeholder="e.g., Your tagline here."
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tagline Alignment</label>
            <select
              value={config.text.taglineAlignment}
              onChange={(e) => updateText({ taglineAlignment: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {alignmentOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          Your brand identity and core message
        </p>
      </div>
    </div>
  );
};
