# Timeline Editor Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the 5-step wizard with a single-page timeline editor that surfaces image upload, stock media, AI backgrounds, and all scene capabilities to non-technical users.

**Architecture:** Single-page 3-column layout (scene list | preview | properties panel) + collapsible bottom media library. Reuses all existing scene components, ProjectConfigContext state management, types, and services. No data model changes — purely a UI shell replacement.

**Tech Stack:** React 19, Next.js 15 (App Router), Tailwind CSS v4, Remotion 4, TypeScript

---

### Task 1: Create EditorShell layout skeleton

**Files:**
- Create: `components/editor/EditorShell.tsx`
- Modify: `app/page.tsx`

**Step 1: Create EditorShell with 3-column grid**

```tsx
// components/editor/EditorShell.tsx
'use client';

import React, { useState } from 'react';
import { useProjectConfig } from '@/lib/context/ProjectConfigContext';
import { ProjectVideoPlayer } from '../video/ProjectVideoPlayer';

export default function EditorShell() {
  const { project, undo, redo, canUndo, canRedo } = useProjectConfig();
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
  const [mediaDrawerOpen, setMediaDrawerOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-800 shrink-0">
        <h1 className="text-lg font-semibold text-white tracking-tight">Video Creator</h1>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-30"
            title="Undo (Ctrl+Z)"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a5 5 0 015 5v2M3 10l4-4M3 10l4 4" />
            </svg>
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-30"
            title="Redo (Ctrl+Y)"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a5 5 0 00-5 5v2M21 10l-4-4M21 10l-4 4" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main 3-column area */}
      <div className="flex-1 flex min-h-0">
        {/* Left: Scene List */}
        <aside className="w-52 border-r border-gray-800 flex flex-col overflow-y-auto shrink-0">
          {/* SceneListSidebar placeholder */}
          <div className="p-3 text-gray-500 text-sm">Scene list</div>
        </aside>

        {/* Center: Preview */}
        <main className="flex-1 flex items-center justify-center p-6 min-w-0">
          {project.scenes.length > 0 ? (
            <ProjectVideoPlayer project={project} className="w-full max-w-2xl" />
          ) : (
            <div className="aspect-video w-full max-w-2xl bg-gray-900 rounded-xl flex items-center justify-center border border-gray-800">
              <div className="text-center">
                <svg className="w-12 h-12 text-gray-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-500 text-sm">Add scenes to preview your video</p>
              </div>
            </div>
          )}
        </main>

        {/* Right: Properties Panel */}
        <aside className="w-80 border-l border-gray-800 flex flex-col overflow-y-auto shrink-0">
          {/* PropertiesPanel placeholder */}
          <div className="p-4 text-gray-500 text-sm">Properties panel</div>
        </aside>
      </div>

      {/* Bottom: Media Library Drawer */}
      <div className="border-t border-gray-800 shrink-0">
        <button
          type="button"
          onClick={() => setMediaDrawerOpen(!mediaDrawerOpen)}
          className="w-full px-4 py-2 flex items-center justify-between text-sm text-gray-400 hover:text-white hover:bg-gray-900 transition-colors"
        >
          <span>Media Library</span>
          <svg
            className={`w-4 h-4 transition-transform ${mediaDrawerOpen ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        {mediaDrawerOpen && (
          <div className="h-64 overflow-y-auto bg-gray-900 p-4">
            {/* MediaLibraryDrawer placeholder */}
            <div className="text-gray-500 text-sm">Media library content</div>
          </div>
        )}
      </div>
    </div>
  );
}
```

**Step 2: Wire up page.tsx**

```tsx
// app/page.tsx
'use client';

import EditorShell from "@/components/editor/EditorShell";

export default function Home() {
  return <EditorShell />;
}
```

**Step 3: Run dev server to verify layout renders**

Run: `npm run dev`
Expected: 3-column layout visible at localhost:3000 with placeholder text in each column

**Step 4: Commit**

```bash
git add components/editor/EditorShell.tsx app/page.tsx
git commit -m "feat: add EditorShell layout skeleton replacing wizard"
```

---

### Task 2: Build SceneListSidebar

**Files:**
- Create: `components/editor/SceneListSidebar.tsx`
- Modify: `components/editor/EditorShell.tsx`

**Step 1: Create SceneListSidebar component**

```tsx
// components/editor/SceneListSidebar.tsx
'use client';

