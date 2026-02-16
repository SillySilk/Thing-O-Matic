'use client';

import { useState, useEffect } from 'react';
import { useProjectConfig } from '@/lib/context/ProjectConfigContext';
import { ProjectVideoPlayer } from '@/components/video/ProjectVideoPlayer';
import SceneListSidebar from '@/components/editor/SceneListSidebar';
import PropertiesPanel from '@/components/editor/PropertiesPanel';
import MediaLibraryDrawer from '@/components/editor/MediaLibraryDrawer';
import CanvasOverlay from '@/components/editor/CanvasOverlay';
import { projectTemplates, TEMPLATE_CATEGORIES } from '@/lib/templates/project-templates';
import type { TemplateCategory, ProjectTemplate } from '@/lib/templates/project-templates';

type MobilePanel = 'preview' | 'scenes' | 'properties';

export default function EditorShell() {
  const {
    project, undo, redo, canUndo, canRedo,
    addScene, removeScene, reorderScenes, updateScene,
    updateSceneConfig, updateGlobalStyle, updateGlobalColors, updateFormat, updateAudio, updateTransition,
    loadTemplate, resetProject,
  } = useProjectConfig();
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
  const [selectedCanvasElementId, setSelectedCanvasElementId] = useState<string | null>(null);
  const [mediaDrawerOpen, setMediaDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory | 'All'>('All');
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>('preview');

  const selectedScene = project.scenes.find((s) => s.id === selectedSceneId) ?? null;
  const isCanvasScene = selectedScene?.type === 'canvas';
  const hasScenes = project.scenes.length > 0;

  // Clear canvas element selection when switching scenes
  useEffect(() => {
    setSelectedCanvasElementId(null);
  }, [selectedSceneId]);

  // Delete key removes selected canvas element
  useEffect(() => {
    if (!isCanvasScene || !selectedCanvasElementId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' && selectedCanvasElementId && selectedScene) {
        const canvas = selectedScene.config.canvas;
        if (!canvas) return;
        const newElements = canvas.elements.filter((el) => el.id !== selectedCanvasElementId);
        updateSceneConfig(selectedScene.id, { canvas: { ...canvas, elements: newElements } });
        setSelectedCanvasElementId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCanvasScene, selectedCanvasElementId, selectedScene, updateSceneConfig]);

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold tracking-tight">Video Creator</h1>
          {hasScenes && (
            <>
              <button
                type="button"
                onClick={() => {
                  setSelectedSceneId(null);
                  setSelectedCanvasElementId(null);
                }}
                className={`px-3 py-1 text-xs rounded-md border transition-colors ${
                  selectedSceneId === null
                    ? 'text-blue-400 border-blue-500/50 bg-blue-500/10'
                    : 'text-gray-400 hover:text-white border-gray-700 hover:border-gray-500 hover:bg-gray-800'
                }`}
                title="View project settings"
              >
                Project Settings
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Start over? This will clear all scenes and settings.')) {
                    resetProject();
                    setSelectedSceneId(null);
                    setSelectedCanvasElementId(null);
                  }
                }}
                className="px-3 py-1 text-xs text-gray-400 hover:text-white rounded-md border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-colors"
                title="Reset project and start over"
              >
                New Project
              </button>
            </>
          )}
        </div>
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
        {/* Left sidebar - Scene list (desktop only) */}
        <aside className="hidden lg:flex w-52 border-r border-gray-800 bg-gray-900 overflow-y-auto shrink-0 flex-col">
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

        {/* Center - Video preview (desktop) */}
        <main className={`hidden lg:block flex-1 overflow-y-auto ${hasScenes ? 'lg:flex items-center justify-center p-6' : 'p-6'}`}>
          {hasScenes ? (
            <div className="relative w-full max-w-3xl">
              <ProjectVideoPlayer project={project} className="w-full" />
              {isCanvasScene && selectedScene?.config.canvas && (
                <CanvasOverlay
                  canvasConfig={selectedScene.config.canvas}
                  selectedElementId={selectedCanvasElementId}
                  onSelectElement={setSelectedCanvasElementId}
                  onUpdateConfig={(updates) => updateSceneConfig(selectedScene.id, updates)}
                />
              )}
            </div>
          ) : (
            <TemplatePicker
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSelectTemplate={(template) => loadTemplate(structuredClone(template.project))}
              onStartFromScratch={resetProject}
            />
          )}
        </main>

        {/* Mobile panel area (< lg only) */}
        <div className="flex-1 overflow-y-auto lg:hidden">
          {mobilePanel === 'preview' && (
            <div className={`h-full ${hasScenes ? 'flex items-center justify-center p-4' : 'p-4'}`}>
              {hasScenes ? (
                <div className="relative w-full max-w-3xl">
                  <ProjectVideoPlayer project={project} className="w-full" />
                  {isCanvasScene && selectedScene?.config.canvas && (
                    <CanvasOverlay
                      canvasConfig={selectedScene.config.canvas}
                      selectedElementId={selectedCanvasElementId}
                      onSelectElement={setSelectedCanvasElementId}
                      onUpdateConfig={(updates) => updateSceneConfig(selectedScene.id, updates)}
                    />
                  )}
                </div>
              ) : (
                <TemplatePicker
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onSelectTemplate={(template) => loadTemplate(structuredClone(template.project))}
                  onStartFromScratch={resetProject}
                />
              )}
            </div>
          )}
          {mobilePanel === 'scenes' && (
            <div className="h-full bg-gray-900">
              <SceneListSidebar
                scenes={project.scenes}
                selectedSceneId={selectedSceneId}
                onSelectScene={setSelectedSceneId}
                onAddScene={addScene}
                onRemoveScene={removeScene}
                onReorderScenes={reorderScenes}
                onUpdateScene={updateScene}
              />
            </div>
          )}
          {mobilePanel === 'properties' && (
            <div className="h-full bg-gray-900">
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
                selectedCanvasElementId={selectedCanvasElementId}
                onSelectCanvasElement={setSelectedCanvasElementId}
              />
            </div>
          )}
        </div>

        {/* Right sidebar - Properties panel (desktop only) */}
        <aside className="hidden lg:flex w-80 border-l border-gray-800 bg-gray-900 shrink-0 flex-col">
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
            selectedCanvasElementId={selectedCanvasElementId}
            onSelectCanvasElement={setSelectedCanvasElementId}
          />
        </aside>
      </div>

      {/* Mobile tab bar (< lg only) */}
      <MobileTabBar activePanel={mobilePanel} onSelectPanel={setMobilePanel} />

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
          <MediaLibraryDrawer
            project={project}
            onAssignMedia={(url) => {
              if (selectedScene) {
                updateSceneConfig(selectedScene.id, { backgroundImage: url });
              }
            }}
          />
        )}
      </div>
    </div>
  );
}

