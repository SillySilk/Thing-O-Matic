'use client';

import React from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";

export const UndoRedoControls: React.FC = () => {
  const { undo, redo, canUndo, canRedo, historyLength } = useVideoConfig();

  return (
    <div className="flex items-center gap-2">
      {/* Undo Button */}
      <button
        onClick={undo}
        disabled={!canUndo}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
          canUndo
            ? "bg-gray-100 hover:bg-gray-200 text-gray-700"
            : "bg-gray-50 text-gray-300 cursor-not-allowed"
        }`}
        title="Undo (Ctrl+Z)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7v6h6" />
          <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
        </svg>
        <span className="hidden sm:inline">Undo</span>
      </button>

      {/* Redo Button */}
      <button
        onClick={redo}
        disabled={!canRedo}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
          canRedo
            ? "bg-gray-100 hover:bg-gray-200 text-gray-700"
            : "bg-gray-50 text-gray-300 cursor-not-allowed"
        }`}
        title="Redo (Ctrl+Y or Ctrl+Shift+Z)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 7v6h-6" />
          <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
        </svg>
        <span className="hidden sm:inline">Redo</span>
      </button>

      {/* History indicator */}
      {historyLength > 0 && (
        <span className="text-xs text-gray-400 ml-1">
          {historyLength} change{historyLength !== 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
};
