'use client';

import React, { useState } from "react";
import { SCENE_LIBRARY, SceneType, SceneMetadata, createScene, SceneDefinition } from "@/lib/types/scenes";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";

export const ScenesTab: React.FC = () => {
  useVideoConfig(); // Context for future features
  const [selectedCategory, setSelectedCategory] = useState<SceneMetadata["category"] | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScenes, setSelectedScenes] = useState<SceneDefinition[]>([]);

  const categories: { id: SceneMetadata["category"] | "all"; name: string }[] = [
    { id: "all", name: "All" },
    { id: "text", name: "Text" },
    { id: "visual", name: "Visual" },
    { id: "data", name: "Data" },
    { id: "branding", name: "Brand" },
    { id: "transition", name: "Transition" },
  ];

  const filteredScenes = SCENE_LIBRARY.filter((scene) => {
    const matchesCategory = selectedCategory === "all" || scene.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      scene.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scene.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddScene = (sceneType: SceneType) => {
    const newScene = createScene(sceneType);
    setSelectedScenes([...selectedScenes, newScene]);
  };

  const handleRemoveScene = (sceneId: string) => {
    setSelectedScenes(selectedScenes.filter((s) => s.id !== sceneId));
  };

  const handleMoveScene = (index: number, direction: "up" | "down") => {
    const newScenes = [...selectedScenes];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newScenes.length) return;
    [newScenes[index], newScenes[targetIndex]] = [newScenes[targetIndex], newScenes[index]];
    setSelectedScenes(newScenes);
  };

  const getCategoryColor = (category: SceneMetadata["category"]) => {
    switch (category) {
      case "text": return "bg-blue-100 text-blue-700";
      case "visual": return "bg-purple-100 text-purple-700";
      case "data": return "bg-green-100 text-green-700";
      case "branding": return "bg-yellow-100 text-yellow-700";
      case "transition": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Scene Timeline */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Scene Timeline</h3>
        {selectedScenes.length === 0 ? (
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
            <svg className="w-8 h-8 mx-auto mb-2 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
            <p className="text-sm text-gray-500">No scenes added yet</p>
            <p className="text-xs text-gray-400 mt-1">Browse scenes below to build your video</p>
          </div>
        ) : (
          <div className="space-y-2">
            {selectedScenes.map((scene, index) => (
              <div
                key={scene.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded text-xs font-medium text-gray-600">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-gray-900">{scene.name}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${getCategoryColor(SCENE_LIBRARY.find(s => s.type === scene.type)?.category || "text")}`}>
                      {SCENE_LIBRARY.find(s => s.type === scene.type)?.category}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">{(scene.duration / 30).toFixed(1)}s</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleMoveScene(index, "up")}
                    disabled={index === 0}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 15l-6-6-6 6" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleMoveScene(index, "down")}
                    disabled={index === selectedScenes.length - 1}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleRemoveScene(scene.id)}
                    className="p-1 text-gray-400 hover:text-red-500"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-between text-xs text-gray-500 pt-2">
              <span>{selectedScenes.length} scene{selectedScenes.length !== 1 ? "s" : ""}</span>
              <span>Total: {(selectedScenes.reduce((sum, s) => sum + s.duration, 0) / 30).toFixed(1)}s</span>
            </div>
          </div>
        )}
      </div>

      {/* Scene Library */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Scene Library</h3>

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
        <div className="flex flex-wrap gap-2 mb-4">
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

        {/* Scene Grid */}
        <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
          {filteredScenes.map((scene) => (
            <button
              key={scene.type}
              onClick={() => handleAddScene(scene.type)}
              className="group text-left p-3 rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all"
            >
              <div className="flex items-start gap-2">
                <div className={`flex-shrink-0 p-2 rounded-md ${getCategoryColor(scene.category)}`}>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-gray-900 truncate group-hover:text-blue-600">
                    {scene.name}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">
                    {scene.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">
                      {(scene.defaultDuration / 30).toFixed(1)}s
                    </span>
                    <span className="text-xs text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      + Add
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredScenes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <svg className="w-10 h-10 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-sm">No scenes found</p>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-1">Scene Types</h4>
        <p className="text-xs text-blue-700">
          Choose from {SCENE_LIBRARY.length} different scene types to build your custom video.
          Each scene can be customized with your colors, fonts, and content.
        </p>
      </div>
    </div>
  );
};
