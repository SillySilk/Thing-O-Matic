// Brand Kit Storage Utilities
// Manages saving and loading brand kits from localStorage

import {
  BrandKit,
  createDefaultBrandKit,
  BRAND_KITS_STORAGE_KEY,
  ACTIVE_BRAND_KIT_KEY,
} from "../types/brandKit";

/**
 * Save all brand kits to localStorage
 */
export function saveBrandKits(brandKits: BrandKit[]): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(BRAND_KITS_STORAGE_KEY, JSON.stringify(brandKits));
  } catch (error) {
    console.error("Failed to save brand kits:", error);
  }
}

/**
 * Load all brand kits from localStorage
 */
export function loadBrandKits(): BrandKit[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(BRAND_KITS_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error("Failed to load brand kits:", error);
    return [];
  }
}

/**
 * Save a single brand kit (creates or updates)
 */
export function saveBrandKit(brandKit: BrandKit): void {
  const kits = loadBrandKits();
  const existingIndex = kits.findIndex((k) => k.id === brandKit.id);

  const updatedKit = {
    ...brandKit,
    updatedAt: new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    kits[existingIndex] = updatedKit;
  } else {
    kits.push(updatedKit);
  }

  saveBrandKits(kits);
}

/**
 * Delete a brand kit by ID
 */
export function deleteBrandKit(brandKitId: string): void {
  const kits = loadBrandKits();
  const filtered = kits.filter((k) => k.id !== brandKitId);
  saveBrandKits(filtered);

  // Clear active kit if it was deleted
  const activeId = getActiveBrandKitId();
  if (activeId === brandKitId) {
    clearActiveBrandKit();
  }
}

/**
 * Get a brand kit by ID
 */
export function getBrandKit(brandKitId: string): BrandKit | null {
  const kits = loadBrandKits();
  return kits.find((k) => k.id === brandKitId) || null;
}

/**
 * Set the active brand kit
 */
export function setActiveBrandKit(brandKitId: string): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(ACTIVE_BRAND_KIT_KEY, brandKitId);
  } catch (error) {
    console.error("Failed to set active brand kit:", error);
  }
}

/**
 * Get the active brand kit ID
 */
export function getActiveBrandKitId(): string | null {
  if (typeof window === "undefined") return null;

  try {
    return localStorage.getItem(ACTIVE_BRAND_KIT_KEY);
  } catch (error) {
    console.error("Failed to get active brand kit:", error);
    return null;
  }
}

/**
 * Get the active brand kit object
 */
export function getActiveBrandKit(): BrandKit | null {
  const activeId = getActiveBrandKitId();
  if (!activeId) return null;
  return getBrandKit(activeId);
}

/**
 * Clear the active brand kit
 */
export function clearActiveBrandKit(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(ACTIVE_BRAND_KIT_KEY);
  } catch (error) {
    console.error("Failed to clear active brand kit:", error);
  }
}

/**
 * Duplicate a brand kit
 */
export function duplicateBrandKit(brandKitId: string): BrandKit | null {
  const original = getBrandKit(brandKitId);
  if (!original) return null;

  const now = new Date().toISOString();
  const duplicate: BrandKit = {
    ...original,
    id: `brand-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: `${original.name} (Copy)`,
    createdAt: now,
    updatedAt: now,
  };

  saveBrandKit(duplicate);
  return duplicate;
}

/**
 * Export a brand kit as JSON
 */
export function exportBrandKit(brandKitId: string): string | null {
  const kit = getBrandKit(brandKitId);
  if (!kit) return null;
  return JSON.stringify(kit, null, 2);
}

/**
 * Import a brand kit from JSON
 */
export function importBrandKit(jsonString: string): BrandKit | null {
  try {
    const imported = JSON.parse(jsonString) as BrandKit;

    // Generate new ID to avoid conflicts
    const now = new Date().toISOString();
    const newKit: BrandKit = {
      ...imported,
      id: `brand-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now,
    };

    saveBrandKit(newKit);
    return newKit;
  } catch (error) {
    console.error("Failed to import brand kit:", error);
    return null;
  }
}

/**
 * Create and save a default brand kit
 */
export function createAndSaveBrandKit(name: string): BrandKit {
  const kit = createDefaultBrandKit(name);
  saveBrandKit(kit);
  return kit;
}