import React, { useState } from 'react';
import type { SceneDefinition, SceneType } from '@/lib/types/scenes';
import { getSceneMetadata } from '@/lib/types/scenes';
import AddSceneModal from '../wizard/AddSceneModal';

// Scene type icon map — simple SVG paths for each category
const SCENE_TYPE_ICONS: Record<string, string> = {
  text: 'M4 6h16M4 12h8m-8 6h16',           // text lines
  visual: 'M4 16l4-4 4 4 4-6 4 6V4H4v12z',  // image mountain
  data: 'M9 19V6l12-3v13M9 19c0 1.1-1.343 2-3 2s-3-.9-3-2 1.343-2 3-2 3 .9 3 2z', // chart
  branding: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', // layers
  transition: 'M13 5l7 7-7 7M5 5l7 7-7 7',   // chevrons
};

interface SceneListSidebarProps {
  scenes: SceneDefinition[];
  selectedSceneId: string | null;
  onSelectScene: (sceneId: string | null) => void;
  onAddScene: (type: SceneType) => void;
  onRemoveScene: (sceneId: string) => void;
  onReorderScenes: (fromIndex: number, toIndex: number) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
}

export default function SceneListSidebar({
  scenes,
  selectedSceneId,
  onSelectScene,
  onAddScene,
  onRemoveScene,
  onReorderScenes,
  onUpdateScene,
}: SceneListSidebarProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNameId, setEditingNameId] = useState<string | null>(null);

  const MAX_SCENES = 5;

  return (
    <div className="flex flex-col h-full">
      {/* Scene cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {scenes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 px-3 text-center">
            <svg className="w-8 h-8 text-gray-700 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <p className="text-xs text-gray-500">Add your first scene</p>
          </div>
        )}

        {scenes.map((scene, index) => {
          const meta = getSceneMetadata(scene.type);
          const isSelected = selectedSceneId === scene.id;
          const category = meta?.category ?? 'text';
          const iconPath = SCENE_TYPE_ICONS[category] ?? SCENE_TYPE_ICONS.text;

          return (
            <div
              key={scene.id}
              onClick={() => onSelectScene(isSelected ? null : scene.id)}
              className={`
                group relative flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer transition-all
                ${isSelected
                  ? 'bg-blue-500/15 border border-blue-500/50'
                  : 'border border-transparent hover:bg-gray-800/60'
                }
              `}
            >
              {/* Scene type icon */}
              <div className={`shrink-0 w-7 h-7 rounded-md flex items-center justify-center ${isSelected ? 'bg-blue-500/20' : 'bg-gray-800'}`}>
                <svg className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
                </svg>
              </div>

              {/* Scene info */}
              <div className="min-w-0 flex-1">
                {editingNameId === scene.id ? (
                  <input
                    type="text"
                    value={scene.name}
                    autoFocus
                    onBlur={() => setEditingNameId(null)}
                    onKeyDown={(e) => { if (e.key === 'Enter') setEditingNameId(null); }}
                    onChange={(e) => onUpdateScene(scene.id, { name: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-transparent border-0 p-0 text-xs font-medium text-white outline-none focus:ring-0"
                  />
                ) : (
                  <p
                    className="text-xs font-medium text-white truncate"
                    onDoubleClick={(e) => { e.stopPropagation(); setEditingNameId(scene.id); }}
                  >
                    {scene.name}
                  </p>
                )}
                <p className="text-[10px] text-gray-500">{(scene.duration / 30).toFixed(1)}s</p>
              </div>

              {/* Reorder buttons */}
              <div className="hidden group-hover:flex flex-col gap-0.5 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); if (index > 0) onReorderScenes(index, index - 1); }}
                  disabled={index === 0}
                  className="p-0.5 text-gray-500 hover:text-gray-300 disabled:opacity-20"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                  </svg>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); if (index < scenes.length - 1) onReorderScenes(index, index + 1); }}
                  disabled={index === scenes.length - 1}
                  className="p-0.5 text-gray-500 hover:text-gray-300 disabled:opacity-20"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              </div>

              {/* Delete button */}
              <button
                onClick={(e) => { e.stopPropagation(); onRemoveScene(scene.id); }}
                className="hidden group-hover:block shrink-0 p-1 text-gray-500 hover:text-red-400 transition"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-gray-800">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[10px] text-gray-500">{scenes.length}/{MAX_SCENES} scenes</span>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          disabled={scenes.length >= MAX_SCENES}
          className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Scene
        </button>
      </div>

      <AddSceneModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddScene={(type) => { onAddScene(type); setModalOpen(false); }}
      />
    </div>
  );
}
```

**Step 2: Wire into EditorShell**

Replace the left `<aside>` placeholder with the real `SceneListSidebar` component, passing all required props from `useProjectConfig()`.

**Step 3: Run dev server to verify scene list renders and interactions work**

Run: `npm run dev`
Expected: Scene list sidebar with add, select, reorder, delete, double-click-to-rename

**Step 4: Commit**

```bash
git add components/editor/SceneListSidebar.tsx components/editor/EditorShell.tsx
git commit -m "feat: add SceneListSidebar with select, reorder, rename, delete"
```

---

### Task 3: Build PropertiesPanel with Content tab

**Files:**
- Create: `components/editor/PropertiesPanel.tsx`
- Modify: `components/editor/EditorShell.tsx`

**Step 1: Create PropertiesPanel with tab switching**

This component:
- Shows 3 tabs (Content | Media | Style) when a scene is selected
- Shows global settings tabs (Colors & Fonts | Format | Audio | Export) when no scene selected
- Content tab reuses the existing `SceneContentEditor` component directly
- Media and Style tabs render placeholder text (built in Tasks 4-5)

```tsx
// components/editor/PropertiesPanel.tsx
'use client';

