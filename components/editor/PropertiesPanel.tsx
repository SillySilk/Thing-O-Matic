'use client';

import { useState } from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';
import type { ProjectConfig, GlobalStyle, AudioConfig, TransitionEntry } from '@/lib/types/project-config';
import type { AspectRatio } from '@/lib/types/video-config';
import SceneContentEditor from '@/components/wizard/SceneContentEditor';
import SceneMediaTab from '@/components/editor/SceneMediaTab';
import SceneStyleTab from '@/components/editor/SceneStyleTab';
import GlobalSettingsPanel from '@/components/editor/GlobalSettingsPanel';
import CanvasElementEditor from '@/components/editor/CanvasElementEditor';

type SceneTab = 'content' | 'media' | 'style';
type GlobalTab = 'colors' | 'format' | 'audio' | 'export';

interface PropertiesPanelProps {
  selectedScene: SceneDefinition | null;
  project: ProjectConfig;
  onUpdateSceneConfig: (sceneId: string, configUpdates: Partial<SceneConfig>) => void;
  onUpdateGlobalStyle: (updates: Partial<GlobalStyle>) => void;
  onUpdateGlobalColors: (updates: Partial<GlobalStyle['defaultColors']>) => void;
  onUpdateFormat: (aspectRatio: AspectRatio) => void;
  onUpdateAudio: (updates: Partial<AudioConfig>) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  onUpdateTransition: (fromSceneId: string, toSceneId: string, type: TransitionEntry['type']) => void;
  selectedCanvasElementId?: string | null;
  onSelectCanvasElement?: (id: string | null) => void;
}

const SCENE_TABS: SceneTab[] = ['content', 'media', 'style'];
const GLOBAL_TABS: GlobalTab[] = ['colors', 'format', 'audio', 'export'];

