'use client';

import { useState } from 'react';
import { useProjectConfig } from '@/lib/context/ProjectConfigContext';
import { ProjectVideoPlayer } from '@/components/video/ProjectVideoPlayer';
import SceneListSidebar from '@/components/editor/SceneListSidebar';
import PropertiesPanel from '@/components/editor/PropertiesPanel';

export default function EditorShell() {
  const {
    project, undo, redo, canUndo, canRedo,
    addScene, removeScene, reorderScenes, updateScene,
    updateSceneConfig, updateGlobalStyle, updateGlobalColors, updateFormat, updateAudio, updateTransition,
  } = useProjectConfig();
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
  const [mediaDrawerOpen, setMediaDrawerOpen] = useState(false);

  const selectedScene = project.scenes.find((s) => s.id === selectedSceneId) ?? null;
  const hasScenes = project.scenes.length > 0;

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-gray-800 shrink-0">
        <h1 className="text-lg font-semibold tracking-tight">Video Creator</h1>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Undo"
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
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Redo"
            title="Redo (Ctrl+Y)"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a5 5 0 00-5 5v2M21 10l-4-4M21 10l-4 4" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main 3-column layout */}
      <div className="flex flex-1 min-h-0">
        {/* Left sidebar - Scene list */}
        <aside className="w-52 border-r border-gray-800 bg-gray-900 overflow-y-auto shrink-0">
          <SceneListSidebar
            scenes={project.scenes}
            selectedSceneId={selectedSceneId}
            onSelectScene={setSelectedSceneId}
            onAddScene={addScene}
            onRemoveScene={removeScene}
            onReorderScenes={reorderScenes}
            onUpdateScene={updateScene}
          />
        </aside>

        {/* Center - Video preview */}
        <main className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
          {hasScenes ? (
            <ProjectVideoPlayer project={project} className="w-full max-w-3xl" />
          ) : (
            <div className="w-full max-w-3xl aspect-video bg-gray-900 rounded-xl flex items-center justify-center border border-gray-800">
              <div className="text-center">
                <svg className="w-12 h-12 text-gray-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-500 text-sm">Add scenes to preview your video</p>
              </div>
            </div>
          )}
        </main>

        {/* Right sidebar - Properties panel */}
        <aside className="w-80 border-l border-gray-800 bg-gray-900 shrink-0">
          <PropertiesPanel
            selectedScene={selectedScene}
            project={project}
            onUpdateSceneConfig={updateSceneConfig}
            onUpdateGlobalStyle={updateGlobalStyle}
            onUpdateGlobalColors={updateGlobalColors}
            onUpdateFormat={updateFormat}
            onUpdateAudio={updateAudio}
            onUpdateScene={updateScene}
            onUpdateTransition={updateTransition}
          />
        </aside>
      </div>

      {/* Bottom bar - Media library drawer */}
      <div className="border-t border-gray-800 shrink-0">
        <button
          type="button"
          onClick={() => setMediaDrawerOpen(!mediaDrawerOpen)}
          className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-900 transition-colors"
        >
          <span>Media Library</span>
          <svg
            className={`w-4 h-4 transition-transform ${mediaDrawerOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        {mediaDrawerOpen && (
          <div className="h-48 bg-gray-900 border-t border-gray-800 overflow-y-auto">
            <div className="p-4 text-sm text-gray-500">Media library content</div>
          </div>
        )}
      </div>
    </div>
  );
}
