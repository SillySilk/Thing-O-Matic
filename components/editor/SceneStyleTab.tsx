'use client';

import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';
import type { BackgroundPattern } from '@/lib/utils/backgrounds';
import { ANIMATION_STYLES } from '@/lib/types/video-config';
import type { AnimationStyle } from '@/lib/types/video-config';

const BACKGROUND_PATTERNS: { value: BackgroundPattern; label: string }[] = [
  { value: 'solid', label: 'Solid' },
  { value: 'gradient', label: 'Gradient' },
  { value: 'noise', label: 'Noise' },
  { value: 'grid', label: 'Grid' },
  { value: 'stripes', label: 'Stripes' },
];

const COLOR_FIELDS: { key: keyof Pick<SceneConfig, 'backgroundColor' | 'primaryColor' | 'accentColor' | 'textColor'>; label: string }[] = [
  { key: 'backgroundColor', label: 'Background' },
  { key: 'primaryColor', label: 'Primary' },
  { key: 'accentColor', label: 'Accent' },
  { key: 'textColor', label: 'Text' },
];

interface SceneStyleTabProps {
  scene: SceneDefinition;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

function SectionHeading({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{children}</h3>;
}

function BackgroundPatternSection({
  activePattern,
  onSelect,
}: {
  activePattern: BackgroundPattern | undefined;
  onSelect: (pattern: BackgroundPattern) => void;
}): React.JSX.Element {
  return (
    <section>
      <SectionHeading>Background Pattern</SectionHeading>
      <div className="grid grid-cols-3 gap-2">
        {BACKGROUND_PATTERNS.map(({ value, label }) => {
          const isActive = activePattern === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => onSelect(value)}
              className={`text-xs py-2 px-3 rounded-md border transition-colors ${
                isActive
                  ? 'border-blue-500 bg-blue-500/20 text-blue-300'
                  : 'border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-500 hover:text-gray-300'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function SceneColorsSection({
  config,
  onUpdateConfig,
}: {
  config: SceneConfig;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}): React.JSX.Element {
  return (
    <section>
      <SectionHeading>Scene Colors</SectionHeading>
      <div className="space-y-2">
        {COLOR_FIELDS.map(({ key, label }) => {
          const currentValue = config[key] as string | undefined;
          const hasValue = currentValue !== undefined;

          return (
            <div key={key} className="flex items-center gap-2">
              <span className="text-xs text-gray-400 w-20 shrink-0">{label}</span>
              <input
                type="color"
                value={currentValue ?? '#000000'}
                onChange={(e) => onUpdateConfig({ [key]: e.target.value })}
                className="w-8 h-8 rounded border border-gray-700 bg-gray-900 cursor-pointer shrink-0"
              />
              {hasValue && (
                <button
                  type="button"
                  onClick={() => onUpdateConfig({ [key]: undefined })}
                  className="text-[10px] text-gray-500 hover:text-red-400 transition-colors ml-auto"
                >
                  Reset
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AnimationFeelSection({
  activeStyle,
  onSelect,
}: {
  activeStyle: AnimationStyle | undefined;
  onSelect: (style: AnimationStyle) => void;
}): React.JSX.Element {
  const styles = Object.values(ANIMATION_STYLES);

  return (
    <section>
      <SectionHeading>Animation Feel</SectionHeading>
      <div className="space-y-1.5">
        {styles.map((style) => {
          const isActive = activeStyle === style.name;
          return (
            <button
              key={style.name}
              type="button"
              onClick={() => onSelect(style.name)}
              className={`w-full text-left rounded-md border px-3 py-2 transition-colors ${
                isActive
                  ? 'border-blue-500 bg-blue-500/20'
                  : 'border-gray-700 bg-gray-900 hover:border-gray-500'
              }`}
            >
              <span className={`block text-xs font-medium ${isActive ? 'text-blue-300' : 'text-gray-300'}`}>
                {style.label}
              </span>
              <span className="block text-[10px] text-gray-500">{style.description}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function SceneStyleTab({
  scene,
  onUpdateConfig,
}: SceneStyleTabProps): React.JSX.Element {
  const cfg = scene.config;

  return (
    <div className="space-y-5">
      <BackgroundPatternSection
        activePattern={cfg.backgroundPattern}
        onSelect={(pattern) => onUpdateConfig({ backgroundPattern: pattern })}
      />

      <SceneColorsSection config={cfg} onUpdateConfig={onUpdateConfig} />

      <AnimationFeelSection
        activeStyle={cfg.entranceAnimation as AnimationStyle | undefined}
        onSelect={(style) => onUpdateConfig({ entranceAnimation: style as SceneConfig['entranceAnimation'] })}
      />
    </div>
  );
}