import React, { useState } from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';
import type { ProjectConfig, GlobalStyle, AudioConfig } from '@/lib/types/project-config';
import type { AspectRatio } from '@/lib/types/video-config';
import SceneContentEditor from '../wizard/SceneContentEditor';

interface PropertiesPanelProps {
  selectedScene: SceneDefinition | null;
  project: ProjectConfig;
  onUpdateSceneConfig: (sceneId: string, configUpdates: Partial<SceneConfig>) => void;
  onUpdateGlobalStyle: (updates: Partial<GlobalStyle>) => void;
  onUpdateGlobalColors: (updates: Partial<GlobalStyle['defaultColors']>) => void;
  onUpdateFormat: (aspectRatio: AspectRatio) => void;
  onUpdateAudio: (updates: Partial<AudioConfig>) => void;
}

type SceneTab = 'content' | 'media' | 'style';
type GlobalTab = 'colors' | 'format' | 'audio' | 'export';

export default function PropertiesPanel({
  selectedScene,
  project,
  onUpdateSceneConfig,
  onUpdateGlobalStyle,
  onUpdateGlobalColors,
  onUpdateFormat,
  onUpdateAudio,
}: PropertiesPanelProps) {
  const [sceneTab, setSceneTab] = useState<SceneTab>('content');
  const [globalTab, setGlobalTab] = useState<GlobalTab>('colors');

  if (selectedScene) {
    return (
      <div className="flex flex-col h-full">
        {/* Scene name header */}
        <div className="px-4 pt-4 pb-2">
          <p className="text-sm font-semibold text-white truncate">{selectedScene.name}</p>
          <p className="text-[10px] text-gray-500 mt-0.5">{selectedScene.type} • {(selectedScene.duration / 30).toFixed(1)}s</p>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-gray-800 px-4">
          {(['content', 'media', 'style'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSceneTab(tab)}
              className={`px-3 py-2 text-xs font-medium capitalize transition-colors border-b-2 ${
                sceneTab === tab
                  ? 'text-blue-400 border-blue-400'
                  : 'text-gray-500 border-transparent hover:text-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-4">
          {sceneTab === 'content' && (
            <SceneContentEditor
              scene={selectedScene}
              onUpdateConfig={(updates) => onUpdateSceneConfig(selectedScene.id, updates)}
            />
          )}
          {sceneTab === 'media' && (
            <div className="text-gray-500 text-sm">Media tab — coming in Task 4</div>
          )}
          {sceneTab === 'style' && (
            <div className="text-gray-500 text-sm">Style tab — coming in Task 5</div>
          )}
        </div>
      </div>
    );
  }

  // No scene selected — global settings
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2">
        <p className="text-sm font-semibold text-white">Project Settings</p>
      </div>

      {/* Global tab bar */}
      <div className="flex border-b border-gray-800 px-2 overflow-x-auto">
        {([
          { key: 'colors' as const, label: 'Colors' },
          { key: 'format' as const, label: 'Format' },
          { key: 'audio' as const, label: 'Audio' },
          { key: 'export' as const, label: 'Export' },
        ]).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setGlobalTab(key)}
            className={`px-3 py-2 text-xs font-medium transition-colors border-b-2 whitespace-nowrap ${
              globalTab === key
                ? 'text-blue-400 border-blue-400'
                : 'text-gray-500 border-transparent hover:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Global tab content — reuse existing step content inline */}
      <div className="flex-1 overflow-y-auto p-4">
        {globalTab === 'colors' && (
          <div className="text-gray-500 text-sm">Colors & fonts — will inline StyleStep content</div>
        )}
        {globalTab === 'format' && (
          <div className="text-gray-500 text-sm">Format — will inline FineTuneStep format section</div>
        )}
        {globalTab === 'audio' && (
          <div className="text-gray-500 text-sm">Audio — will inline FineTuneStep audio section</div>
        )}
        {globalTab === 'export' && (
          <div className="text-gray-500 text-sm">Export — will inline ExportStep content</div>
        )}
      </div>
    </div>
  );
}
```

**Step 2: Wire into EditorShell**

Replace the right `<aside>` placeholder. Compute `selectedScene` from `project.scenes.find(s => s.id === selectedSceneId)`.

**Step 3: Verify Content tab works**

Run: `npm run dev`
Expected: Select a scene in left sidebar → right panel shows Content tab with existing scene fields

**Step 4: Commit**

```bash
git add components/editor/PropertiesPanel.tsx components/editor/EditorShell.tsx
git commit -m "feat: add PropertiesPanel with Content tab and global settings tabs"
```

---

### Task 4: Build Media tab for per-scene image upload

**Files:**
- Create: `components/editor/SceneMediaTab.tsx`
- Modify: `components/editor/PropertiesPanel.tsx`

**Step 1: Create SceneMediaTab**

This is the key missing piece. It reads the scene type and shows relevant upload slots. Each slot:
- Shows a drag-and-drop zone / preview thumbnail
- Has an "Upload" button that triggers a hidden file input
- Converts to base64 and calls `onUpdateSceneConfig` with the right field
- Has a "Remove" button when an image is set

The component maps scene types to their media slots:
- All scenes: `backgroundImage`, `backgroundVideo`
- `productShowcase`: `productShowcase.productImage`
- `logoReveal`: `logoReveal.logoUrl`
- `testimonial`: `testimonial.authorImage`
- `beforeAfter`: `beforeAfter.beforeImage`, `beforeAfter.afterImage`
- `splitScreen`: `splitScreen.leftContent.image`, `splitScreen.rightContent.image`
- `gallery`: `gallery.images[]`

```tsx
// components/editor/SceneMediaTab.tsx
'use client';

import React, { useRef } from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';

interface SceneMediaTabProps {
  scene: SceneDefinition;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

interface MediaSlot {
  label: string;
  description: string;
  currentValue: string | undefined;
  accept: 'image/*' | 'video/*';
  maxSizeMB: number;
  onSet: (base64: string) => void;
  onRemove: () => void;
}

export default function SceneMediaTab({ scene, onUpdateConfig }: SceneMediaTabProps) {
  const slots = getMediaSlots(scene, onUpdateConfig);

  return (
    <div className="space-y-4">
      {slots.length === 0 && (
        <p className="text-gray-500 text-sm">No media slots for this scene type.</p>
      )}
      {slots.map((slot) => (
        <MediaSlotUploader key={slot.label} slot={slot} />
      ))}
    </div>
  );
}

function MediaSlotUploader({ slot }: { slot: MediaSlot }) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const expectedType = slot.accept === 'image/*' ? 'image/' : 'video/';
    if (!file.type.startsWith(expectedType)) {
      alert(`Please upload ${slot.accept === 'image/*' ? 'an image' : 'a video'} file`);
      return;
    }
    if (file.size > slot.maxSizeMB * 1024 * 1024) {
      alert(`File must be smaller than ${slot.maxSizeMB}MB`);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => slot.onSet(reader.result as string);
    reader.readAsDataURL(file);

    // Reset input so the same file can be re-selected
    e.target.value = '';
  };

  const isImage = slot.accept === 'image/*';

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-xs font-medium text-white">{slot.label}</p>
          <p className="text-[10px] text-gray-500">{slot.description}</p>
        </div>
      </div>

      {slot.currentValue ? (
        <div className="space-y-2">
          <div className="rounded-md overflow-hidden border border-gray-700 bg-gray-800">
            {isImage ? (
              <img src={slot.currentValue} alt={slot.label} className="w-full h-24 object-cover" />
            ) : (
              <video src={slot.currentValue} className="w-full h-24 object-cover" muted playsInline />
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="flex-1 py-1.5 text-[11px] font-medium text-white bg-gray-800 hover:bg-gray-700 rounded-md transition"
            >
              Replace
            </button>
            <button
              onClick={slot.onRemove}
              className="py-1.5 px-3 text-[11px] font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-md transition"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          className="w-full py-6 border-2 border-dashed border-gray-700 rounded-lg text-gray-500 text-xs hover:border-gray-500 hover:text-gray-400 transition"
        >
          Click to upload {isImage ? 'image' : 'video'}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={slot.accept}
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}

function getMediaSlots(scene: SceneDefinition, onUpdateConfig: (updates: Partial<SceneConfig>) => void): MediaSlot[] {
  const cfg = scene.config;
  const slots: MediaSlot[] = [];

  // All scenes get background image/video
  slots.push({
    label: 'Background Image',
    description: 'Background image for this scene',
    currentValue: cfg.backgroundImage,
    accept: 'image/*',
    maxSizeMB: 2,
    onSet: (val) => onUpdateConfig({ backgroundImage: val }),
    onRemove: () => onUpdateConfig({ backgroundImage: undefined }),
  });

  slots.push({
    label: 'Background Video',
    description: 'Video background (overrides image)',
    currentValue: cfg.backgroundVideo,
    accept: 'video/*',
    maxSizeMB: 10,
    onSet: (val) => onUpdateConfig({ backgroundVideo: val }),
    onRemove: () => onUpdateConfig({ backgroundVideo: undefined }),
  });

  // Type-specific slots
  switch (scene.type) {
    case 'productShowcase': {
      const c = cfg.productShowcase;
      slots.push({
        label: 'Product Image',
        description: 'Image of the product to showcase',
        currentValue: c?.productImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ productShowcase: { ...c, productImage: val } }),
        onRemove: () => onUpdateConfig({ productShowcase: { ...c, productImage: undefined } }),
      });
      break;
    }

    case 'logoReveal': {
      const c = cfg.logoReveal;
      slots.push({
        label: 'Logo Image',
        description: 'Your logo or brand mark',
        currentValue: c?.logoUrl,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ logoReveal: { ...c, logoUrl: val } }),
        onRemove: () => onUpdateConfig({ logoReveal: { ...c, logoUrl: undefined } }),
      });
      break;
    }

    case 'testimonial': {
      const c = cfg.testimonial;
      slots.push({
        label: 'Author Photo',
        description: 'Photo of the person being quoted',
        currentValue: c?.authorImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ testimonial: { ...c, authorImage: val } }),
        onRemove: () => onUpdateConfig({ testimonial: { ...c, authorImage: undefined } }),
      });
      break;
    }

    case 'beforeAfter': {
      const c = cfg.beforeAfter;
      slots.push({
        label: 'Before Image',
        description: 'The "before" state',
        currentValue: c?.beforeImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ beforeAfter: { ...c, beforeImage: val } }),
        onRemove: () => onUpdateConfig({ beforeAfter: { ...c, beforeImage: undefined } }),
      });
      slots.push({
        label: 'After Image',
        description: 'The "after" state',
        currentValue: c?.afterImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ beforeAfter: { ...c, afterImage: val } }),
        onRemove: () => onUpdateConfig({ beforeAfter: { ...c, afterImage: undefined } }),
      });
      break;
    }

    case 'splitScreen': {
      const c = cfg.splitScreen;
      slots.push({
        label: 'Left Image',
        description: 'Image for the left panel',
        currentValue: c?.leftContent?.image,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ splitScreen: { ...c, leftContent: { ...c?.leftContent, image: val } } }),
        onRemove: () => onUpdateConfig({ splitScreen: { ...c, leftContent: { ...c?.leftContent, image: undefined } } }),
      });
      slots.push({
        label: 'Right Image',
        description: 'Image for the right panel',
        currentValue: c?.rightContent?.image,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ splitScreen: { ...c, rightContent: { ...c?.rightContent, image: val } } }),
        onRemove: () => onUpdateConfig({ splitScreen: { ...c, rightContent: { ...c?.rightContent, image: undefined } } }),
      });
      break;
    }

    // Gallery gets handled differently — multiple images
    // For now, provide a single "add image" slot; full gallery management in a follow-up
    case 'gallery': {
      const c = cfg.gallery;
      const images = c?.images ?? [];
      images.forEach((img, i) => {
        slots.push({
          label: `Gallery Image ${i + 1}`,
          description: img.caption || `Image ${i + 1}`,
          currentValue: img.url,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => {
            const newImages = [...images];
            newImages[i] = { ...newImages[i], url: val };
            onUpdateConfig({ gallery: { ...c, images: newImages } });
          },
          onRemove: () => {
            const newImages = images.filter((_, j) => j !== i);
            onUpdateConfig({ gallery: { ...c, images: newImages } });
          },
        });
      });
      // "Add image" pseudo-slot
      if (images.length < 9) {
        slots.push({
          label: 'Add Gallery Image',
          description: `Add image ${images.length + 1}`,
          currentValue: undefined,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => {
            onUpdateConfig({ gallery: { ...c, images: [...images, { url: val }] } });
          },
          onRemove: () => {},
        });
      }
      break;
    }
  }

  return slots;
}
```

**Step 2: Wire into PropertiesPanel**

Replace the `{sceneTab === 'media' && ...}` placeholder with `<SceneMediaTab scene={selectedScene} onUpdateConfig={...} />`.

**Step 3: Test image upload end-to-end**

Run: `npm run dev`
Expected: Add a productShowcase scene → select it → Media tab → upload a product image → preview shows in slot → can replace and remove

**Step 4: Commit**

```bash
git add components/editor/SceneMediaTab.tsx components/editor/PropertiesPanel.tsx
git commit -m "feat: add SceneMediaTab with per-scene image/video upload slots"
```

---

### Task 5: Build Style tab for per-scene style overrides

**Files:**
- Create: `components/editor/SceneStyleTab.tsx`
- Modify: `components/editor/PropertiesPanel.tsx`

**Step 1: Create SceneStyleTab**

Shows per-scene overrides: background pattern, color overrides, animation style. Uses the existing `BackgroundPattern` type and `AnimationStyle`/`ANIMATION_STYLES` from `video-config.ts`.

```tsx
// components/editor/SceneStyleTab.tsx
'use client';

