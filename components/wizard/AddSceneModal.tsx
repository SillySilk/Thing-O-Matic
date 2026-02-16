'use client';

import React from 'react';
import type { SceneType } from '@/lib/types/scenes';
import { SCENE_LIBRARY } from '@/lib/types/scenes';

interface AddSceneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddScene: (type: SceneType) => void;
}

const categoryOrder = ['text', 'visual', 'data', 'branding', 'transition'] as const;
const categoryLabels: Record<string, string> = { text: 'Text', visual: 'Visual', data: 'Data', branding: 'Branding', transition: 'Transition' };

export default function AddSceneModal({ isOpen, onClose, onAddScene }: AddSceneModalProps) {
  if (!isOpen) return null;

  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    scenes: SCENE_LIBRARY.filter((s) => s.category === cat),
  })).filter((g) => g.scenes.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">Add Scene</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        {grouped.map((group) => (
          <div key={group.category} className="mb-5">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.label}</h3>
            <div className="space-y-2">
              {group.scenes.map((scene) => (
                <button key={scene.type} onClick={() => { onAddScene(scene.type); onClose(); }} className="bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl p-3 w-full text-left transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium text-sm">{scene.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-700 text-gray-400 rounded">{group.label}</span>
                  </div>
                  <p className="text-gray-400 text-xs mt-1">{scene.description}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
