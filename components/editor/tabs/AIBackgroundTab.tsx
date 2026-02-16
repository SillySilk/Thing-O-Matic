'use client';

import React, { useState } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import {
  generateImage,
  generatePromptSuggestions,
  ImageStyle,
  ImageProvider,
  SCENE_PROMPT_TEMPLATES,
} from "@/lib/services/imageGeneration";

type SceneTarget = "scene1" | "scene2" | "scene3";

export const AIBackgroundTab: React.FC = () => {
  const { config, updateAssets } = useVideoConfig();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<ImageStyle>("cinematic");
  const [provider, setProvider] = useState<ImageProvider>("placeholder");
  const [targetScene, setTargetScene] = useState<SceneTarget>("scene1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<Array<{ url: string; prompt: string }>>([]);
  const [error, setError] = useState<string | null>(null);

  const styles: { id: ImageStyle; name: string; icon: string }[] = [
    { id: "cinematic", name: "Cinematic", icon: "film" },
    { id: "photorealistic", name: "Photo", icon: "camera" },
    { id: "abstract", name: "Abstract", icon: "shapes" },
    { id: "minimalist", name: "Minimal", icon: "square" },
    { id: "neon", name: "Neon", icon: "zap" },
    { id: "futuristic", name: "Future", icon: "cpu" },
    { id: "vintage", name: "Vintage", icon: "clock" },
    { id: "gradient", name: "Gradient", icon: "droplet" },
  ];

  const providers: { id: ImageProvider; name: string; available: boolean }[] = [
    { id: "placeholder", name: "Demo (Free)", available: true },
    { id: "huggingface", name: "Hugging Face", available: !!process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY },
    { id: "stability", name: "Stability AI", available: !!process.env.NEXT_PUBLIC_STABILITY_API_KEY },
    { id: "replicate", name: "Replicate", available: !!process.env.NEXT_PUBLIC_REPLICATE_API_KEY },
  ];

  const scenes: { id: SceneTarget; name: string; currentBg: string | undefined }[] = [
    { id: "scene1", name: "Scene 1 (Hook)", currentBg: config.assets.scene1BackgroundUrl ?? undefined },
    { id: "scene2", name: "Scene 2 (Feature)", currentBg: config.assets.scene2VideoUrl ?? undefined },
    { id: "scene3", name: "Scene 3 (Brand)", currentBg: config.assets.scene3BackgroundUrl ?? undefined },
  ];

  const promptSuggestions = generatePromptSuggestions(
    config.text.brandName,
    config.text.tagline,
    { primary: config.colors.primaryBlue, accent: config.colors.accentGold }
  );

  const scenePrompts = targetScene === "scene1"
    ? SCENE_PROMPT_TEMPLATES.hook
    : targetScene === "scene2"
    ? SCENE_PROMPT_TEMPLATES.feature
    : SCENE_PROMPT_TEMPLATES.brand;

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateImage({
        prompt,
        style,
        provider,
        width: 1080,
        height: 1080,
      });

      setGeneratedImages([{ url: result.url, prompt: result.prompt }, ...generatedImages.slice(0, 5)]);
    } catch (err) {
      setError("Failed to generate image. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyImage = (imageUrl: string) => {
    const assetKey = targetScene === "scene1"
      ? "scene1BackgroundUrl"
      : targetScene === "scene3"
      ? "scene3BackgroundUrl"
      : "scene2VideoUrl"; // Scene 2 uses video URL for background

    updateAssets({ [assetKey]: imageUrl });
  };

  return (
    <div className="space-y-6">
      {/* Target Scene Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Target Scene
        </label>
        <div className="grid grid-cols-3 gap-2">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              onClick={() => setTargetScene(scene.id)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                targetScene === scene.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-sm font-medium text-gray-900">{scene.name}</div>
              <div className="text-xs text-gray-500 mt-1">
                {scene.currentBg ? "Has background" : "No background"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Describe Your Background
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Modern tech office with blue ambient lighting, clean and professional"
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          rows={3}
        />

        {/* Quick Prompts */}
        <div className="mt-2 flex flex-wrap gap-2">
          {scenePrompts.map((quickPrompt, i) => (
            <button
              key={i}
              onClick={() => setPrompt(quickPrompt)}
              className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
            >
              {quickPrompt}
            </button>
          ))}
        </div>
      </div>

      {/* Style Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Style
        </label>
        <div className="grid grid-cols-4 gap-2">
          {styles.map((s) => (
            <button
              key={s.id}
              onClick={() => setStyle(s.id)}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                style === s.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-xs font-medium text-gray-900">{s.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Provider Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          AI Provider
        </label>
        <div className="grid grid-cols-2 gap-2">
          {providers.map((p) => (
            <button
              key={p.id}
              onClick={() => p.available && setProvider(p.id)}
              disabled={!p.available}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                provider === p.id
                  ? "border-blue-500 bg-blue-50"
                  : p.available
                  ? "border-gray-200 hover:border-gray-300"
                  : "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
              }`}
            >
              <div className="text-xs font-medium text-gray-900">{p.name}</div>
              {!p.available && (
                <div className="text-[10px] text-gray-400">API key required</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating || !prompt.trim()}
        className={`w-full py-3 rounded-lg font-medium transition-all ${
          isGenerating || !prompt.trim()
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating...
          </span>
        ) : (
          "Generate Background"
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Generated Images */}
      {generatedImages.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Generated Images
          </label>
          <div className="grid grid-cols-2 gap-3">
            {generatedImages.map((image, i) => (
              <div
                key={i}
                className="relative group rounded-lg overflow-hidden border border-gray-200"
              >
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => handleApplyImage(image.url)}
                    className="px-4 py-2 bg-white text-gray-900 rounded-lg font-medium text-sm hover:bg-gray-100"
                  >
                    Apply to {targetScene.replace("scene", "Scene ")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Brand-Based Suggestions */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">
          Suggestions for "{config.text.brandName}"
        </h4>
        <div className="space-y-2">
          {promptSuggestions.slice(0, 3).map((suggestion, i) => (
            <button
              key={i}
              onClick={() => setPrompt(suggestion)}
              className="w-full text-left p-2 text-sm text-gray-600 hover:bg-white rounded-lg transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 bg-blue-50 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-1">
          AI Background Generation
        </h4>
        <p className="text-xs text-blue-700">
          Generate unique backgrounds using AI. Demo mode uses placeholder images.
          Connect an API key for real AI generation with Hugging Face, Stability AI, or Replicate.
        </p>
      </div>
    </div>
  );
};
