'use client';

import React, { useRef } from 'react';
import type { CanvasElement, CanvasConfig, SceneConfig } from '@/lib/types/scenes';

interface CanvasElementEditorProps {
  canvasConfig: CanvasConfig;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

const inputClass =
  'bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full';
const labelClass = 'text-xs font-medium text-gray-400 mb-1 block';
const selectClass =
  'bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full';
const btnClass =
  'text-xs py-2 px-3 rounded-lg transition-colors';

export default function CanvasElementEditor({
  canvasConfig,
  selectedElementId,
  onSelectElement,
  onUpdateConfig,
}: CanvasElementEditorProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const elements = canvasConfig.elements;

  const updateElements = (newElements: CanvasElement[]) => {
    onUpdateConfig({ canvas: { ...canvasConfig, elements: newElements } });
  };

  const updateElement = (id: string, updates: Partial<CanvasElement>) => {
    updateElements(elements.map((el) => (el.id === id ? { ...el, ...updates } : el)));
  };

  const addElement = (el: CanvasElement) => {
    updateElements([...elements, el]);
    onSelectElement(el.id);
  };

  const removeElement = (id: string) => {
    updateElements(elements.filter((el) => el.id !== id));
    if (selectedElementId === id) onSelectElement(null);
  };

  const moveZIndex = (id: string, direction: 'up' | 'down') => {
    const sorted = [...elements].sort((a, b) => a.zIndex - b.zIndex);
    const idx = sorted.findIndex((el) => el.id === id);
    if (idx < 0) return;
    if (direction === 'up' && idx < sorted.length - 1) {
      const thisZ = sorted[idx].zIndex;
      const nextZ = sorted[idx + 1].zIndex;
      updateElements(
        elements.map((el) => {
          if (el.id === sorted[idx].id) return { ...el, zIndex: nextZ };
          if (el.id === sorted[idx + 1].id) return { ...el, zIndex: thisZ };
          return el;
        })
      );
    } else if (direction === 'down' && idx > 0) {
      const thisZ = sorted[idx].zIndex;
      const prevZ = sorted[idx - 1].zIndex;
      updateElements(
        elements.map((el) => {
          if (el.id === sorted[idx].id) return { ...el, zIndex: prevZ };
          if (el.id === sorted[idx - 1].id) return { ...el, zIndex: thisZ };
          return el;
        })
      );
    }
  };

  const createId = () => `el-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const handleAddImage = () => {
    imageInputRef.current?.click();
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      e.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Image must be under 2MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const maxZ = elements.reduce((max, el) => Math.max(max, el.zIndex), 0);
        addElement({
          id: createId(),
          type: 'image',
          x: 25,
          y: 25,
          width: 50,
          height: 50,
          rotation: 0,
          zIndex: maxZ + 1,
          opacity: 1,
          imageSrc: reader.result,
          imageObjectFit: 'cover',
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReplaceImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedElementId) return;
    if (!file.type.startsWith('image/')) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Image must be under 2MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateElement(selectedElementId, { imageSrc: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddText = () => {
    const maxZ = elements.reduce((max, el) => Math.max(max, el.zIndex), 0);
    addElement({
      id: createId(),
      type: 'text',
      x: 25,
      y: 40,
      width: 50,
      height: 20,
      rotation: 0,
      zIndex: maxZ + 1,
      opacity: 1,
      text: 'Your text here',
      fontSize: 32,
      fontWeight: 'bold',
      textColor: '#ffffff',
      textAlign: 'center',
    });
  };

  const selectedElement = selectedElementId
    ? elements.find((el) => el.id === selectedElementId) ?? null
    : null;

  return (
    <div className="space-y-4">
      {/* Hidden file inputs */}
      <input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageFile} className="hidden" />
      <input ref={replaceInputRef} type="file" accept="image/*" onChange={handleReplaceImage} className="hidden" />

      {/* Add Element Buttons */}
      <div>
        <span className={labelClass}>Add Element</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleAddImage}
            className={`${btnClass} flex-1 bg-blue-600 text-white hover:bg-blue-500`}
          >
            + Image
          </button>
          <button
            type="button"
            onClick={handleAddText}
            className={`${btnClass} flex-1 bg-blue-600 text-white hover:bg-blue-500`}
          >
            + Text
          </button>
        </div>
      </div>

      {/* Element List */}
      <div>
        <span className={labelClass}>Elements ({elements.length})</span>
        <div className="space-y-1 max-h-32 overflow-y-auto">
          {elements.length === 0 && (
            <p className="text-xs text-gray-500">No elements yet. Add an image or text above.</p>
          )}
          {[...elements]
            .sort((a, b) => b.zIndex - a.zIndex)
            .map((el) => (
              <button
                key={el.id}
                type="button"
                onClick={() => onSelectElement(el.id)}
                className={`w-full text-left text-xs px-2 py-1.5 rounded flex items-center gap-2 transition-colors ${
                  el.id === selectedElementId
                    ? 'bg-blue-600/20 text-blue-400'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }`}
              >
                <span className="w-4 text-center opacity-50">
                  {el.type === 'image' ? '🖼' : 'T'}
                </span>
                <span className="truncate flex-1">
                  {el.type === 'image' ? 'Image' : el.text?.slice(0, 20) || 'Text'}
                </span>
              </button>
            ))}
        </div>
      </div>

      {/* Selected Element Properties */}
      {selectedElement && (
        <div className="space-y-3 border-t border-gray-800 pt-3">
          <h3 className="text-xs font-semibold text-white">
            {selectedElement.type === 'image' ? 'Image' : 'Text'} Properties
          </h3>

          {/* Position */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>X (%)</label>
              <input
                type="number"
                className={inputClass}
                min={0}
                max={100}
                step={1}
                value={Math.round(selectedElement.x)}
                onChange={(e) =>
                  updateElement(selectedElement.id, { x: Number(e.target.value) })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Y (%)</label>
              <input
                type="number"
                className={inputClass}
                min={0}
                max={100}
                step={1}
                value={Math.round(selectedElement.y)}
                onChange={(e) =>
                  updateElement(selectedElement.id, { y: Number(e.target.value) })
                }
              />
            </div>
          </div>

          {/* Size */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>Width (%)</label>
              <input
                type="number"
                className={inputClass}
                min={5}
                max={100}
                step={1}
                value={Math.round(selectedElement.width)}
                onChange={(e) =>
                  updateElement(selectedElement.id, { width: Number(e.target.value) })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Height (%)</label>
              <input
                type="number"
                className={inputClass}
                min={5}
                max={100}
                step={1}
                value={Math.round(selectedElement.height)}
                onChange={(e) =>
                  updateElement(selectedElement.id, { height: Number(e.target.value) })
                }
              />
            </div>
          </div>

          {/* Rotation + Opacity */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>Rotation ({selectedElement.rotation}°)</label>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={selectedElement.rotation}
                onChange={(e) =>
                  updateElement(selectedElement.id, { rotation: Number(e.target.value) })
                }
                className="w-full accent-blue-500"
              />
            </div>
            <div>
              <label className={labelClass}>Opacity ({Math.round(selectedElement.opacity * 100)}%)</label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={selectedElement.opacity}
                onChange={(e) =>
                  updateElement(selectedElement.id, { opacity: Number(e.target.value) })
                }
                className="w-full accent-blue-500"
              />
            </div>
          </div>

          {/* Type-specific fields */}
          {selectedElement.type === 'image' && (
            <div className="space-y-2">
              <div>
                <label className={labelClass}>Object Fit</label>
                <select
                  className={selectClass}
                  value={selectedElement.imageObjectFit ?? 'cover'}
                  onChange={(e) =>
                    updateElement(selectedElement.id, {
                      imageObjectFit: e.target.value as CanvasElement['imageObjectFit'],
                    })
                  }
                >
                  <option value="cover">Cover</option>
                  <option value="contain">Contain</option>
                  <option value="fill">Fill</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => replaceInputRef.current?.click()}
                className={`${btnClass} w-full bg-gray-700 text-gray-200 hover:bg-gray-600`}
              >
                Replace Image
              </button>
            </div>
          )}

          {selectedElement.type === 'text' && (
            <div className="space-y-2">
              <div>
                <label className={labelClass}>Text</label>
                <textarea
                  className={inputClass}
                  rows={2}
                  value={selectedElement.text ?? ''}
                  onChange={(e) =>
                    updateElement(selectedElement.id, { text: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass}>Font Size (px)</label>
                  <input
                    type="number"
                    className={inputClass}
                    min={8}
                    max={200}
                    value={selectedElement.fontSize ?? 32}
                    onChange={(e) =>
                      updateElement(selectedElement.id, { fontSize: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Weight</label>
                  <select
                    className={selectClass}
                    value={selectedElement.fontWeight ?? 'normal'}
                    onChange={(e) =>
                      updateElement(selectedElement.id, { fontWeight: e.target.value })
                    }
                  >
                    <option value="normal">Normal</option>
                    <option value="bold">Bold</option>
                    <option value="100">Thin</option>
                    <option value="300">Light</option>
                    <option value="600">Semibold</option>
                    <option value="900">Black</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelClass}>Color</label>
                  <input
                    type="color"
                    className="w-full h-9 rounded-lg border border-gray-700 bg-gray-800 cursor-pointer"
                    value={selectedElement.textColor ?? '#ffffff'}
                    onChange={(e) =>
                      updateElement(selectedElement.id, { textColor: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Align</label>
                  <select
                    className={selectClass}
                    value={selectedElement.textAlign ?? 'center'}
                    onChange={(e) =>
                      updateElement(selectedElement.id, {
                        textAlign: e.target.value as CanvasElement['textAlign'],
                      })
                    }
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Background Color</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="color"
                    className="w-9 h-9 rounded-lg border border-gray-700 bg-gray-800 cursor-pointer"
                    value={selectedElement.backgroundColor ?? '#000000'}
                    onChange={(e) =>
                      updateElement(selectedElement.id, { backgroundColor: e.target.value })
                    }
                  />
                  {selectedElement.backgroundColor && (
                    <button
                      type="button"
                      onClick={() => updateElement(selectedElement.id, { backgroundColor: undefined })}
                      className="text-xs text-gray-400 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Border Radius */}
          <div>
            <label className={labelClass}>Border Radius ({selectedElement.borderRadius ?? 0}px)</label>
            <input
              type="range"
              min={0}
              max={50}
              step={1}
              value={selectedElement.borderRadius ?? 0}
              onChange={(e) =>
                updateElement(selectedElement.id, { borderRadius: Number(e.target.value) })
              }
              className="w-full accent-blue-500"
            />
          </div>

          {/* Z-order + Delete */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => moveZIndex(selectedElement.id, 'up')}
              className={`${btnClass} flex-1 bg-gray-700 text-gray-200 hover:bg-gray-600`}
            >
              Bring Forward
            </button>
            <button
              type="button"
              onClick={() => moveZIndex(selectedElement.id, 'down')}
              className={`${btnClass} flex-1 bg-gray-700 text-gray-200 hover:bg-gray-600`}
            >
              Send Back
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeElement(selectedElement.id)}
            className={`${btnClass} w-full text-red-400 bg-red-500/10 hover:bg-red-500/20`}
          >
            Delete Element
          </button>
        </div>
      )}
    </div>
  );
}
