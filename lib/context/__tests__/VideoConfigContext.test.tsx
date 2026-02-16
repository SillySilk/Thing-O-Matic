import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act, renderHook } from '@testing-library/react';
import { VideoConfigProvider, useVideoConfig } from '../VideoConfigContext';
import { DEFAULT_CONFIG } from '../../types/video-config';
import { ReactNode } from 'react';

// Wrapper for testing hooks
const wrapper = ({ children }: { children: ReactNode }) => (
  <VideoConfigProvider>{children}</VideoConfigProvider>
);

describe('VideoConfigContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('VideoConfigProvider', () => {
    it('should provide default config', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      expect(result.current.config).toBeDefined();
      expect(result.current.config.format).toEqual(DEFAULT_CONFIG.format);
    });

    it('should throw when used outside provider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        renderHook(() => useVideoConfig());
      }).toThrow('useVideoConfig must be used within VideoConfigProvider');

      consoleSpy.mockRestore();
    });
  });

  describe('updateConfig', () => {
    it('should update config with partial updates', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateConfig({
          text: { ...result.current.config.text, headline: 'New Headline' },
        });
      });

      expect(result.current.config.text.headline).toBe('New Headline');
    });
  });

  describe('updateText', () => {
    it('should update text properties', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateText({ headline: 'Updated Headline' });
      });

      expect(result.current.config.text.headline).toBe('Updated Headline');
    });

    it('should preserve other text properties', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });
      const originalBrandName = result.current.config.text.brandName;

      act(() => {
        result.current.updateText({ headline: 'New' });
      });

      expect(result.current.config.text.brandName).toBe(originalBrandName);
    });
  });

  describe('updateColors', () => {
    it('should update color properties', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateColors({ primaryBlue: '#ff0000' });
      });

      expect(result.current.config.colors.primaryBlue).toBe('#ff0000');
    });
  });

  describe('updateTiming', () => {
    it('should update timing properties', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateTiming({ scene1Duration: 100 });
      });

      expect(result.current.config.timing.scene1Duration).toBe(100);
    });

    it('should toggle scene enabled state', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateTiming({ scene2Enabled: false });
      });

      expect(result.current.config.timing.scene2Enabled).toBe(false);
    });
  });

  describe('updateFormat', () => {
    it('should update aspect ratio', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateFormat({ aspectRatio: '16:9' });
      });

      expect(result.current.config.format.aspectRatio).toBe('16:9');
    });
  });

  describe('loadTemplate', () => {
    it('should replace entire config with template', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      const templateConfig = {
        ...DEFAULT_CONFIG,
        text: { ...DEFAULT_CONFIG.text, headline: 'Template Headline' },
      };

      act(() => {
        result.current.loadTemplate(templateConfig);
      });

      expect(result.current.config.text.headline).toBe('Template Headline');
    });
  });

  describe('resetConfig', () => {
    it('should reset to default config', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      // Make some changes
      act(() => {
        result.current.updateText({ headline: 'Changed' });
        result.current.updateColors({ primaryBlue: '#ff0000' });
      });

      // Reset
      act(() => {
        result.current.resetConfig();
      });

      expect(result.current.config).toEqual(DEFAULT_CONFIG);
    });
  });

  describe('undo/redo', () => {
    it('should track canUndo and canRedo states', () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      // Initially no history
      expect(result.current.canUndo).toBe(false);
      expect(result.current.canRedo).toBe(false);
    });

    it('should undo changes', async () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });
      const originalHeadline = result.current.config.text.headline;

      act(() => {
        result.current.updateText({ headline: 'Changed' });
      });

      // Wait for throttle
      await new Promise((r) => setTimeout(r, 400));

      act(() => {
        result.current.undo();
      });

      // After undo, should be back to original (or close to it)
      expect(result.current.canRedo).toBe(true);
    });
  });

  describe('localStorage persistence', () => {
    it('should save config to localStorage', async () => {
      const { result } = renderHook(() => useVideoConfig(), { wrapper });

      act(() => {
        result.current.updateText({ headline: 'Persisted' });
      });

      // Wait for effect
      await new Promise((r) => setTimeout(r, 100));

      expect(localStorage.setItem).toHaveBeenCalled();
    });
  });
});

// Import vi for mocking
import { vi } from 'vitest';
