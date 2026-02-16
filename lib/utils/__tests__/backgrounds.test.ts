import { describe, it, expect } from 'vitest';
import { getBackgroundStyles, BackgroundPattern } from '../backgrounds';

describe('backgrounds utilities', () => {
  describe('getBackgroundStyles', () => {
    it('should return solid background for solid pattern', () => {
      const styles = getBackgroundStyles('solid', '#ff0000');
      expect(styles).toEqual({ backgroundColor: '#ff0000' });
    });

    it('should return gradient background for gradient pattern', () => {
      const styles = getBackgroundStyles('gradient', '#3366ff');
      expect(styles.background).toContain('radial-gradient');
      expect(styles.background).toContain('#3366ff');
    });

    it('should return noise pattern with SVG', () => {
      const styles = getBackgroundStyles('noise', '#000000');
      expect(styles.backgroundColor).toBe('#000000');
      expect(styles.backgroundImage).toContain('svg');
      expect(styles.backgroundImage).toContain('feTurbulence');
    });

    it('should return grid pattern with linear gradients', () => {
      const styles = getBackgroundStyles('grid', '#333333');
      expect(styles.backgroundColor).toBe('#333333');
      expect(styles.backgroundImage).toContain('linear-gradient');
      expect(styles.backgroundSize).toBe('50px 50px');
    });

    it('should return stripes pattern with repeating gradient', () => {
      const styles = getBackgroundStyles('stripes', '#0000ff');
      expect(styles.background).toContain('repeating-linear-gradient');
      expect(styles.background).toContain('45deg');
    });

    it('should handle all valid pattern types', () => {
      const patterns: BackgroundPattern[] = ['solid', 'gradient', 'noise', 'grid', 'stripes'];

      patterns.forEach((pattern) => {
        const styles = getBackgroundStyles(pattern, '#ffffff');
        expect(styles).toBeDefined();
        expect(Object.keys(styles).length).toBeGreaterThan(0);
      });
    });

    it('should handle different hex color formats', () => {
      const styles1 = getBackgroundStyles('solid', '#fff');
      const styles2 = getBackgroundStyles('solid', '#ffffff');
      const styles3 = getBackgroundStyles('solid', '#FFFFFF');

      expect(styles1.backgroundColor).toBe('#fff');
      expect(styles2.backgroundColor).toBe('#ffffff');
      expect(styles3.backgroundColor).toBe('#FFFFFF');
    });
  });
});
