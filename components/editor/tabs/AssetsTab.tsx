'use client';

import React, { useRef } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Card } from "@/components/ui/Card";

export const AssetsTab: React.FC = () => {
  const { config, updateAssets } = useVideoConfig();
  const logoInputRef = useRef<HTMLInputElement>(null);
  const scene1BgInputRef = useRef<HTMLInputElement>(null);
  const scene3BgInputRef = useRef<HTMLInputElement>(null);
  const scene1VideoInputRef = useRef<HTMLInputElement>(null);
  const scene2VideoInputRef = useRef<HTMLInputElement>(null);
  const scene3VideoInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    assetType: 'logoUrl' | 'scene1BackgroundUrl' | 'scene3BackgroundUrl'
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Validate file size (max 2MB for performance)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image must be smaller than 2MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      updateAssets({ [assetType]: base64String });
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    assetType: 'scene1VideoUrl' | 'scene2VideoUrl' | 'scene3VideoUrl'
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('video/')) {
      alert('Please upload a video file');
      return;
    }

    // Validate file size (max 10MB for performance)
    if (file.size > 10 * 1024 * 1024) {
      alert('Video must be smaller than 10MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      updateAssets({ [assetType]: base64String });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAsset = (
    assetType: 'logoUrl' | 'scene1BackgroundUrl' | 'scene3BackgroundUrl' | 'scene1VideoUrl' | 'scene2VideoUrl' | 'scene3VideoUrl'
  ) => {
    updateAssets({ [assetType]: null });
  };

  return (
    <div className="space-y-6">
      {/* Logo Upload */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Logo (Scene 3)</h3>
        <p className="text-xs text-gray-600 mb-3">
          Upload a logo to replace the default SVG icon in the final scene
        </p>

        {config.assets.logoUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <img
                src={config.assets.logoUrl}
                alt="Logo preview"
                className="max-w-full h-32 object-contain mx-auto"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => logoInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Logo
              </button>
              <button
                onClick={() => handleRemoveAsset('logoUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => logoInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload logo
          </button>
        )}
        <input
          ref={logoInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileUpload(e, 'logoUrl')}
          className="hidden"
        />
      </Card>

      {/* Scene 1 Background */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Scene 1 Background</h3>
        <p className="text-xs text-gray-600 mb-3">
          Optional background image for the problem/hook scene
        </p>

        {config.assets.scene1BackgroundUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <img
                src={config.assets.scene1BackgroundUrl}
                alt="Scene 1 background preview"
                className="max-w-full h-32 object-cover mx-auto rounded"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scene1BgInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Image
              </button>
              <button
                onClick={() => handleRemoveAsset('scene1BackgroundUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => scene1BgInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload background
          </button>
        )}
        <input
          ref={scene1BgInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileUpload(e, 'scene1BackgroundUrl')}
          className="hidden"
        />
      </Card>

      {/* Scene 3 Background */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Scene 3 Background</h3>
        <p className="text-xs text-gray-600 mb-3">
          Optional background image for the brand/tagline scene
        </p>

        {config.assets.scene3BackgroundUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <img
                src={config.assets.scene3BackgroundUrl}
                alt="Scene 3 background preview"
                className="max-w-full h-32 object-cover mx-auto rounded"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scene3BgInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Image
              </button>
              <button
                onClick={() => handleRemoveAsset('scene3BackgroundUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => scene3BgInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload background
          </button>
        )}
        <input
          ref={scene3BgInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileUpload(e, 'scene3BackgroundUrl')}
          className="hidden"
        />
      </Card>

      {/* Scene 1 Video Background */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Scene 1 Video Background</h3>
        <p className="text-xs text-gray-600 mb-3">
          Optional video background for the problem/hook scene (overrides image background)
        </p>

        {config.assets.scene1VideoUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <video
                src={config.assets.scene1VideoUrl}
                className="max-w-full h-32 mx-auto rounded"
                muted
                loop
                playsInline
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scene1VideoInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Video
              </button>
              <button
                onClick={() => handleRemoveAsset('scene1VideoUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => scene1VideoInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload video
          </button>
        )}
        <input
          ref={scene1VideoInputRef}
          type="file"
          accept="video/*"
          onChange={(e) => handleVideoUpload(e, 'scene1VideoUrl')}
          className="hidden"
        />
      </Card>

      {/* Scene 2 Video Background */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Scene 2 Video Background</h3>
        <p className="text-xs text-gray-600 mb-3">
          Optional video background for the action/solution scene
        </p>

        {config.assets.scene2VideoUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <video
                src={config.assets.scene2VideoUrl}
                className="max-w-full h-32 mx-auto rounded"
                muted
                loop
                playsInline
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scene2VideoInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Video
              </button>
              <button
                onClick={() => handleRemoveAsset('scene2VideoUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => scene2VideoInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload video
          </button>
        )}
        <input
          ref={scene2VideoInputRef}
          type="file"
          accept="video/*"
          onChange={(e) => handleVideoUpload(e, 'scene2VideoUrl')}
          className="hidden"
        />
      </Card>

      {/* Scene 3 Video Background */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Scene 3 Video Background</h3>
        <p className="text-xs text-gray-600 mb-3">
          Optional video background for the brand/tagline scene (overrides image background)
        </p>

        {config.assets.scene3VideoUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <video
                src={config.assets.scene3VideoUrl}
                className="max-w-full h-32 mx-auto rounded"
                muted
                loop
                playsInline
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scene3VideoInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Video
              </button>
              <button
                onClick={() => handleRemoveAsset('scene3VideoUrl')}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => scene3VideoInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload video
          </button>
        )}
        <input
          ref={scene3VideoInputRef}
          type="file"
          accept="video/*"
          onChange={(e) => handleVideoUpload(e, 'scene3VideoUrl')}
          className="hidden"
        />
      </Card>

      <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded-lg">
        <strong>Tips:</strong>
        <ul className="list-disc ml-4 mt-1 space-y-1">
          <li>Use PNG files with transparency for logos</li>
          <li>Images are stored in browser localStorage (max 2MB per file)</li>
          <li>Videos are stored in browser localStorage (max 10MB per file)</li>
          <li>Recommended logo size: 512x512px</li>
          <li>Recommended background size: 1080x1080px for 1:1 format</li>
          <li>Video backgrounds override image backgrounds</li>
          <li>Videos will loop and be muted in the composition</li>
        </ul>
      </div>
    </div>
  );
};
