'use client';

import { VideoConfig } from './types/video-config';

const STORAGE_KEYS = {
  CURRENT_CONFIG: 'remotion-video-current-config',
  SAVED_CONFIGS: 'remotion-video-saved-configs',
  LAST_TEMPLATE: 'remotion-video-last-template',
} as const;

export interface SavedConfig {
  id: string;
  name: string;
  config: VideoConfig;
  createdAt: string;
  updatedAt: string;
  templateId?: string;
}

// Save current working config
export function saveCurrentConfig(config: VideoConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_CONFIG, JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save config:', error);
  }
}

// Load current working config
export function loadCurrentConfig(): VideoConfig | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_CONFIG);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load config:', error);
    return null;
  }
}

// Save named configuration
export function saveNamedConfig(
  name: string,
  config: VideoConfig,
  templateId?: string
): SavedConfig {
  const savedConfigs = loadSavedConfigs();

  const newConfig: SavedConfig = {
    id: crypto.randomUUID(),
    name,
    config,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    templateId,
  };

  savedConfigs.push(newConfig);

  try {
    localStorage.setItem(
      STORAGE_KEYS.SAVED_CONFIGS,
      JSON.stringify(savedConfigs)
    );
    return newConfig;
  } catch (error) {
    console.error('Failed to save named config:', error);
    throw error;
  }
}

// Load all saved configurations
export function loadSavedConfigs(): SavedConfig[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SAVED_CONFIGS);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load saved configs:', error);
    return [];
  }
}

// Delete saved configuration
export function deleteSavedConfig(id: string): void {
  const savedConfigs = loadSavedConfigs();
  const filtered = savedConfigs.filter((c) => c.id !== id);

  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_CONFIGS, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete config:', error);
    throw error;
  }
}

// Update existing saved configuration
export function updateSavedConfig(id: string, config: VideoConfig): void {
  const savedConfigs = loadSavedConfigs();
  const index = savedConfigs.findIndex((c) => c.id === id);

  if (index !== -1) {
    savedConfigs[index].config = config;
    savedConfigs[index].updatedAt = new Date().toISOString();

    try {
      localStorage.setItem(
        STORAGE_KEYS.SAVED_CONFIGS,
        JSON.stringify(savedConfigs)
      );
    } catch (error) {
      console.error('Failed to update config:', error);
      throw error;
    }
  }
}

// Remember last used template
export function saveLastTemplate(templateId: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_TEMPLATE, templateId);
  } catch (error) {
    console.error('Failed to save last template:', error);
  }
}

export function loadLastTemplate(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.LAST_TEMPLATE);
  } catch (error) {
    console.error('Failed to load last template:', error);
    return null;
  }
}

// Download config as JSON file
export function downloadConfig(config: VideoConfig, filename: string): void {
  const blob = new Blob([JSON.stringify(config, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
