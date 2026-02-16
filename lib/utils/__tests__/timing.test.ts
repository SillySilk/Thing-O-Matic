import { describe, it, expect } from 'vitest';
import { calculateTotalDuration } from '../timing';
import { DEFAULT_CONFIG, VideoConfig } from '../../types/video-config';

describe('timing utilities', () => {
  describe('calculateTotalDuration', () => {
    it('should calculate total duration with all scenes enabled', () => {
      const config: VideoConfig = {
        ...DEFAULT_CONFIG,
        timing: {
          ...DEFAULT_CONFIG.timing,
          scene1Enabled: true,
          scene1Duration: 60,
          scene2Enabled: true,
          scene2Duration: 120,
          scene3Enabled: true,
          scene3Duration: 90,
        },
      };

      expect(calculateTotalDuration(config)).toBe(270);
    });

    it('should exclude disabled scenes from duration', () => {
      const config: VideoConfig = {
        ...DEFAULT_CONFIG,
        timing: {
          ...DEFAULT_CONFIG.timing,
          scene1Enabled: true,
          scene1Duration: 60,
          scene2Enabled: false,
          scene2Duration: 120,
          scene3Enabled: true,
          scene3Duration: 90,
        },
      };

      expect(calculateTotalDuration(config)).toBe(150);
    });

    it('should return at least 1 frame when all scenes disabled', () => {
      const config: VideoConfig = {
        ...DEFAULT_CONFIG,
        timing: {
          ...DEFAULT_CONFIG.timing,
          scene1Enabled: false,
          scene2Enabled: false,
          scene3Enabled: false,
        },
      };

      expect(calculateTotalDuration(config)).toBe(1);
    });

    it('should handle single scene enabled', () => {
      const config: VideoConfig = {
        ...DEFAULT_CONFIG,
        timing: {
          ...DEFAULT_CONFIG.timing,
          scene1Enabled: false,
          scene2Enabled: true,
          scene2Duration: 150,
          scene3Enabled: false,
        },
      };

      expect(calculateTotalDuration(config)).toBe(150);
    });
  });
});
