'use client';

import { useState, useMemo } from 'react';
import type { ProjectConfig } from '@/lib/types/project-config';
import type { SceneConfig } from '@/lib/types/scenes';
import type { ImageStyle } from '@/lib/services/imageGeneration';
import { searchStockMedia } from '@/lib/services/stockMedia';
import { generateImage } from '@/lib/services/imageGeneration';
import type { StockMediaItem } from '@/lib/services/stockMedia';

type TabId = 'uploads' | 'stock' | 'ai';

interface MediaLibraryDrawerProps {
  project: ProjectConfig;
  onAssignMedia: (base64OrUrl: string) => void;
}

const IMAGE_STYLES: ImageStyle[] = [
  'photorealistic',
  'cinematic',
  'abstract',
  'minimalist',
  'neon',
  'vintage',
  'futuristic',
  'natural',
  'gradient',
  'geometric',
];

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'uploads', label: 'My Uploads' },
  { id: 'stock', label: 'Stock Search' },
  { id: 'ai', label: 'AI Generate' },
];

function extractImageUrls(config: SceneConfig): string[] {
  const urls: string[] = [];

  if (config.backgroundImage) urls.push(config.backgroundImage);
  if (config.productShowcase?.productImage) urls.push(config.productShowcase.productImage);
  if (config.logoReveal?.logoUrl) urls.push(config.logoReveal.logoUrl);
  if (config.testimonial?.authorImage) urls.push(config.testimonial.authorImage);
  if (config.beforeAfter?.beforeImage) urls.push(config.beforeAfter.beforeImage);
  if (config.beforeAfter?.afterImage) urls.push(config.beforeAfter.afterImage);
  if (config.splitScreen?.leftContent?.image) urls.push(config.splitScreen.leftContent.image);
  if (config.splitScreen?.rightContent?.image) urls.push(config.splitScreen.rightContent.image);

  if (config.gallery?.images) {
    for (const img of config.gallery.images) {
      if (img.url) urls.push(img.url);
    }
  }

  return urls;
}

function ThumbnailGrid({
  urls,
  onSelect,
  emptyMessage,
}: {
  urls: string[];
  onSelect: (url: string) => void;
  emptyMessage: string;
}) {
  if (urls.length === 0) {
    return <p className="text-sm text-gray-500 p-4">{emptyMessage}</p>;
  }

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 p-3">
      {urls.map((url) => (
        <button
          key={url}
          type="button"
          onClick={() => onSelect(url)}
          className="aspect-square rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 hover:ring-1 hover:ring-blue-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <img src={url} alt="" className="w-full h-full object-cover" />
        </button>
      ))}
    </div>
  );
}

function UploadsTab({
  project,
  onAssignMedia,
}: {
  project: ProjectConfig;
  onAssignMedia: (url: string) => void;
}) {
  const uniqueUrls = useMemo(() => {
    const allUrls: string[] = [];
    for (const scene of project.scenes) {
      allUrls.push(...extractImageUrls(scene.config));
    }
    return [...new Set(allUrls)];
  }, [project.scenes]);

  return (
    <ThumbnailGrid
      urls={uniqueUrls}
      onSelect={onAssignMedia}
      emptyMessage="No images found in your project scenes yet."
    />
  );
}

function StockSearchTab({ onAssignMedia }: { onAssignMedia: (url: string) => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<StockMediaItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;
    setSearching(true);
    setHasSearched(true);
    const result = await searchStockMedia({ query: query.trim(), perPage: 12 });
    setResults(result.items);
    setSearching(false);
  }

  return (
    <div className="p-3 space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
          placeholder="Search stock images..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
        <button
          type="button"
          onClick={handleSearch}
          disabled={searching || !query.trim()}
          className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {searching ? 'Searching...' : 'Search'}
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Configure API keys in .env to enable stock search (Pexels, Unsplash, Pixabay)
      </p>

      {hasSearched && (
        <ThumbnailGrid
          urls={results.map((item) => item.preview)}
          onSelect={onAssignMedia}
          emptyMessage="No results found."
        />
      )}
    </div>
  );
}

function AIGenerateTab({ onAssignMedia }: { onAssignMedia: (url: string) => void }) {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<ImageStyle>('cinematic');
  const [generating, setGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setGenerating(true);
    setGeneratedUrl(null);
    const result = await generateImage({ prompt: prompt.trim(), style });
    setGeneratedUrl(result.url);
    setGenerating(false);
  }

  return (
    <div className="p-3 space-y-3">
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
        placeholder="Describe the image you want to generate..."
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
      />

      <div className="flex gap-2 items-center">
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value as ImageStyle)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
        >
          {IMAGE_STYLES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating || !prompt.trim()}
          className="px-4 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {generating ? 'Generating...' : 'Generate'}
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Configure API keys in .env to enable AI generation (Hugging Face, Replicate, Stability AI)
      </p>

      {generatedUrl && (
        <div className="flex gap-3 items-start">
          <button
            type="button"
            onClick={() => onAssignMedia(generatedUrl)}
            className="w-32 aspect-square rounded-lg overflow-hidden border border-gray-700 hover:border-purple-500 hover:ring-1 hover:ring-purple-500 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <img src={generatedUrl} alt="AI generated" className="w-full h-full object-cover" />
          </button>
          <p className="text-xs text-gray-400 pt-1">Click the image to assign it to the selected scene.</p>
        </div>
      )}
    </div>
  );
}

export default function MediaLibraryDrawer({ project, onAssignMedia }: MediaLibraryDrawerProps) {
  const [activeTab, setActiveTab] = useState<TabId>('uploads');

  return (
    <div className="h-64 bg-gray-900 border-t border-gray-800 flex flex-col">
      {/* Pill tabs */}
      <div className="flex gap-1.5 px-3 py-2 shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {activeTab === 'uploads' && (
          <UploadsTab project={project} onAssignMedia={onAssignMedia} />
        )}
        {activeTab === 'stock' && (
          <StockSearchTab onAssignMedia={onAssignMedia} />
        )}
        {activeTab === 'ai' && (
          <AIGenerateTab onAssignMedia={onAssignMedia} />
        )}
      </div>
    </div>
  );
}