function TabBar<T extends string>({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
}): React.JSX.Element {
  return (
    <div className="flex border-b border-gray-800 shrink-0">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={`flex-1 text-xs capitalize py-2 border-b-2 transition-colors ${
            tab === activeTab
              ? 'text-blue-400 border-blue-400'
              : 'text-gray-500 border-transparent hover:text-gray-300'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function SceneHeader({
  scene,
  onUpdateScene,
}: {
  scene: SceneDefinition;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
}): React.JSX.Element {
  const durationSeconds = scene.duration / 30;

  return (
    <div className="p-4 border-b border-gray-800 shrink-0">
      <h2 className="text-sm font-semibold text-white truncate">{scene.name}</h2>
      <div className="flex items-center gap-2 mt-2">
        <label className="text-[10px] text-gray-500 shrink-0">Duration</label>
        <input
          type="range"
          min={0.5}
          max={30}
          step={0.5}
          value={durationSeconds}
          onChange={(e) => onUpdateScene(scene.id, { duration: Math.round(parseFloat(e.target.value) * 30) })}
          className="flex-1 h-1 accent-blue-500 cursor-pointer"
        />
        <span className="text-xs text-gray-400 w-10 text-right tabular-nums">{durationSeconds.toFixed(1)}s</span>
      </div>
    </div>
  );
}

function ScenePanel({
  scene,
  onUpdateSceneConfig,
  onUpdateScene,
  selectedCanvasElementId,
  onSelectCanvasElement,
}: {
  scene: SceneDefinition;
  onUpdateSceneConfig: (sceneId: string, configUpdates: Partial<SceneConfig>) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  selectedCanvasElementId?: string | null;
  onSelectCanvasElement?: (id: string | null) => void;
}): React.JSX.Element {
  const [sceneTab, setSceneTab] = useState<SceneTab>('content');
  const isCanvas = scene.type === 'canvas';

  function renderTabContent(): React.JSX.Element {
    switch (sceneTab) {
      case 'content':
        if (isCanvas && scene.config.canvas) {
          return (
            <CanvasElementEditor
              canvasConfig={scene.config.canvas}
              selectedElementId={selectedCanvasElementId ?? null}
              onSelectElement={onSelectCanvasElement ?? (() => {})}
              onUpdateConfig={(updates) => onUpdateSceneConfig(scene.id, updates)}
            />
          );
        }
        return (
          <SceneContentEditor
            scene={scene}
            onUpdateConfig={(configUpdates) => onUpdateSceneConfig(scene.id, configUpdates)}
          />
        );
      case 'media':
        return (
          <SceneMediaTab
            scene={scene}
            onUpdateConfig={(updates) => onUpdateSceneConfig(scene.id, updates)}
          />
        );
      case 'style':
        return (
          <SceneStyleTab
            scene={scene}
            onUpdateConfig={(updates) => onUpdateSceneConfig(scene.id, updates)}
          />
        );
    }
  }

  return (
    <>
      <SceneHeader scene={scene} onUpdateScene={onUpdateScene} />
      <TabBar tabs={SCENE_TABS} activeTab={sceneTab} onTabChange={setSceneTab} />
      <div className="flex-1 overflow-y-auto p-4">
        {renderTabContent()}
      </div>
    </>
  );
}

function GlobalPanel({
  project,
  onUpdateGlobalStyle,
  onUpdateGlobalColors,
  onUpdateFormat,
  onUpdateAudio,
  onUpdateScene,
  onUpdateTransition,
}: {
  project: ProjectConfig;
  onUpdateGlobalStyle: (updates: Partial<GlobalStyle>) => void;
  onUpdateGlobalColors: (updates: Partial<GlobalStyle['defaultColors']>) => void;
  onUpdateFormat: (aspectRatio: AspectRatio) => void;
  onUpdateAudio: (updates: Partial<AudioConfig>) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  onUpdateTransition: (fromSceneId: string, toSceneId: string, type: TransitionEntry['type']) => void;
}): React.JSX.Element {
  const [globalTab, setGlobalTab] = useState<GlobalTab>('colors');

  return (
    <>
      <div className="p-4 border-b border-gray-800 shrink-0">
        <h2 className="text-sm font-semibold text-white">Project Settings</h2>
      </div>
      <TabBar tabs={GLOBAL_TABS} activeTab={globalTab} onTabChange={setGlobalTab} />
      <div className="flex-1 overflow-y-auto p-4">
        <GlobalSettingsPanel
          activeTab={globalTab}
          project={project}
          onUpdateGlobalStyle={onUpdateGlobalStyle}
          onUpdateGlobalColors={onUpdateGlobalColors}
          onUpdateFormat={onUpdateFormat}
          onUpdateAudio={onUpdateAudio}
          onUpdateScene={onUpdateScene}
          onUpdateTransition={onUpdateTransition}
        />
      </div>
    </>
  );
}

export default function PropertiesPanel({
  selectedScene,
  project,
  onUpdateSceneConfig,
  onUpdateGlobalStyle,
  onUpdateGlobalColors,
  onUpdateFormat,
  onUpdateAudio,
  onUpdateScene,
  onUpdateTransition,
  selectedCanvasElementId,
  onSelectCanvasElement,
}: PropertiesPanelProps): React.JSX.Element {
  return (
    <div className="flex flex-col h-full">
      {selectedScene ? (
        <ScenePanel
          scene={selectedScene}
          onUpdateSceneConfig={onUpdateSceneConfig}
          onUpdateScene={onUpdateScene}
          selectedCanvasElementId={selectedCanvasElementId}
          onSelectCanvasElement={onSelectCanvasElement}
        />
      ) : (
        <GlobalPanel
          project={project}
          onUpdateGlobalStyle={onUpdateGlobalStyle}
          onUpdateGlobalColors={onUpdateGlobalColors}
          onUpdateFormat={onUpdateFormat}
          onUpdateAudio={onUpdateAudio}
          onUpdateScene={onUpdateScene}
          onUpdateTransition={onUpdateTransition}
        />
      )}
    </div>
  );
}
