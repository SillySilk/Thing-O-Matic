'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { ProjectConfig, GlobalStyle, AudioConfig, TransitionEntry } from '@/lib/types/project-config';
import type { SceneDefinition } from '@/lib/types/scenes';
import type { AspectRatio, AnimationStyle, FontFamily, FontWeight } from '@/lib/types/video-config';
import { ASPECT_RATIOS, ANIMATION_STYLES, FONT_WEIGHTS } from '@/lib/types/video-config';

// ── Props ──

interface GlobalSettingsPanelProps {
  activeTab: 'colors' | 'format' | 'audio' | 'export';
  project: ProjectConfig;
  onUpdateGlobalStyle: (updates: Partial<GlobalStyle>) => void;
  onUpdateGlobalColors: (updates: Partial<GlobalStyle['defaultColors']>) => void;
  onUpdateFormat: (aspectRatio: AspectRatio) => void;
  onUpdateAudio: (updates: Partial<AudioConfig>) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
  onUpdateTransition: (fromSceneId: string, toSceneId: string, type: TransitionEntry['type']) => void;
}

// ── Constants ──

const COLOR_PRESETS: Array<{
  name: string;
  colors: { primary: string; accent: string; background: string; text: string };
}> = [
  {
    name: 'Ocean',
    colors: { primary: '#007AFF', accent: '#00D4FF', background: '#0A1628', text: '#FFFFFF' },
  },
  {
    name: 'Sunset',
    colors: { primary: '#FF6B6B', accent: '#FFD93D', background: '#2C1810', text: '#FFFFFF' },
  },
  {
    name: 'Forest',
    colors: { primary: '#2ECC71', accent: '#27AE60', background: '#1A2F1A', text: '#FFFFFF' },
  },
  {
    name: 'Neon',
    colors: { primary: '#FF0055', accent: '#00FFAA', background: '#000000', text: '#FFFFFF' },
  },
  {
    name: 'Monochrome',
    colors: { primary: '#FFFFFF', accent: '#888888', background: '#1A1A1A', text: '#FFFFFF' },
  },
];

const FONT_FAMILIES: FontFamily[] = [
  'Inter',
  'Roboto',
  'Poppins',
  'Montserrat',
  'Playfair Display',
  'Bebas Neue',
  'Oswald',
  'Raleway',
  'Lato',
  'Open Sans',
];

const FONT_WEIGHT_OPTIONS = Object.keys(FONT_WEIGHTS) as FontWeight[];

const ANIMATION_STYLE_KEYS = Object.keys(ANIMATION_STYLES) as AnimationStyle[];

const TRANSITION_TYPES: Array<{ value: TransitionEntry['type']; label: string }> = [
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Slide' },
  { value: 'zoom', label: 'Zoom' },
  { value: 'none', label: 'None' },
];

const COLOR_FIELDS = [
  { key: 'primary', label: 'Primary' },
  { key: 'accent', label: 'Accent' },
  { key: 'background', label: 'Background' },
  { key: 'text', label: 'Text' },
] as const;

type QualityPreset = 'draft' | 'standard' | 'high' | 'ultra';

const QUALITY_PRESETS: Array<{ key: QualityPreset; label: string; description: string }> = [
  { key: 'draft', label: 'Draft', description: 'Fast render, lower quality' },
  { key: 'standard', label: 'Standard', description: 'Balanced quality and speed' },
  { key: 'high', label: 'High', description: 'High quality, slower render' },
  { key: 'ultra', label: 'Ultra', description: 'Maximum quality, slowest render' },
];

type RenderState = 'idle' | 'rendering' | 'complete';

// ── Tab Components ──

