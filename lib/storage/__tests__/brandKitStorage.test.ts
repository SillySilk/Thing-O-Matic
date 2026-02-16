import { describe, it, expect, beforeEach } from 'vitest';
import {
  saveBrandKit,
  loadBrandKits,
  deleteBrandKit,
  getActiveBrandKit,
  setActiveBrandKit,
  clearActiveBrandKit,
  exportBrandKit,
  importBrandKit,
} from '../brandKitStorage';
import { BrandKit } from '../../types/brandKit';

describe('brandKitStorage', () => {
  const createTestBrandKit = (name: string = 'Test Brand'): BrandKit => ({
    id: `brand_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    identity: {
      companyName: name,
      tagline: 'Test Tagline',
      industry: 'Technology',
    },
    logos: {
      primary: null,
      secondary: null,
      icon: null,
    },
    colors: {
      primary: '#3366ff',
      secondary: '#6699ff',
      accent: '#ff9900',
      background: '#ffffff',
      text: '#333333',
    },
    typography: {
      headlineFont: 'Inter',
      bodyFont: 'Roboto',
      headlineWeight: 'bold',
      bodyWeight: 'normal',
    },
    voice: {
      tone: 'professional',
      keywords: ['innovative', 'reliable'],
    },
  });

  beforeEach(() => {
    localStorage.clear();
  });

  describe('saveBrandKit', () => {
    it('should save a new brand kit', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);

      const loaded = loadBrandKits();
      expect(loaded.some((b) => b.id === brandKit.id)).toBe(true);
    });

    it('should update existing brand kit', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);

      const updated = { ...brandKit, name: 'Updated Name' };
      saveBrandKit(updated);

      const loaded = loadBrandKits();
      const found = loaded.find((b) => b.id === brandKit.id);
      expect(found?.name).toBe('Updated Name');
    });
  });

  describe('loadBrandKits', () => {
    it('should return empty array when no kits saved', () => {
      const kits = loadBrandKits();
      expect(kits).toEqual([]);
    });

    it('should return all saved brand kits', () => {
      saveBrandKit(createTestBrandKit('Brand 1'));
      saveBrandKit(createTestBrandKit('Brand 2'));

      const kits = loadBrandKits();
      expect(kits.length).toBe(2);
    });
  });

  describe('deleteBrandKit', () => {
    it('should delete a brand kit by id', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);

      deleteBrandKit(brandKit.id);

      const loaded = loadBrandKits();
      expect(loaded.some((b) => b.id === brandKit.id)).toBe(false);
    });

    it('should handle deleting non-existent kit', () => {
      expect(() => deleteBrandKit('non-existent')).not.toThrow();
    });
  });

  describe('getActiveBrandKit / setActiveBrandKit', () => {
    it('should return null when no active kit', () => {
      expect(getActiveBrandKit()).toBeNull();
    });

    it('should set and get active brand kit', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);
      setActiveBrandKit(brandKit.id);

      const active = getActiveBrandKit();
      expect(active?.id).toBe(brandKit.id);
    });

    it('should clear active kit', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);
      setActiveBrandKit(brandKit.id);
      clearActiveBrandKit();

      expect(getActiveBrandKit()).toBeNull();
    });
  });

  describe('exportBrandKit / importBrandKit', () => {
    it('should export brand kit as JSON string', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);

      const exported = exportBrandKit(brandKit.id);

      expect(typeof exported).toBe('string');
      expect(exported).not.toBeNull();
      const parsed = JSON.parse(exported!);
      expect(parsed.name).toBe(brandKit.name);
    });

    it('should return null when exporting non-existent kit', () => {
      const exported = exportBrandKit('non-existent-id');
      expect(exported).toBeNull();
    });

    it('should import valid JSON brand kit', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);
      const exported = exportBrandKit(brandKit.id);

      // Clear and import
      localStorage.clear();
      const imported = importBrandKit(exported!);

      expect(imported).not.toBeNull();
      expect(imported?.name).toBe(brandKit.name);
    });

    it('should return null for invalid JSON', () => {
      const result = importBrandKit('invalid json');
      expect(result).toBeNull();
    });

    it('should generate new ID on import', () => {
      const brandKit = createTestBrandKit();
      saveBrandKit(brandKit);
      const exported = exportBrandKit(brandKit.id);

      // Clear and import
      localStorage.clear();
      const imported = importBrandKit(exported!);

      expect(imported?.id).not.toBe(brandKit.id);
    });
  });
});