/* ---------- Template Picker (empty-state center panel) ---------- */

interface TemplatePickerProps {
  selectedCategory: TemplateCategory | 'All';
  onSelectCategory: (cat: TemplateCategory | 'All') => void;
  onSelectTemplate: (template: ProjectTemplate) => void;
  onStartFromScratch: () => void;
}

function TemplatePicker({
  selectedCategory,
  onSelectCategory,
  onSelectTemplate,
  onStartFromScratch,
}: TemplatePickerProps): React.ReactNode {
  const filteredTemplates =
    selectedCategory === 'All'
      ? projectTemplates
      : projectTemplates.filter((t) => t.category === selectedCategory);

  const categories: Array<TemplateCategory | 'All'> = ['All', ...TEMPLATE_CATEGORIES];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-1">Start Creating</h2>
        <p className="text-gray-400 text-sm">Choose a template or start from scratch</p>
      </div>

      {/* Start from Scratch */}
      <div className="mb-6 flex justify-center">
        <button
          type="button"
          onClick={onStartFromScratch}
          className="px-5 py-2.5 rounded-lg border border-dashed border-gray-600 text-gray-300 text-sm hover:border-gray-400 hover:text-white transition-colors"
        >
          Start from Scratch
        </button>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={() => onSelectTemplate(template)}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Template Card ---------- */

interface TemplateCardProps {
  template: ProjectTemplate;
  onSelect: () => void;
}

function TemplateCard({ template, onSelect }: TemplateCardProps): React.ReactNode {
  const colors = template.project.globalStyle.defaultColors;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="text-left bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 hover:bg-gray-850 transition-colors group"
    >
      {/* Name */}
      <h3 className="font-bold text-sm mb-1 group-hover:text-white">{template.name}</h3>

      {/* Badges */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
          {template.sceneCount} {template.sceneCount === 1 ? 'scene' : 'scenes'}
        </span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
          {template.category}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{template.description}</p>

      {/* Color swatches */}
      <div className="flex gap-1.5">
        {Object.values(colors).map((color, i) => (
          <span
            key={i}
            className="w-5 h-5 rounded-full border border-gray-700"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </button>
  );
}

/* ---------- Mobile Tab Bar ---------- */

const MOBILE_TABS: Array<{ panel: MobilePanel; label: string; iconPath: string }> = [
  {
    panel: 'scenes',
    label: 'Scenes',
    iconPath: 'M7 4v16M17 4v16M3 8h4m6 0h4m6 0h4M3 12h18M3 16h4m6 0h4m6 0h4',
  },
  {
    panel: 'preview',
    label: 'Preview',
    iconPath: 'M5 3l14 9-14 9V3z',
  },
  {
    panel: 'properties',
    label: 'Properties',
    iconPath: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m6-6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2',
  },
];

interface MobileTabBarProps {
  activePanel: MobilePanel;
  onSelectPanel: (panel: MobilePanel) => void;
}

function MobileTabBar({ activePanel, onSelectPanel }: MobileTabBarProps): React.ReactNode {
  return (
    <nav className="lg:hidden flex border-t border-gray-800 bg-gray-900 shrink-0">
      {MOBILE_TABS.map(({ panel, label, iconPath }) => {
        const isActive = activePanel === panel;
        return (
          <button
            key={panel}
            type="button"
            onClick={() => onSelectPanel(panel)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs transition-colors ${
              isActive
                ? 'text-blue-400 border-t-2 border-blue-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
            </svg>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