function ColorsTab({
  project,
  onUpdateGlobalStyle,
  onUpdateGlobalColors,
  onUpdateTransition,
}: {
  project: ProjectConfig;
  onUpdateGlobalStyle: (updates: Partial<GlobalStyle>) => void;
  onUpdateGlobalColors: (updates: Partial<GlobalStyle['defaultColors']>) => void;
  onUpdateTransition: (fromSceneId: string, toSceneId: string, type: TransitionEntry['type']) => void;
}): React.JSX.Element {
  const { globalStyle, transitions, scenes } = project;
  const { defaultColors } = globalStyle;

  function getSceneName(id: string): string {
    const found = scenes.find((s) => s.id === id);
    return found ? found.name : id;
  }

  return (
    <div className="space-y-6">
      {/* Color Pickers */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Colors</h3>
        <div className="space-y-2.5">
          {COLOR_FIELDS.map(({ key, label }) => (
            <div key={key} className="flex items-center gap-3">
              <span className="text-xs text-gray-300 w-20">{label}</span>
              <span
                className="w-5 h-5 rounded-full border border-gray-600 shrink-0"
                style={{ backgroundColor: defaultColors[key] }}
              />
              <input
                type="color"
                value={defaultColors[key]}
                onChange={(e) => onUpdateGlobalColors({ [key]: e.target.value })}
                className="h-7 w-10 bg-gray-800 border border-gray-700 rounded cursor-pointer"
              />
              <span className="text-xs text-gray-500 font-mono">{defaultColors[key]}</span>
            </div>
          ))}
        </div>

        {/* Preset Palettes */}
        <div className="mt-4">
          <p className="text-xs text-gray-400 mb-2">Presets</p>
          <div className="space-y-1.5">
            {COLOR_PRESETS.map((preset) => {
              const isActive =
                defaultColors.primary === preset.colors.primary &&
                defaultColors.accent === preset.colors.accent &&
                defaultColors.background === preset.colors.background &&
                defaultColors.text === preset.colors.text;

              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => onUpdateGlobalColors(preset.colors)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg border transition-colors ${
                    isActive
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="flex gap-1">
                    {Object.values(preset.colors).map((color, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full border border-gray-600"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-200">{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Typography */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Typography</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Font Family</label>
            <select
              value={globalStyle.defaultFont}
              onChange={(e) => onUpdateGlobalStyle({ defaultFont: e.target.value as FontFamily })}
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              {FONT_FAMILIES.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Font Weight</label>
            <select
              value={globalStyle.defaultFontWeight}
              onChange={(e) => onUpdateGlobalStyle({ defaultFontWeight: e.target.value as FontWeight })}
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              {FONT_WEIGHT_OPTIONS.map((weight) => (
                <option key={weight} value={weight}>
                  {weight.charAt(0).toUpperCase() + weight.slice(1)} ({FONT_WEIGHTS[weight]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Animation Feel */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Animation Feel</h3>
        <div className="flex flex-wrap gap-1.5">
          {ANIMATION_STYLE_KEYS.map((styleKey) => {
            const config = ANIMATION_STYLES[styleKey];
            const isActive = globalStyle.animationStyle === styleKey;

            return (
              <button
                key={styleKey}
                type="button"
                onClick={() => onUpdateGlobalStyle({ animationStyle: styleKey })}
                className={`flex-1 min-w-[100px] px-2.5 py-2.5 rounded-lg border text-left transition-colors ${
                  isActive
                    ? 'border-blue-500 bg-blue-500/15 text-white'
                    : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-600'
                }`}
              >
                <div className="text-xs font-medium">{config.label}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{config.description}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Scene Transitions */}
      {transitions.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-white mb-3">Scene Transitions</h3>
          <div className="space-y-2.5">
            {transitions.map((t, idx) => (
              <div
                key={`${t.fromSceneId}-${t.toSceneId}-${idx}`}
                className="flex items-center gap-2"
              >
                <span className="text-xs text-gray-300 flex-1 truncate">
                  {getSceneName(t.fromSceneId)}{' '}
                  <span className="text-gray-500">&rarr;</span>{' '}
                  {getSceneName(t.toSceneId)}
                </span>
                <select
                  value={t.type}
                  onChange={(e) =>
                    onUpdateTransition(
                      t.fromSceneId,
                      t.toSceneId,
                      e.target.value as TransitionEntry['type'],
                    )
                  }
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500"
                >
                  {TRANSITION_TYPES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function FormatTab({
  project,
  onUpdateFormat,
}: {
  project: ProjectConfig;
  onUpdateFormat: (aspectRatio: AspectRatio) => void;
}): React.JSX.Element {
  const aspectRatioEntries = Object.entries(ASPECT_RATIOS) as [AspectRatio, (typeof ASPECT_RATIOS)[AspectRatio]][];

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Aspect Ratio</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {aspectRatioEntries.map(([ratio, config]) => {
            const isActive = project.format.aspectRatio === ratio;
            return (
              <button
                key={ratio}
                type="button"
                onClick={() => onUpdateFormat(ratio)}
                className={`flex flex-col items-center justify-center px-2.5 py-3.5 rounded-lg border-2 transition-colors ${
                  isActive
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                }`}
              >
                <span className="text-sm font-semibold text-white">
                  {ratio} {config.label}
                </span>
                <span className="text-[11px] text-gray-400 mt-1">
                  {config.description}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function AudioTab({
  project,
  onUpdateAudio,
  onUpdateScene,
}: {
  project: ProjectConfig;
  onUpdateAudio: (updates: Partial<AudioConfig>) => void;
  onUpdateScene: (sceneId: string, updates: Partial<SceneDefinition>) => void;
}): React.JSX.Element {
  return (
    <div className="space-y-6">
      {/* Scene Timing */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Scene Timing</h3>
        <div className="space-y-3.5">
          {project.scenes.length === 0 && (
            <p className="text-xs text-gray-500">No scenes added yet.</p>
          )}
          {project.scenes.map((scene) => (
            <div key={scene.id}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-gray-300 font-medium">{scene.name}</label>
                <span className="text-xs text-gray-400 tabular-nums">
                  {(scene.duration / 30).toFixed(1)}s
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={300}
                step={30}
                value={scene.duration}
                onChange={(e) => onUpdateScene(scene.id, { duration: Number(e.target.value) })}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Background Music URL */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Background Music</h3>
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs text-gray-400 font-medium mb-1.5">Music URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={project.audio.backgroundMusicUrl ?? ''}
              onChange={(e) =>
                onUpdateAudio({ backgroundMusicUrl: e.target.value || null })
              }
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Volume */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs text-gray-400 font-medium">Volume</label>
              <span className="text-xs text-gray-400 tabular-nums">
                {Math.round(project.audio.musicVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={project.audio.musicVolume}
              onChange={(e) => onUpdateAudio({ musicVolume: Number(e.target.value) })}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          {/* Fade In Duration */}
          <div>
            <label className="block text-xs text-gray-400 font-medium mb-1.5">
              Fade In Duration (frames)
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={project.audio.fadeInDuration}
              onChange={(e) => onUpdateAudio({ fadeInDuration: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Fade Out Duration */}
          <div>
            <label className="block text-xs text-gray-400 font-medium mb-1.5">
              Fade Out Duration (frames)
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={project.audio.fadeOutDuration}
              onChange={(e) => onUpdateAudio({ fadeOutDuration: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Music Start Offset */}
          <div>
            <label className="block text-xs text-gray-400 font-medium mb-1.5">
              Music Start Offset (seconds)
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={project.audio.musicStartFrom}
              onChange={(e) => onUpdateAudio({ musicStartFrom: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ExportTab({ project }: { project: ProjectConfig }): React.JSX.Element {
  const [quality, setQuality] = useState<QualityPreset>('standard');
  const [renderState, setRenderState] = useState<RenderState>('idle');
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const aspectConfig = ASPECT_RATIOS[project.format.aspectRatio];
  const sceneCount = project.scenes.length;
  const totalDurationFrames = project.scenes.reduce((sum, s) => sum + s.duration, 0);
  const totalDurationSeconds = (totalDurationFrames / 30).toFixed(1);

  const cleanupInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return cleanupInterval;
  }, [cleanupInterval]);

  function handleRender(): void {
    if (renderState === 'rendering') return;
    setRenderState('rendering');
    setProgress(0);

    const start = Date.now();
    const duration = 3000;

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        cleanupInterval();
        setRenderState('complete');
      }
    }, 50);
  }

  return (
    <div className="space-y-6">
      {/* Video Summary */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Video Summary</h3>
        <div className="grid grid-cols-2 gap-2.5">
          <SummaryCard label="Aspect Ratio" value={`${aspectConfig.label} (${aspectConfig.ratio})`} />
          <SummaryCard label="Resolution" value={`${aspectConfig.width} x ${aspectConfig.height}`} />
          <SummaryCard label="Scenes" value={String(sceneCount)} />
          <SummaryCard label="Duration" value={`${totalDurationSeconds}s`} />
        </div>
        <div className="mt-2.5 px-3 py-2 rounded-lg bg-gray-800/60 border border-gray-700/50">
          <span className="text-xs text-gray-400">Format:</span>{' '}
          <span className="text-xs text-white font-medium">MP4 (H.264)</span>
        </div>
      </section>

      {/* Quality Preset */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Quality Preset</h3>
        <div className="grid grid-cols-2 gap-2">
          {QUALITY_PRESETS.map((preset) => {
            const isActive = quality === preset.key;
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => setQuality(preset.key)}
                className={`text-left px-3 py-2.5 rounded-lg border-2 transition-all ${
                  isActive
                    ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/30'
                    : 'border-gray-700 bg-gray-800/60 hover:border-gray-600'
                }`}
              >
                <div className={`text-xs font-semibold ${isActive ? 'text-blue-400' : 'text-white'}`}>
                  {preset.label}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">{preset.description}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Render */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Render</h3>

        {renderState === 'idle' && (
          <button
            type="button"
            onClick={handleRender}
            className="w-full py-3 rounded-lg font-semibold text-white text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 active:from-blue-700 active:to-purple-700 transition-all shadow-lg shadow-blue-500/20"
          >
            Render Video
          </button>
        )}

        {renderState === 'rendering' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-300">Rendering...</span>
              <span className="text-blue-400 font-mono">{progress}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-gray-800 border border-gray-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {renderState === 'complete' && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-green-400 font-medium">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Render complete
            </div>
            <button
              type="button"
              className="w-full py-3 rounded-lg font-semibold text-white text-sm bg-green-600 hover:bg-green-500 active:bg-green-700 transition-all shadow-lg shadow-green-500/20"
            >
              Download
            </button>
          </div>
        )}
      </section>

      {/* Quick Share */}
      <section>
        <h3 className="text-sm font-semibold text-white mb-3">Quick Share</h3>
        <div className="flex gap-2">
          {['Copy Link', 'Share', 'Embed'].map((label) => (
            <div key={label} className="relative group flex-1">
              <button
                type="button"
                disabled
                className="w-full py-2 rounded-lg text-xs font-medium bg-gray-800 border border-gray-700 text-gray-500 opacity-50 cursor-not-allowed"
              >
                {label}
              </button>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded bg-gray-700 text-[10px] text-gray-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                Coming soon
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="px-3 py-2.5 rounded-lg bg-gray-800/60 border border-gray-700/50">
      <div className="text-[10px] text-gray-400">{label}</div>
      <div className="text-xs text-white font-semibold mt-0.5">{value}</div>
    </div>
  );
}

// ── Main Component ──

export default function GlobalSettingsPanel({
  activeTab,
  project,
  onUpdateGlobalStyle,
  onUpdateGlobalColors,
  onUpdateFormat,
  onUpdateAudio,
  onUpdateScene,
  onUpdateTransition,
}: GlobalSettingsPanelProps): React.JSX.Element {
  switch (activeTab) {
    case 'colors':
      return (
        <ColorsTab
          project={project}
          onUpdateGlobalStyle={onUpdateGlobalStyle}
          onUpdateGlobalColors={onUpdateGlobalColors}
          onUpdateTransition={onUpdateTransition}
        />
      );
    case 'format':
      return (
        <FormatTab
          project={project}
          onUpdateFormat={onUpdateFormat}
        />
      );
    case 'audio':
      return (
        <AudioTab
          project={project}
          onUpdateAudio={onUpdateAudio}
          onUpdateScene={onUpdateScene}
        />
      );
    case 'export':
      return <ExportTab project={project} />;
  }
}
