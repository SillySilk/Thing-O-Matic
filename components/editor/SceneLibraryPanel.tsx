'use client';

import React, { useState } from "react";
import { SCENE_LIBRARY, SceneType, SceneMetadata, createScene } from "@/lib/types/scenes";

interface SceneLibraryPanelProps {
  onSceneSelect?: (scene: ReturnType<typeof createScene>) => void;
}

export const SceneLibraryPanel: React.FC<SceneLibraryPanelProps> = ({
  onSceneSelect,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SceneMetadata["category"] | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: { id: SceneMetadata["category"] | "all"; name: string; icon: string }[] = [
    { id: "all", name: "All", icon: "grid" },
    { id: "text", name: "Text", icon: "type" },
    { id: "visual", name: "Visual", icon: "image" },
    { id: "data", name: "Data", icon: "bar-chart" },
    { id: "branding", name: "Branding", icon: "star" },
    { id: "transition", name: "Transitions", icon: "arrow-right" },
  ];

  const filteredScenes = SCENE_LIBRARY.filter((scene) => {
    const matchesCategory = selectedCategory === "all" || scene.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      scene.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scene.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSceneClick = (sceneType: SceneType) => {
    const newScene = createScene(sceneType);
    onSceneSelect?.(newScene);
  };

  const getCategoryIcon = (category: SceneMetadata["category"]) => {
    switch (category) {
      case "text":
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7V4h16v3M9 20h6M12 4v16" />
          </svg>
        );
      case "visual":
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        );
      case "data":
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 20V10M12 20V4M6 20v-6" />
          </svg>
        );
      case "branding":
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      case "transition":
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getScenePreview = (type: SceneType) => {
    const colors = {
      textReveal: ["#3B82F6", "#60A5FA"],
      splitScreen: ["#3B82F6", "#F59E0B"],
      productShowcase: ["#8B5CF6", "#F59E0B"],
      featureList: ["#10B981", "#34D399"],
      countdown: ["#EF4444", "#F59E0B"],
      testimonial: ["#6366F1", "#A78BFA"],
      callToAction: ["#3B82F6", "#10B981"],
      transition: ["#1F2937", "#6B7280"],
      logoReveal: ["#F59E0B", "#FBBF24"],
      statistics: ["#3B82F6", "#6366F1", "#8B5CF6"],
      beforeAfter: ["#EF4444", "#10B981"],
      gallery: ["#EC4899", "#F472B6", "#F9A8D4"],
      particles: ["#F59E0B", "#FBBF24", "#FCD34D"],
      kinetic: ["#3B82F6", "#8B5CF6", "#EC4899"],
      canvas: ["#10B981", "#3B82F6", "#F59E0B"],
    };

    const sceneColors = colors[type] || ["#6B7280"];

    return (
      <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
        {sceneColors.map((color, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 30 + i * 10,
              height: 30 + i * 10,
              backgroundColor: color,
              opacity: 0.6 - i * 0.15,
              left: `${30 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Scene Library</h2>

        {/* Search */}
        <div className="relative mb-3">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search scenes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                selectedCategory === category.id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Scene Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredScenes.map((scene) => (
            <button
              key={scene.type}
              onClick={() => handleSceneClick(scene.type)}
              className="group text-left p-3 rounded-xl border-2 border-gray-200 hover:border-blue-400 hover:shadow-md transition-all"
            >
              {/* Preview */}
              <div className="w-full aspect-video rounded-lg bg-gray-100 mb-2 overflow-hidden">
                {getScenePreview(scene.type)}
              </div>

              {/* Info */}
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0 p-1.5 rounded-md bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600">
                  {getCategoryIcon(scene.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 text-sm truncate">
                    {scene.name}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {scene.description}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span>{(scene.defaultDuration / 30).toFixed(1)}s</span>
              </div>
            </button>
          ))}
        </div>

        {filteredScenes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <svg className="w-12 h-12 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-sm">No scenes found</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          {SCENE_LIBRARY.length} scenes available
        </p>
      </div>
    </div>
  );
};
