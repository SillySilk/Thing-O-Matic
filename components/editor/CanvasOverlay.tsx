'use client';

import React, { useRef, useCallback, useEffect, useState } from 'react';
import type { CanvasElement, SceneConfig, CanvasConfig } from '@/lib/types/scenes';

interface CanvasOverlayProps {
  canvasConfig: CanvasConfig;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

type DragMode = 'move' | 'resize-nw' | 'resize-ne' | 'resize-sw' | 'resize-se';

interface DragState {
  mode: DragMode;
  elementId: string;
  startMouseX: number;
  startMouseY: number;
  startElX: number;
  startElY: number;
  startElW: number;
  startElH: number;
}

const HANDLE_SIZE = 10;

export default function CanvasOverlay({
  canvasConfig,
  selectedElementId,
  onSelectElement,
  onUpdateConfig,
}: CanvasOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const [, forceRender] = useState(0);

  const elements = canvasConfig.elements;

  const updateElement = useCallback(
    (elementId: string, updates: Partial<CanvasElement>) => {
      const newElements = elements.map((el) =>
        el.id === elementId ? { ...el, ...updates } : el
      );
      onUpdateConfig({ canvas: { ...canvasConfig, elements: newElements } });
    },
    [elements, canvasConfig, onUpdateConfig]
  );

  const getOverlayRect = useCallback(() => {
    return overlayRef.current?.getBoundingClientRect() ?? null;
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, elementId: string, mode: DragMode) => {
      e.stopPropagation();
      e.preventDefault();
      const el = elements.find((el) => el.id === elementId);
      if (!el) return;

      dragRef.current = {
        mode,
        elementId,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startElX: el.x,
        startElY: el.y,
        startElW: el.width,
        startElH: el.height,
      };

      onSelectElement(elementId);
    },
    [elements, onSelectElement]
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const rect = getOverlayRect();
      if (!rect) return;

      const dx = ((e.clientX - drag.startMouseX) / rect.width) * 100;
      const dy = ((e.clientY - drag.startMouseY) / rect.height) * 100;

      if (drag.mode === 'move') {
        updateElement(drag.elementId, {
          x: Math.max(0, Math.min(100 - drag.startElW, drag.startElX + dx)),
          y: Math.max(0, Math.min(100 - drag.startElH, drag.startElY + dy)),
        });
      } else {
        // Resize from corners
        let newX = drag.startElX;
        let newY = drag.startElY;
        let newW = drag.startElW;
        let newH = drag.startElH;

        if (drag.mode === 'resize-se') {
          newW = Math.max(5, drag.startElW + dx);
          newH = Math.max(5, drag.startElH + dy);
        } else if (drag.mode === 'resize-sw') {
          newX = drag.startElX + dx;
          newW = Math.max(5, drag.startElW - dx);
          newH = Math.max(5, drag.startElH + dy);
        } else if (drag.mode === 'resize-ne') {
          newY = drag.startElY + dy;
          newW = Math.max(5, drag.startElW + dx);
          newH = Math.max(5, drag.startElH - dy);
        } else if (drag.mode === 'resize-nw') {
          newX = drag.startElX + dx;
          newY = drag.startElY + dy;
          newW = Math.max(5, drag.startElW - dx);
          newH = Math.max(5, drag.startElH - dy);
        }

        updateElement(drag.elementId, {
          x: Math.max(0, newX),
          y: Math.max(0, newY),
          width: Math.min(100, newW),
          height: Math.min(100, newH),
        });
      }
    };

    const handleMouseUp = () => {
      dragRef.current = null;
      forceRender((n) => n + 1);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [getOverlayRect, updateElement]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlayRef.current) {
        onSelectElement(null);
      }
    },
    [onSelectElement]
  );

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        cursor: 'default',
      }}
    >
      {elements.map((el) => {
        const isSelected = el.id === selectedElementId;

        return (
          <div
            key={el.id}
            onMouseDown={(e) => handleMouseDown(e, el.id, 'move')}
            style={{
              position: 'absolute',
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.width}%`,
              height: `${el.height}%`,
              cursor: 'move',
              outline: isSelected ? '2px solid #3b82f6' : '1px solid transparent',
              outlineOffset: '1px',
              zIndex: el.zIndex + 100,
            }}
            className={!isSelected ? 'hover:outline hover:outline-1 hover:outline-blue-400/50' : ''}
          >
            {/* Element type indicator */}
            {isSelected && (
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  left: 0,
                  fontSize: 10,
                  color: '#3b82f6',
                  background: 'rgba(0,0,0,0.7)',
                  padding: '1px 4px',
                  borderRadius: 3,
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {el.type === 'image' ? 'Image' : el.text?.slice(0, 20) || 'Text'}
              </div>
            )}

            {/* Resize handles (only when selected) */}
            {isSelected && (
              <>
                <ResizeHandle
                  position="nw"
                  onMouseDown={(e) => handleMouseDown(e, el.id, 'resize-nw')}
                />
                <ResizeHandle
                  position="ne"
                  onMouseDown={(e) => handleMouseDown(e, el.id, 'resize-ne')}
                />
                <ResizeHandle
                  position="sw"
                  onMouseDown={(e) => handleMouseDown(e, el.id, 'resize-sw')}
                />
                <ResizeHandle
                  position="se"
                  onMouseDown={(e) => handleMouseDown(e, el.id, 'resize-se')}
                />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ResizeHandle({
  position,
  onMouseDown,
}: {
  position: 'nw' | 'ne' | 'sw' | 'se';
  onMouseDown: (e: React.MouseEvent) => void;
}) {
  const posStyle: React.CSSProperties = {
    position: 'absolute',
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    backgroundColor: '#3b82f6',
    border: '1px solid white',
    borderRadius: 2,
    zIndex: 200,
  };

  switch (position) {
    case 'nw':
      posStyle.top = -HANDLE_SIZE / 2;
      posStyle.left = -HANDLE_SIZE / 2;
      posStyle.cursor = 'nw-resize';
      break;
    case 'ne':
      posStyle.top = -HANDLE_SIZE / 2;
      posStyle.right = -HANDLE_SIZE / 2;
      posStyle.cursor = 'ne-resize';
      break;
    case 'sw':
      posStyle.bottom = -HANDLE_SIZE / 2;
      posStyle.left = -HANDLE_SIZE / 2;
      posStyle.cursor = 'sw-resize';
      break;
    case 'se':
      posStyle.bottom = -HANDLE_SIZE / 2;
      posStyle.right = -HANDLE_SIZE / 2;
      posStyle.cursor = 'se-resize';
      break;
  }

  return <div style={posStyle} onMouseDown={onMouseDown} />;
}
