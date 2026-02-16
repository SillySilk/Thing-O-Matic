'use client';

import React, { useState, useEffect } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import {
  BrandKit,
  BrandTone,
  createDefaultBrandKit,
  brandKitToVideoConfig,
} from "@/lib/types/brandKit";
import {
  loadBrandKits,
  saveBrandKit,
  deleteBrandKit,
  getActiveBrandKit,
  setActiveBrandKit,
  clearActiveBrandKit,
  duplicateBrandKit,
  exportBrandKit,
  importBrandKit,
} from "@/lib/storage/brandKitStorage";

type ViewMode = "list" | "edit" | "create";

export const BrandKitTab: React.FC = () => {
  const { updateColors, updateText, updateTypography, updateAssets } = useVideoConfig();
  const [brandKits, setBrandKits] = useState<BrandKit[]>([]);
  const [activeBrandKit, setActiveBrandKitState] = useState<BrandKit | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [editingKit, setEditingKit] = useState<BrandKit | null>(null);
  const [newBrandName, setNewBrandName] = useState("");

  // Load brand kits on mount
  useEffect(() => {
    setBrandKits(loadBrandKits());
    setActiveBrandKitState(getActiveBrandKit());
  }, []);

  const handleCreateBrandKit = () => {
    if (!newBrandName.trim()) return;

    const newKit = createDefaultBrandKit(newBrandName);
    saveBrandKit(newKit);
    setBrandKits([...brandKits, newKit]);
    setNewBrandName("");
    setEditingKit(newKit);
    setViewMode("edit");
  };

  const handleSaveBrandKit = (kit: BrandKit) => {
    saveBrandKit(kit);
    setBrandKits(brandKits.map((k) => (k.id === kit.id ? kit : k)));
    if (activeBrandKit?.id === kit.id) {
      setActiveBrandKitState(kit);
    }
    setViewMode("list");
    setEditingKit(null);
  };

  const handleDeleteBrandKit = (kitId: string) => {
    if (!confirm("Are you sure you want to delete this brand kit?")) return;
    deleteBrandKit(kitId);
    setBrandKits(brandKits.filter((k) => k.id !== kitId));
    if (activeBrandKit?.id === kitId) {
      setActiveBrandKitState(null);
    }
  };

  const handleApplyBrandKit = (kit: BrandKit) => {
    setActiveBrandKit(kit.id);
    setActiveBrandKitState(kit);

    // Apply brand kit to video config
    const configUpdates = brandKitToVideoConfig(kit);
    updateColors({
      primaryBlue: configUpdates.colors.primaryBlue,
      accentGold: configUpdates.colors.accentGold,
      backgroundDark: configUpdates.colors.backgroundDark,
      backgroundLight: configUpdates.colors.backgroundLight,
      textColor: configUpdates.colors.textColor,
    });
    updateText({
      brandName: configUpdates.text.brandName,
      tagline: configUpdates.text.tagline,
    });
    updateTypography({
      headlineFont: configUpdates.typography.headlineFont as any,
      headlineFontWeight: configUpdates.typography.headlineFontWeight as any,
      bodyFont: configUpdates.typography.bodyFont as any,
      bodyFontWeight: configUpdates.typography.bodyFontWeight as any,
      brandFont: configUpdates.typography.brandFont as any,
      brandFontWeight: configUpdates.typography.brandFontWeight as any,
    });
    if (configUpdates.assets.logoUrl) {
      updateAssets({ logoUrl: configUpdates.assets.logoUrl });
    }
  };

  const handleDuplicateBrandKit = (kitId: string) => {
    const duplicated = duplicateBrandKit(kitId);
    if (duplicated) {
      setBrandKits([...brandKits, duplicated]);
    }
  };

  const handleExportBrandKit = (kitId: string) => {
    const json = exportBrandKit(kitId);
    if (!json) return;

    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const kit = brandKits.find((k) => k.id === kitId);
    a.download = `brand-kit-${kit?.name.toLowerCase().replace(/\s+/g, "-") || "export"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBrandKit = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const json = event.target?.result as string;
      const imported = importBrandKit(json);
      if (imported) {
        setBrandKits([...brandKits, imported]);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleClearActiveBrandKit = () => {
    clearActiveBrandKit();
    setActiveBrandKitState(null);
  };

  // List View
  if (viewMode === "list") {
    return (
      <div className="space-y-6">
        {/* Active Brand Kit */}
        {activeBrandKit && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-blue-600 uppercase">Active Brand</span>
              <button
                onClick={handleClearActiveBrandKit}
                className="text-xs text-blue-500 hover:text-blue-700"
              >
                Clear
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: activeBrandKit.colors.primary }} />
                <div className="w-6 h-6 rounded" style={{ backgroundColor: activeBrandKit.colors.accent }} />
              </div>
              <div>
                <div className="font-medium text-gray-900">{activeBrandKit.name}</div>
                <div className="text-xs text-gray-500">{activeBrandKit.identity.tagline}</div>
              </div>
            </div>
          </div>
        )}

        {/* Create New */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Create Brand Kit</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newBrandName}
              onChange={(e) => setNewBrandName(e.target.value)}
              placeholder="Brand name"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              onClick={handleCreateBrandKit}
              disabled={!newBrandName.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create
            </button>
          </div>
        </div>

        {/* Brand Kit List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-900">Your Brand Kits</h3>
            <label className="text-xs text-blue-600 hover:text-blue-700 cursor-pointer">
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleImportBrandKit}
                className="hidden"
              />
            </label>
          </div>

          {brandKits.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <svg className="w-12 h-12 mx-auto mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <p className="text-sm">No brand kits yet</p>
              <p className="text-xs mt-1">Create your first brand kit above</p>
            </div>
          ) : (
            <div className="space-y-2">
              {brandKits.map((kit) => (
                <div
                  key={kit.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    activeBrandKit?.id === kit.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Color Preview */}
                    <div className="flex-shrink-0 flex gap-1">
                      <div className="w-8 h-8 rounded" style={{ backgroundColor: kit.colors.primary }} />
                      <div className="w-8 h-8 rounded" style={{ backgroundColor: kit.colors.accent }} />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900">{kit.name}</div>
                      <div className="text-sm text-gray-500">{kit.identity.tagline}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        Updated {new Date(kit.updatedAt).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleApplyBrandKit(kit)}
                        className={`px-3 py-1 text-xs rounded-full ${
                          activeBrandKit?.id === kit.id
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {activeBrandKit?.id === kit.id ? "Active" : "Apply"}
                      </button>
                      <button
                        onClick={() => {
                          setEditingKit(kit);
                          setViewMode("edit");
                        }}
                        className="p-1.5 text-gray-400 hover:text-gray-600"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDuplicateBrandKit(kit.id)}
                        className="p-1.5 text-gray-400 hover:text-gray-600"
                        title="Duplicate"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2" />
                          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleExportBrandKit(kit.id)}
                        className="p-1.5 text-gray-400 hover:text-gray-600"
                        title="Export"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteBrandKit(kit.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-1">Brand Kits</h4>
          <p className="text-xs text-gray-600">
            Save your brand colors, fonts, and assets for consistent video creation.
            Apply a brand kit to quickly set up your video's styling.
          </p>
        </div>
      </div>
    );
  }

  // Edit View
  if (viewMode === "edit" && editingKit) {
    return (
      <BrandKitEditor
        brandKit={editingKit}
        onSave={handleSaveBrandKit}
        onCancel={() => {
          setViewMode("list");
          setEditingKit(null);
        }}
      />
    );
  }

  return null;
};

