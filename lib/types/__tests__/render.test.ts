import { describe, it, expect } from 'vitest';
import {
  estimateRenderTime,
  formatFileSize,
  formatRenderTime,
  RENDER_QUALITY_CONFIGS,
  DEFAULT_RENDER_OPTIONS,
  RenderOptions,
} from '../render';

describe('render types utilities', () => {
  describe('estimateRenderTime', () => {
    it('should estimate time based on duration and quality', () => {
      const draftTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, quality: 'draft' });
      const standardTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, quality: 'standard' });
      const highTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, quality: 'high' });
      const ultraTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, quality: 'ultra' });

      // Draft should be fastest
      expect(draftTime).toBeLessThan(standardTime);
      expect(standardTime).toBeLessThan(highTime);
      expect(highTime).toBeLessThan(ultraTime);
    });

    it('should adjust time for GIF format', () => {
      const mp4Time = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, format: 'mp4' });
      const gifTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, format: 'gif' });

      expect(gifTime).toBeGreaterThan(mp4Time);
    });

    it('should adjust time for webm format', () => {
      const mp4Time = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, format: 'mp4' });
      const webmTime = estimateRenderTime(300, { ...DEFAULT_RENDER_OPTIONS, format: 'webm' });

      expect(webmTime).toBeGreaterThan(mp4Time);
    });

    it('should return positive time for any duration', () => {
      expect(estimateRenderTime(1, DEFAULT_RENDER_OPTIONS)).toBeGreaterThan(0);
      expect(estimateRenderTime(1000, DEFAULT_RENDER_OPTIONS)).toBeGreaterThan(0);
    });
  });

  describe('formatFileSize', () => {
    it('should format bytes', () => {
      expect(formatFileSize(0)).toBe('0 B');
      expect(formatFileSize(500)).toBe('500 B');
    });

    it('should format kilobytes', () => {
      expect(formatFileSize(1024)).toBe('1 KB');
      expect(formatFileSize(1536)).toBe('1.5 KB');
    });

    it('should format megabytes', () => {
      expect(formatFileSize(1024 * 1024)).toBe('1 MB');
      expect(formatFileSize(5 * 1024 * 1024)).toBe('5 MB');
    });

    it('should format gigabytes', () => {
      expect(formatFileSize(1024 * 1024 * 1024)).toBe('1 GB');
      expect(formatFileSize(2.5 * 1024 * 1024 * 1024)).toBe('2.5 GB');
    });
  });

  describe('formatRenderTime', () => {
    it('should format seconds under a minute', () => {
      expect(formatRenderTime(30)).toBe('30s');
      expect(formatRenderTime(45)).toBe('45s');
    });

    it('should format minutes and seconds', () => {
      expect(formatRenderTime(90)).toBe('1m 30s');
      expect(formatRenderTime(125)).toBe('2m 5s');
    });

    it('should handle exact minutes', () => {
      expect(formatRenderTime(60)).toBe('1m 0s');
      expect(formatRenderTime(120)).toBe('2m 0s');
    });
  });

  describe('RENDER_QUALITY_CONFIGS', () => {
    it('should have all quality levels defined', () => {
      expect(RENDER_QUALITY_CONFIGS.draft).toBeDefined();
      expect(RENDER_QUALITY_CONFIGS.standard).toBeDefined();
      expect(RENDER_QUALITY_CONFIGS.high).toBeDefined();
      expect(RENDER_QUALITY_CONFIGS.ultra).toBeDefined();
    });

    it('should have decreasing CRF for higher quality', () => {
      expect(RENDER_QUALITY_CONFIGS.draft.crf).toBeGreaterThan(RENDER_QUALITY_CONFIGS.standard.crf);
      expect(RENDER_QUALITY_CONFIGS.standard.crf).toBeGreaterThan(RENDER_QUALITY_CONFIGS.high.crf);
      expect(RENDER_QUALITY_CONFIGS.high.crf).toBeGreaterThan(RENDER_QUALITY_CONFIGS.ultra.crf);
    });

    it('should have labels and descriptions', () => {
      Object.values(RENDER_QUALITY_CONFIGS).forEach((config) => {
        expect(config.label).toBeTruthy();
        expect(config.description).toBeTruthy();
      });
    });
  });

  describe('DEFAULT_RENDER_OPTIONS', () => {
    it('should have sensible defaults', () => {
      expect(DEFAULT_RENDER_OPTIONS.format).toBe('mp4');
      expect(DEFAULT_RENDER_OPTIONS.quality).toBe('standard');
      expect(DEFAULT_RENDER_OPTIONS.fps).toBe(30);
      expect(DEFAULT_RENDER_OPTIONS.muted).toBe(false);
    });
  });
});
