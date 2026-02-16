'use client';

import { useRef } from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';

interface MediaSlot {
  label: string;
  description: string;
  currentValue: string | undefined;
  accept: 'image/*' | 'video/*';
  maxSizeMB: number;
  onSet: (base64: string) => void;
  onRemove: () => void;
}

interface SceneMediaTabProps {
  scene: SceneDefinition;
  onUpdateConfig: (updates: Partial<SceneConfig>) => void;
}

function getMediaSlots(
  scene: SceneDefinition,
  onUpdateConfig: (updates: Partial<SceneConfig>) => void,
): MediaSlot[] {
  const cfg = scene.config;
  const slots: MediaSlot[] = [
    {
      label: 'Background Image',
      description: 'Scene background image',
      currentValue: cfg.backgroundImage,
      accept: 'image/*',
      maxSizeMB: 2,
      onSet: (val) => onUpdateConfig({ backgroundImage: val }),
      onRemove: () => onUpdateConfig({ backgroundImage: undefined }),
    },
    {
      label: 'Background Video',
      description: 'Scene background video',
      currentValue: cfg.backgroundVideo,
      accept: 'video/*',
      maxSizeMB: 10,
      onSet: (val) => onUpdateConfig({ backgroundVideo: val }),
      onRemove: () => onUpdateConfig({ backgroundVideo: undefined }),
    },
  ];

  switch (scene.type) {
    case 'productShowcase': {
      const c = cfg.productShowcase;
      slots.push({
        label: 'Product Image',
        description: 'Main product photo',
        currentValue: c?.productImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ productShowcase: { ...c, productImage: val } }),
        onRemove: () => onUpdateConfig({ productShowcase: { ...c, productImage: undefined } }),
      });
      break;
    }

    case 'logoReveal': {
      const c = cfg.logoReveal;
      slots.push({
        label: 'Logo Image',
        description: 'Brand logo file',
        currentValue: c?.logoUrl,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ logoReveal: { ...c, logoUrl: val } }),
        onRemove: () => onUpdateConfig({ logoReveal: { ...c, logoUrl: undefined } }),
      });
      break;
    }

    case 'testimonial': {
      const c = cfg.testimonial;
      slots.push({
        label: 'Author Photo',
        description: 'Testimonial author headshot',
        currentValue: c?.authorImage,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => onUpdateConfig({ testimonial: { ...c, authorImage: val } as any }),
        onRemove: () => onUpdateConfig({ testimonial: { ...c, authorImage: undefined } as any }),
      });
      break;
    }

    case 'beforeAfter': {
      const c = cfg.beforeAfter;
      slots.push(
        {
          label: 'Before Image',
          description: 'Image showing the "before" state',
          currentValue: c?.beforeImage,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => onUpdateConfig({ beforeAfter: { ...c, beforeImage: val } }),
          onRemove: () => onUpdateConfig({ beforeAfter: { ...c, beforeImage: undefined } }),
        },
        {
          label: 'After Image',
          description: 'Image showing the "after" state',
          currentValue: c?.afterImage,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => onUpdateConfig({ beforeAfter: { ...c, afterImage: val } }),
          onRemove: () => onUpdateConfig({ beforeAfter: { ...c, afterImage: undefined } }),
        },
      );
      break;
    }

    case 'splitScreen': {
      const c = cfg.splitScreen;
      slots.push(
        {
          label: 'Left Image',
          description: 'Left panel image',
          currentValue: c?.leftContent?.image,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) =>
            onUpdateConfig({
              splitScreen: { ...c, leftContent: { ...c?.leftContent, image: val } },
            }),
          onRemove: () =>
            onUpdateConfig({
              splitScreen: { ...c, leftContent: { ...c?.leftContent, image: undefined } },
            }),
        },
        {
          label: 'Right Image',
          description: 'Right panel image',
          currentValue: c?.rightContent?.image,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) =>
            onUpdateConfig({
              splitScreen: { ...c, rightContent: { ...c?.rightContent, image: val } },
            }),
          onRemove: () =>
            onUpdateConfig({
              splitScreen: { ...c, rightContent: { ...c?.rightContent, image: undefined } },
            }),
        },
      );
      break;
    }

    case 'canvas': {
      const c = cfg.canvas ?? { elements: [] };
      // For canvas scenes, "Add Image" creates a new canvas element
      slots.push({
        label: 'Add Image to Canvas',
        description: 'Upload an image to place on the canvas',
        currentValue: undefined,
        accept: 'image/*',
        maxSizeMB: 2,
        onSet: (val) => {
          const maxZ = c.elements.reduce((max, el) => Math.max(max, el.zIndex), 0);
          const newElement = {
            id: `el-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            type: 'image' as const,
            x: 25,
            y: 25,
            width: 50,
            height: 50,
            rotation: 0,
            zIndex: maxZ + 1,
            opacity: 1,
            imageSrc: val,
            imageObjectFit: 'cover' as const,
          };
          onUpdateConfig({ canvas: { elements: [...c.elements, newElement] } });
        },
        onRemove: () => {},
      });
      break;
    }

    case 'gallery': {
      const c = cfg.gallery;
      const images = c?.images ?? [];

      images.forEach((img, index) => {
        slots.push({
          label: `Gallery Image ${index + 1}`,
          description: img.caption || `Image #${index + 1}`,
          currentValue: img.url,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => {
            const updated = [...images];
            updated[index] = { ...updated[index], url: val };
            onUpdateConfig({ gallery: { ...c, images: updated } });
          },
          onRemove: () => {
            const updated = images.filter((_, i) => i !== index);
            onUpdateConfig({ gallery: { ...c, images: updated } });
          },
        });
      });

      if (images.length < 9) {
        slots.push({
          label: 'Add Gallery Image',
          description: 'Add a new image to the gallery',
          currentValue: undefined,
          accept: 'image/*',
          maxSizeMB: 2,
          onSet: (val) => {
            onUpdateConfig({ gallery: { ...c, images: [...images, { url: val }] } });
          },
          onRemove: () => {},
        });
      }
      break;
    }
  }

  return slots;
}