// Brand Kit Editor Component
interface BrandKitEditorProps {
  brandKit: BrandKit;
  onSave: (kit: BrandKit) => void;
  onCancel: () => void;
}

const BrandKitEditor: React.FC<BrandKitEditorProps> = ({ brandKit, onSave, onCancel }) => {
  const [kit, setKit] = useState<BrandKit>(brandKit);
  const [activeSection, setActiveSection] = useState<"identity" | "colors" | "typography" | "voice">("identity");

  const tones: { id: BrandTone; name: string }[] = [
    { id: "professional", name: "Professional" },
    { id: "casual", name: "Casual" },
    { id: "luxurious", name: "Luxurious" },
    { id: "playful", name: "Playful" },
    { id: "bold", name: "Bold" },
    { id: "minimal", name: "Minimal" },
    { id: "tech", name: "Tech" },
    { id: "modern", name: "Modern" },
  ];

  const updateIdentity = (updates: Partial<typeof kit.identity>) => {
    setKit({ ...kit, identity: { ...kit.identity, ...updates } });
  };

  const updateColors = (updates: Partial<typeof kit.colors>) => {
    setKit({ ...kit, colors: { ...kit.colors, ...updates } });
  };

  const updateTypography = (updates: Partial<typeof kit.typography>) => {
    setKit({ ...kit, typography: { ...kit.typography, ...updates } });
  };

  const updateVoice = (updates: Partial<typeof kit.voice>) => {
    setKit({ ...kit, voice: { ...kit.voice, ...updates } });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Edit Brand Kit</h3>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Name */}
      <input
        type="text"
        value={kit.name}
        onChange={(e) => setKit({ ...kit, name: e.target.value })}
        className="w-full px-4 py-2 text-lg font-medium border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
      />

      {/* Section Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[
          { id: "identity", label: "Identity" },
          { id: "colors", label: "Colors" },
          { id: "typography", label: "Typography" },
          { id: "voice", label: "Voice" },
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id as any)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeSection === section.id
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Section Content */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto">
        {activeSection === "identity" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input
                type="text"
                value={kit.identity.companyName}
                onChange={(e) => updateIdentity({ companyName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input
                type="text"
                value={kit.identity.tagline}
                onChange={(e) => updateIdentity({ tagline: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
              <input
                type="text"
                value={kit.identity.industry}
                onChange={(e) => updateIdentity({ industry: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={kit.identity.description || ""}
                onChange={(e) => updateIdentity({ description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg resize-none"
                rows={3}
              />
            </div>
          </>
        )}

        {activeSection === "colors" && (
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(kit.colors).map(([key, value]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={value}
                    onChange={(e) => updateColors({ [key]: e.target.value })}
                    className="w-10 h-10 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => updateColors({ [key]: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === "typography" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Headline Font</label>
              <input
                type="text"
                value={kit.typography.headlineFont}
                onChange={(e) => updateTypography({ headlineFont: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Headline Weight</label>
              <input
                type="number"
                value={kit.typography.headlineFontWeight}
                onChange={(e) => updateTypography({ headlineFontWeight: parseInt(e.target.value) })}
                min="100"
                max="900"
                step="100"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Body Font</label>
              <input
                type="text"
                value={kit.typography.bodyFont}
                onChange={(e) => updateTypography({ bodyFont: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Body Weight</label>
              <input
                type="number"
                value={kit.typography.bodyFontWeight}
                onChange={(e) => updateTypography({ bodyFontWeight: parseInt(e.target.value) })}
                min="100"
                max="900"
                step="100"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
          </>
        )}

        {activeSection === "voice" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand Tone</label>
              <div className="grid grid-cols-4 gap-2">
                {tones.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => updateVoice({ tone: tone.id })}
                    className={`px-3 py-2 text-xs rounded-lg border-2 transition-all ${
                      kit.voice.tone === tone.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {tone.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Adjectives (comma-separated)
              </label>
              <input
                type="text"
                value={kit.voice.adjectives.join(", ")}
                onChange={(e) => updateVoice({ adjectives: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                placeholder="professional, innovative, friendly"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={kit.voice.keywords.join(", ")}
                onChange={(e) => updateVoice({ keywords: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                placeholder="innovation, quality, trust"
              />
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          onClick={() => onSave(kit)}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Save Brand Kit
        </button>
      </div>
    </div>
  );
};
