'use client';

import { useState, useRef, useEffect } from 'react';
import type { SceneDefinition, SceneType } from '@/lib/types/scenes';
import { getSceneMetadata } from '@/lib/types/scenes';
import AddSceneModal from '@/components/wizard/AddSceneModal';

const MAX_SCENES = 5;
const FPS = 30;

interface SceneListSidebarProps {
  scenes: SceneDefinition[];
  selectedSceneId: string | null;
  onSelectScene: (sceneId: string | null) => void;
  onAddScene: (type: SceneType) => void;
  onRemoveScene: (sceneId: string) => void;
  onReorderScenes: (fromIndex: number, toIndex: number) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
}

type SceneCategory = 'text' | 'visual' | 'data' | 'branding' | 'transition';

const CATEGORY_ICON_PATHS: Record<SceneCategory, string> = {
  text: 'M4 6h16M4 12h8m-8 6h16',
  visual: 'M4 16l4-4 4 4 4-6 4 6V4H4v12z',
  data: 'M16 12V4H8v8M4 20h16',
  branding: 'M12 2L2 7l10 5 10-5-10-5z',
  transition: 'M13 5l7 7-7 7M5 5l7 7-7 7',
};

function getCategoryForScene(scene: SceneDefinition): SceneCategory {
  const metadata = getSceneMetadata(scene.type);
  return metadata?.category ?? 'text';
}

function formatDuration(frames: number): string {
  return `${(frames / FPS).toFixed(1)}s`;
}

function SceneIcon({ category }: { category: SceneCategory }) {
  return (
    <div className="w-7 h-7 rounded-md bg-gray-700/80 flex items-center justify-center shrink-0">
      <svg
        className="w-3.5 h-3.5 text-gray-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={CATEGORY_ICON_PATHS[category]}
        />
      </svg>
    </div>
  );
}

function InlineNameEditor({
  name,
  onCommit,
}: {
  name: string;
  onCommit: (newName: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(name);

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  function handleConfirm(): void {
    const trimmed = value.trim();
    onCommit(trimmed.length > 0 ? trimmed : name);
  }

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleConfirm}
      onKeyDown={(e) => {
        if (e.key === 'Enter') handleConfirm();
        if (e.key === 'Escape') onCommit(name);
      }}
      className="bg-gray-700 text-white text-xs font-medium rounded px-1 py-0.5 w-full outline-none ring-1 ring-blue-500/50"
    />
  );
}

function SceneCard({
  scene,
  index,
  totalScenes,
  isSelected,
  onSelect,
  onRemove,
  onMoveUp,
  onMoveDown,
  onRename,
}: {
  scene: SceneDefinition;
  index: number;
  totalScenes: number;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRename: (newName: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const category = getCategoryForScene(scene);

  const selectedClasses = isSelected
    ? 'bg-blue-500/15 border border-blue-500/50'
    : 'border border-transparent hover:bg-gray-800/60';

  return (
    <div
      className={`group relative flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer transition-colors ${selectedClasses}`}
      onClick={onSelect}
    >
      <SceneIcon category={category} />

      <div className="flex-1 min-w-0">
        {editing ? (
          <InlineNameEditor
            name={scene.name}
            onCommit={(newName) => {
              setEditing(false);
              onRename(newName);
            }}
          />
        ) : (
          <p
            className="text-xs font-medium text-gray-200 truncate"
            onDoubleClick={(e) => {
              e.stopPropagation();
              setEditing(true);
            }}
          >
            {scene.name}
          </p>
        )}
        <span className="text-[10px] text-gray-500">{formatDuration(scene.duration)}</span>
      </div>

      {/* Hover action buttons */}
      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-0.5">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onMoveUp(); }}
          disabled={index === 0}
          className="p-1 text-gray-500 hover:text-white rounded disabled:opacity-20 disabled:cursor-not-allowed"
          aria-label="Move scene up"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onMoveDown(); }}
          disabled={index === totalScenes - 1}
          className="p-1 text-gray-500 hover:text-white rounded disabled:opacity-20 disabled:cursor-not-allowed"
          aria-label="Move scene down"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className="p-1 text-gray-500 hover:text-red-400 rounded"
          aria-label="Remove scene"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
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

  function handleSelect(sceneId: string): void {
    if (selectedSceneId === sceneId) {
      onSelectScene(null);
    } else {
      onSelectScene(sceneId);
    }
  }

  function handleAddScene(type: SceneType): void {
    onAddScene(type);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Scene list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {scenes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
            <svg
              className="w-10 h-10 text-gray-700 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
              />
            </svg>
            <p className="text-gray-500 text-xs">No scenes yet</p>
            <p className="text-gray-600 text-[10px] mt-1">Add a scene to get started</p>
          </div>
        ) : (
          scenes.map((scene, index) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              index={index}
              totalScenes={scenes.length}
              isSelected={selectedSceneId === scene.id}
              onSelect={() => handleSelect(scene.id)}
              onRemove={() => onRemoveScene(scene.id)}
              onMoveUp={() => onReorderScenes(index, index - 1)}
              onMoveDown={() => onReorderScenes(index, index + 1)}
              onRename={(newName) => onUpdateScene(scene.id, { name: newName })}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 px-3 py-2.5 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-gray-500">
            {scenes.length}/{MAX_SCENES} scenes
          </span>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          disabled={scenes.length >= MAX_SCENES}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Scene
        </button>
      </div>

      <AddSceneModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddScene={handleAddScene}
      />
    </div>
  );
}