function MediaSlotUploader({ slot }: { slot: MediaSlot }): React.JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null);
  const isVideo = slot.accept === 'video/*';
  const hasValue = Boolean(slot.currentValue);

  function handleClick(): void {
    inputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (!file) return;

    const expectedPrefix = isVideo ? 'video/' : 'image/';
    if (!file.type.startsWith(expectedPrefix)) {
      alert(`Invalid file type. Please select a ${isVideo ? 'video' : 'image'} file.`);
      e.target.value = '';
      return;
    }

    const maxBytes = slot.maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      alert(`File is too large. Maximum size is ${slot.maxSizeMB}MB.`);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        slot.onSet(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-3">
      <div className="mb-2">
        <span className="text-xs font-medium text-white">{slot.label}</span>
        <span className="block text-[10px] text-gray-500">{slot.description}</span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={slot.accept}
        onChange={handleFileChange}
        className="hidden"
      />

      {hasValue ? (
        <div>
          {isVideo ? (
            <video
              src={slot.currentValue}
              className="w-full h-24 object-cover rounded-md"
              muted
            />
          ) : (
            <img
              src={slot.currentValue}
              alt={slot.label}
              className="w-full h-24 object-cover rounded-md"
            />
          )}
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={handleClick}
              className="flex-1 text-xs py-1 px-2 rounded bg-gray-700 text-gray-200 hover:bg-gray-600 transition-colors"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={slot.onRemove}
              className="flex-1 text-xs py-1 px-2 rounded text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full border-2 border-dashed border-gray-700 rounded-lg py-6 text-center text-xs text-gray-500 hover:border-gray-500 hover:text-gray-400 transition-colors"
        >
          Click to upload {isVideo ? 'video' : 'image'}
        </button>
      )}
    </div>
  );
}

export default function SceneMediaTab({
  scene,
  onUpdateConfig,
}: SceneMediaTabProps): React.JSX.Element {
  const slots = getMediaSlots(scene, onUpdateConfig);

  return (
    <div className="space-y-3">
      {slots.map((slot) => (
        <MediaSlotUploader key={slot.label} slot={slot} />
      ))}
    </div>
  );
}