import React from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';
import type { BackgroundPattern } from '@/lib/utils/backgrounds';
import { ANIMATION_STYLES, type AnimationStyle } from '@/lib/types/video-config';

interface SceneStyleTabProps {
  scene: SceneDefinition;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

const PATTERNS: { value: BackgroundPattern; label: string }[] = [
  { value: 'solid', label: 'Solid' },
  { value: 'gradient', label: 'Gradient' },
  { value: 'noise', label: 'Noise' },
  { value: 'grid', label: 'Grid' },
  { value: 'stripes', label: 'Stripes' },
];

const selectClass = 'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';
const labelClass = 'text-xs font-medium text-gray-400 mb-1 block';

export default function SceneStyleTab({ scene, onUpdateConfig }: SceneStyleTabProps) {
  const cfg = scene.config;

  return (
    <div className="space-y-5">
      {/* Background Pattern */}
      <div>
        <label className={labelClass}>Background Pattern</label>
        <div className="grid grid-cols-3 gap-2">
          {PATTERNS.map((p) => (
            <button
              key={p.value}
              onClick={() => onUpdateConfig({ backgroundPattern: p.value })}
              className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors border ${
                cfg.backgroundPattern === p.value
                  ? 'border-blue-500 bg-blue-500/15 text-blue-400'
                  : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color Overrides */}
      <div>
        <label className={labelClass}>Scene Colors (override global)</label>
        <div className="space-y-2">
          {([
            { key: 'backgroundColor', label: 'Background' },
            { key: 'primaryColor', label: 'Primary' },
            { key: 'accentColor', label: 'Accent' },
            { key: 'textColor', label: 'Text' },
          ] as const).map(({ key, label }) => (
            <div key={key} className="flex items-center gap-3">
              <span className="text-xs text-gray-400 w-20">{label}</span>
              <input
                type="color"
                value={(cfg[key] as string) ?? '#000000'}
                onChange={(e) => onUpdateConfig({ [key]: e.target.value })}
                className="h-7 w-10 bg-gray-800 border border-gray-700 rounded cursor-pointer"
              />
              {cfg[key] && (
                <button
                  onClick={() => onUpdateConfig({ [key]: undefined })}
                  className="text-[10px] text-gray-500 hover:text-red-400"
                >
                  Reset
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Animation Style Override */}
      <div>
        <label className={labelClass}>Animation Feel</label>
        <div className="space-y-1.5">
          {(Object.keys(ANIMATION_STYLES) as AnimationStyle[]).map((styleKey) => {
            const config = ANIMATION_STYLES[styleKey];
            const isActive = cfg.entranceAnimation === styleKey;
            return (
              <button
                key={styleKey}
                onClick={() => onUpdateConfig({ entranceAnimation: styleKey as any })}
                className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                  isActive
                    ? 'border-blue-500 bg-blue-500/15 text-white'
                    : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                }`}
              >
                <span className="font-medium">{config.label}</span>
                <span className="text-gray-500 ml-2">{config.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Wire into PropertiesPanel**

Replace the `{sceneTab === 'style' && ...}` placeholder with `<SceneStyleTab scene={selectedScene} onUpdateConfig={...} />`.

**Step 3: Verify style controls work**

Run: `npm run dev`
Expected: Select scene → Style tab → change background pattern, colors, animation → changes persist

**Step 4: Commit**

```bash
git add components/editor/SceneStyleTab.tsx components/editor/PropertiesPanel.tsx
git commit -m "feat: add SceneStyleTab with background pattern, colors, animation overrides"
```

---

### Task 6: Build Global Settings panels (Colors, Format, Audio, Export)

**Files:**
- Create: `components/editor/GlobalSettingsPanel.tsx`
- Modify: `components/editor/PropertiesPanel.tsx`

**Step 1: Create GlobalSettingsPanel**

Extract the content from `StyleStep.tsx`, `FineTuneStep.tsx`, and `ExportStep.tsx` into a single component with 4 tabs. This reuses the exact same UI patterns but renders them in the right sidebar instead of wizard steps.

Key sections:
- **Colors tab**: Color pickers + presets, font family/weight, animation feel, scene transitions (from StyleStep)
- **Format tab**: Aspect ratio picker (from FineTuneStep format section)
- **Audio tab**: Music URL, volume, fade controls, scene timing sliders (from FineTuneStep audio + timing sections)
- **Export tab**: Video summary, quality presets, render button (from ExportStep)

Also add template picker and "Start from scratch" button to the top of Colors tab (or as a separate section in the sidebar header) so users can still load templates.

**Step 2: Wire into PropertiesPanel**

Replace global tab placeholders with `<GlobalSettingsPanel tab={globalTab} ... />`.

**Step 3: Verify all global settings work**

Run: `npm run dev`
Expected: Click away from scenes (deselect) → right panel shows global settings → all controls work as before

**Step 4: Commit**

```bash
git add components/editor/GlobalSettingsPanel.tsx components/editor/PropertiesPanel.tsx
git commit -m "feat: add GlobalSettingsPanel with colors, format, audio, export tabs"
```

---

### Task 7: Build Media Library drawer

**Files:**
- Create: `components/editor/MediaLibraryDrawer.tsx`
- Modify: `components/editor/EditorShell.tsx`

**Step 1: Create MediaLibraryDrawer**

Bottom collapsible panel with 3 tabs:
- **My Uploads**: Grid of all media currently in the project (scans all scenes for `backgroundImage`, `productImage`, `logoUrl`, etc.). Shows thumbnails. Click = assigns to the selected scene's active media slot.
- **Stock Search**: Compact search bar + thumbnail results grid. Uses existing `stockMedia.ts` service. Click result = assign to selected scene.
- **AI Generate**: Prompt input + style picker dropdown (10 styles from `imageGeneration.ts`). Generate button. Results as thumbnails.

For now, the Stock and AI tabs can show "Configure API keys to enable" since the services require external API keys.

**Step 2: Wire into EditorShell**

Replace the bottom drawer placeholder with `<MediaLibraryDrawer>`.

**Step 3: Verify drawer expand/collapse and My Uploads tab works**

Run: `npm run dev`
Expected: Bottom bar toggles drawer. My Uploads tab shows any images already added to scenes.

**Step 4: Commit**

```bash
git add components/editor/MediaLibraryDrawer.tsx components/editor/EditorShell.tsx
git commit -m "feat: add MediaLibraryDrawer with uploads, stock, and AI generate tabs"
```

---

### Task 8: Add template picker to editor

**Files:**
- Modify: `components/editor/EditorShell.tsx`

**Step 1: Add template loading**

When the project has no scenes (fresh state), show a template picker overlay or prominent section in the center area (where the empty preview state currently is). Reuse the existing template data from `project-templates.ts`. Include the "Start from scratch" option.

Once a template is loaded or scenes are added, the template picker disappears and the normal editor layout takes over.

**Step 2: Verify template loading**

Run: `npm run dev`
Expected: Fresh load shows template picker. Click template → scenes populate → editor layout activates.

**Step 3: Commit**

```bash
git add components/editor/EditorShell.tsx
git commit -m "feat: add template picker for empty project state"
```

---

### Task 9: Mobile responsive layout

**Files:**
- Modify: `components/editor/EditorShell.tsx`

**Step 1: Add responsive breakpoints**

For `<1024px`:
- Hide left sidebar and right panel by default
- Show a bottom tab bar with 3 buttons: Scenes | Preview | Properties
- Tapping a tab shows that panel full-width
- Preview is the default visible panel
- Media library drawer works the same

Use Tailwind responsive classes (`lg:flex`, `lg:hidden`, etc.) to swap between layouts.

**Step 2: Test at various widths**

Run: `npm run dev`
Expected: Resize below 1024px → mobile layout with tab bar. All functionality accessible.

**Step 3: Commit**

```bash
git add components/editor/EditorShell.tsx
git commit -m "feat: add mobile responsive layout with tab navigation"
```

---

### Task 10: Clean up old wizard files

**Files:**
- Delete: `components/wizard/WizardShell.tsx`
- Delete: `components/wizard/StepNavigation.tsx`
- Delete: `components/wizard/steps/StartStep.tsx`
- Delete: `components/wizard/steps/ScenesStep.tsx`
- Delete: `components/wizard/steps/StyleStep.tsx`
- Delete: `components/wizard/steps/FineTuneStep.tsx`
- Delete: `components/wizard/steps/ExportStep.tsx`

**Keep**: `components/wizard/AddSceneModal.tsx` and `components/wizard/SceneContentEditor.tsx` — still used by the new editor.

**Step 1: Delete wizard files**

Remove the files listed above.

**Step 2: Verify no import errors**

Run: `npm run dev`
Expected: No build errors. App renders with the new editor layout.

**Step 3: Commit**

```bash
git rm components/wizard/WizardShell.tsx components/wizard/StepNavigation.tsx \
  components/wizard/steps/StartStep.tsx components/wizard/steps/ScenesStep.tsx \
  components/wizard/steps/StyleStep.tsx components/wizard/steps/FineTuneStep.tsx \
  components/wizard/steps/ExportStep.tsx
git commit -m "chore: remove old wizard components replaced by timeline editor"
```

---

## Summary

| Task | What it builds | Key files |
|------|---------------|-----------|
| 1 | EditorShell layout skeleton | `EditorShell.tsx`, `page.tsx` |
| 2 | SceneListSidebar | `SceneListSidebar.tsx` |
| 3 | PropertiesPanel + Content tab | `PropertiesPanel.tsx` |
| 4 | **Media tab (image upload)** | `SceneMediaTab.tsx` |
| 5 | Style tab (per-scene overrides) | `SceneStyleTab.tsx` |
| 6 | Global Settings panels | `GlobalSettingsPanel.tsx` |
| 7 | Media Library drawer | `MediaLibraryDrawer.tsx` |
| 8 | Template picker | `EditorShell.tsx` |
| 9 | Mobile responsive layout | `EditorShell.tsx` |
| 10 | Clean up old wizard | delete 7 files |

Tasks 1-6 are the core. Tasks 7-10 are polish. Each task is independently testable and committable.
