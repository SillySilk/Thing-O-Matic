'use client';

import React, { useState, useCallback } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import {
  searchStockMedia,
  StockMediaItem,
  StockMediaSearchResult,
  MediaType,
  MediaProvider,
  CURATED_COLLECTIONS,
} from "@/lib/services/stockMedia";

type TargetAsset = "logo" | "scene1Bg" | "scene2Bg" | "scene3Bg";

export const StockMediaTab: React.FC = () => {
  const { updateAssets } = useVideoConfig();
  const [searchQuery, setSearchQuery] = useState("");
  const [mediaType, setMediaType] = useState<MediaType>("image");
  const [provider, setProvider] = useState<MediaProvider>("pexels");
  const [results, setResults] = useState<StockMediaSearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StockMediaItem | null>(null);
  const [targetAsset, setTargetAsset] = useState<TargetAsset>("scene1Bg");
  const [page, setPage] = useState(1);

  const providers: { id: MediaProvider; name: string; icon: string }[] = [
    { id: "pexels", name: "Pexels", icon: "P" },
    { id: "unsplash", name: "Unsplash", icon: "U" },
    { id: "pixabay", name: "Pixabay", icon: "X" },
  ];

  const categories = Object.keys(CURATED_COLLECTIONS) as (keyof typeof CURATED_COLLECTIONS)[];

  const handleSearch = useCallback(async (query: string, pageNum: number = 1) => {
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const searchResults = await searchStockMedia({
        query,
        type: mediaType,
        provider,
        page: pageNum,
        perPage: 20,
      });

      if (pageNum === 1) {
        setResults(searchResults);
      } else {
        setResults((prev) => prev ? {
          ...searchResults,
          items: [...prev.items, ...searchResults.items],
        } : searchResults);
      }
      setPage(pageNum);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  }, [mediaType, provider]);

  const handleCategoryClick = (category: keyof typeof CURATED_COLLECTIONS) => {
    const queries = CURATED_COLLECTIONS[category];
    const query = queries[0];
    setSearchQuery(query);
    handleSearch(query, 1);
  };

  const handleApplyMedia = (item: StockMediaItem) => {
    const urlKey = targetAsset === "logo"
      ? "logoUrl"
      : targetAsset === "scene1Bg"
      ? "scene1BackgroundUrl"
      : targetAsset === "scene2Bg"
      ? "scene2VideoUrl"
      : "scene3BackgroundUrl";

    updateAssets({ [urlKey]: item.fullUrl });
    setSelectedItem(null);
  };

  const handleLoadMore = () => {
    if (results?.hasMore && searchQuery) {
      handleSearch(searchQuery, page + 1);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch(searchQuery, 1)}
            placeholder="Search free stock media..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          onClick={() => handleSearch(searchQuery, 1)}
          disabled={!searchQuery.trim() || isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Search
        </button>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-3">
        {/* Media Type */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMediaType("image")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              mediaType === "image"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Images
          </button>
          <button
            onClick={() => setMediaType("video")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              mediaType === "video"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Videos
          </button>
        </div>

        {/* Provider */}
        <div className="flex gap-1">
          {providers.map((p) => (
            <button
              key={p.id}
              onClick={() => setProvider(p.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                provider === p.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Target Asset */}
        <select
          value={targetAsset}
          onChange={(e) => setTargetAsset(e.target.value as TargetAsset)}
          className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="scene1Bg">Scene 1 Background</option>
          <option value="scene2Bg">Scene 2 Background</option>
          <option value="scene3Bg">Scene 3 Background</option>
          <option value="logo">Logo</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <p className="text-xs text-gray-500 mb-2">Quick categories:</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className="px-3 py-1.5 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors capitalize"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="space-y-3">
        {isLoading && results === null ? (
          <div className="flex items-center justify-center py-12">
            <svg className="animate-spin w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </div>
        ) : results === null ? (
          <div className="text-center py-12 text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <p className="text-sm">Search for free stock media</p>
            <p className="text-xs mt-1">Try a category above or enter a search term</p>
          </div>
        ) : results.items.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-sm">No results found</p>
            <p className="text-xs mt-1">Try a different search term</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-500">
              {results.totalResults.toLocaleString()} results
            </p>
            <div className="grid grid-cols-3 gap-2 max-h-[350px] overflow-y-auto">
              {results.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group relative aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-blue-400 transition-colors"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.alt || "Stock media"}
                    className="w-full h-full object-cover"
                  />
                  {item.type === "video" && (
                    <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-white">
                      {item.duration}s
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-medium">View</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Load More */}
            {results.hasMore && (
              <button
                onClick={handleLoadMore}
                disabled={isLoading}
                className="w-full py-2 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
              >
                {isLoading ? "Loading..." : "Load More"}
              </button>
            )}
          </>
        )}
      </div>

      {/* Selected Item Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-hidden">
            {/* Preview */}
            <div className="aspect-video bg-gray-100">
              {selectedItem.type === "video" ? (
                <video
                  src={selectedItem.preview}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                />
              ) : (
                <img
                  src={selectedItem.preview}
                  alt={selectedItem.alt || "Preview"}
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Info */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {selectedItem.width} x {selectedItem.height}
                    {selectedItem.duration && ` • ${selectedItem.duration}s`}
                  </p>
                  {selectedItem.photographer && (
                    <p className="text-xs text-gray-500">
                      By {selectedItem.photographer}
                    </p>
                  )}
                </div>
                <span className="px-2 py-1 text-xs bg-gray-100 rounded-full capitalize">
                  {selectedItem.provider}
                </span>
              </div>

              {/* Tags */}
              {selectedItem.tags && selectedItem.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {selectedItem.tags.slice(0, 5).map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleApplyMedia(selectedItem)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply to {targetAsset.replace("Bg", " Background").replace("scene", "Scene ")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attribution Notice */}
      <div className="p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-500">
          Free media from Pexels, Unsplash & Pixabay. Attribution appreciated but not required for most content.
        </p>
      </div>
    </div>
  );
};
