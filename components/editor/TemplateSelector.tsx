'use client';

import React, { useState, useMemo } from "react";
import { templates } from "@/lib/templates";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Card } from "../ui/Card";

type Category = "all" | "Style" | "Entertainment";

export const TemplateSelector: React.FC = () => {
  const { loadTemplate } = useVideoConfig();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory = activeCategory === "all" || template.industry === activeCategory;
      const matchesSearch = searchQuery === "" ||
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const categories: { id: Category; label: string; count: number }[] = [
    { id: "all", label: "All", count: templates.length },
    { id: "Style", label: "Style", count: templates.filter(t => t.industry === "Style").length },
    { id: "Entertainment", label: "Entertainment", count: templates.filter(t => t.industry === "Entertainment").length },
  ];

  return (
    <Card title="Templates" className="h-full flex flex-col">
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Search */}
        <div className="mb-3">
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-1 mb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Template List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredTemplates.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No templates found</p>
          ) : (
            filteredTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => loadTemplate(template.config)}
                className="w-full text-left p-3 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-2 mb-1">
                  {/* Color preview */}
                  <div className="flex gap-0.5">
                    <div
                      className="w-4 h-4 rounded-l"
                      style={{ backgroundColor: template.config.colors.primaryBlue }}
                    />
                    <div
                      className="w-4 h-4"
                      style={{ backgroundColor: template.config.colors.accentGold }}
                    />
                    <div
                      className="w-4 h-4 rounded-r"
                      style={{ backgroundColor: template.config.colors.backgroundDark }}
                    />
                  </div>
                  <h3 className="font-semibold text-sm text-gray-900 group-hover:text-blue-700">
                    {template.name}
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded">
                    {template.industry}
                  </span>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{template.description}</p>
              </button>
            ))
          )}
        </div>

        {/* Template count */}
        <div className="pt-2 mt-2 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">
            {filteredTemplates.length} of {templates.length} templates
          </p>
        </div>
      </div>
    </Card>
  );
};
