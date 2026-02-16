'use client';

import React, { useState } from "react";
import { Card } from "../ui/Card";
import { PromptTab } from "./tabs/PromptTab";
import { FormatTab } from "./tabs/FormatTab";
import { AnimationTab } from "./tabs/AnimationTab";
import { TextAnimationsTab } from "./tabs/TextAnimationsTab";
import { TypographyTab } from "./tabs/TypographyTab";
import { TextEffectsTab } from "./tabs/TextEffectsTab";
import { TextTab } from "./tabs/TextTab";
import { ColorsTab } from "./tabs/ColorsTab";
import { TimingTab } from "./tabs/TimingTab";
import { VisualTab } from "./tabs/VisualTab";
import { AssetsTab } from "./tabs/AssetsTab";
import { AudioTab } from "./tabs/AudioTab";
import { ScenesTab } from "./tabs/ScenesTab";
import { AIBackgroundTab } from "./tabs/AIBackgroundTab";
import { BrandKitTab } from "./tabs/BrandKitTab";
import { StockMediaTab } from "./tabs/StockMediaTab";
import { ExportTab } from "./tabs/ExportTab";
import { CollaborationPanel } from "./CollaborationPanel";

type TabId = "prompt" | "scenes" | "format" | "animation" | "textAnim" | "typography" | "effects" | "text" | "colors" | "timing" | "visual" | "assets" | "stock" | "aiBg" | "brand" | "audio" | "export" | "cloud";

const tabs: { id: TabId; label: string }[] = [
  { id: "prompt", label: "Generate" },
  { id: "scenes", label: "Scenes" },
  { id: "format", label: "Format" },
  { id: "animation", label: "Motion" },
  { id: "textAnim", label: "Text Anim" },
  { id: "typography", label: "Fonts" },
  { id: "effects", label: "Effects" },
  { id: "text", label: "Text" },
  { id: "colors", label: "Colors" },
  { id: "timing", label: "Timing" },
  { id: "visual", label: "Visual" },
  { id: "assets", label: "Assets" },
  { id: "stock", label: "Stock" },
  { id: "aiBg", label: "AI Bg" },
  { id: "brand", label: "Brand" },
  { id: "audio", label: "Audio" },
  { id: "cloud", label: "Cloud" },
  { id: "export", label: "Export" },
];

// Tab groups for better organization
const tabGroups: { name: string; tabs: TabId[] }[] = [
  { name: "Create", tabs: ["prompt", "scenes"] },
  { name: "Content", tabs: ["text", "colors", "typography"] },
  { name: "Animation", tabs: ["animation", "textAnim", "effects"] },
  { name: "Media", tabs: ["assets", "stock", "aiBg", "audio"] },
  { name: "Settings", tabs: ["format", "timing", "visual", "brand", "cloud", "export"] },
];

export const CustomizationPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>("prompt");
  const [showTabDropdown, setShowTabDropdown] = useState(false);

  const activeTabLabel = tabs.find((t) => t.id === activeTab)?.label || "Select";

  return (
    <Card className="h-full flex flex-col">
      {/* Mobile: Dropdown Tab Selector */}
      <div className="sm:hidden border-b border-gray-200 mb-4 pb-4">
        <div className="relative">
          <button
            onClick={() => setShowTabDropdown(!showTabDropdown)}
            className="w-full flex items-center justify-between px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-900"
          >
            <span>{activeTabLabel}</span>
            <svg
              className={`w-4 h-4 transition-transform ${showTabDropdown ? "rotate-180" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {showTabDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-[60vh] overflow-y-auto">
              {tabGroups.map((group) => (
                <div key={group.name}>
                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase bg-gray-50">
                    {group.name}
                  </div>
                  {group.tabs.map((tabId) => {
                    const tab = tabs.find((t) => t.id === tabId);
                    if (!tab) return null;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setShowTabDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm ${
                          activeTab === tab.id
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Desktop: Scrollable Tab Bar */}
      <div className="hidden sm:block border-b border-gray-200 mb-4 lg:mb-6">
        <nav className="flex gap-1 overflow-x-auto pb-px scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "prompt" && <PromptTab />}
        {activeTab === "scenes" && <ScenesTab />}
        {activeTab === "format" && <FormatTab />}
        {activeTab === "animation" && <AnimationTab />}
        {activeTab === "textAnim" && <TextAnimationsTab />}
        {activeTab === "typography" && <TypographyTab />}
        {activeTab === "effects" && <TextEffectsTab />}
        {activeTab === "text" && <TextTab />}
        {activeTab === "colors" && <ColorsTab />}
        {activeTab === "timing" && <TimingTab />}
        {activeTab === "visual" && <VisualTab />}
        {activeTab === "assets" && <AssetsTab />}
        {activeTab === "stock" && <StockMediaTab />}
        {activeTab === "aiBg" && <AIBackgroundTab />}
        {activeTab === "brand" && <BrandKitTab />}
        {activeTab === "audio" && <AudioTab />}
        {activeTab === "cloud" && <CollaborationPanel />}
        {activeTab === "export" && <ExportTab />}
      </div>
    </Card>
  );
};

// Add scrollbar-hide utility class
const style = typeof document !== "undefined" ? document.createElement("style") : null;
if (style) {
  style.textContent = `
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `;
  document.head.appendChild(style);
}
