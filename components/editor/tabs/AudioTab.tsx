'use client';

import React, { useRef, useState } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { Card } from "@/components/ui/Card";
import { AudioLibraryTab } from "./AudioLibraryTab";

export const AudioTab: React.FC = () => {
  const { config, updateAudio } = useVideoConfig();
  const audioInputRef = useRef<HTMLInputElement>(null);
  const [showLibrary, setShowLibrary] = useState(false);

  const handleAudioUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('audio/')) {
      alert('Please upload an audio file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Audio file must be smaller than 5MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      updateAudio({ backgroundMusicUrl: base64String });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAudio = () => {
    updateAudio({ backgroundMusicUrl: null });
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
        <button
          onClick={() => setShowLibrary(false)}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            !showLibrary ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Upload
        </button>
        <button
          onClick={() => setShowLibrary(true)}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            showLibrary ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Audio Library
        </button>
      </div>

      {/* Audio Library */}
      {showLibrary ? (
        <AudioLibraryTab />
      ) : (
        <>
      {/* Audio Upload */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Background Music</h3>
        <p className="text-xs text-gray-600 mb-3">
          Upload background music to play throughout the video
        </p>

        {config.audio.backgroundMusicUrl ? (
          <div className="space-y-3">
            <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
              <audio
                src={config.audio.backgroundMusicUrl}
                controls
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => audioInputRef.current?.click()}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
              >
                Replace Audio
              </button>
              <button
                onClick={handleRemoveAudio}
                className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => audioInputRef.current?.click()}
            className="w-full px-4 py-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-200 text-sm"
          >
            Click to upload audio
          </button>
        )}
        <input
          ref={audioInputRef}
          type="file"
          accept="audio/*"
          onChange={handleAudioUpload}
          className="hidden"
        />
      </Card>

      {/* Volume Control */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Volume</h3>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={config.audio.musicVolume}
            onChange={(e) => updateAudio({ musicVolume: parseFloat(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600">
            <span>Mute</span>
            <span>{Math.round(config.audio.musicVolume * 100)}%</span>
            <span>100%</span>
          </div>
        </div>
      </Card>

      {/* Start Time */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Start From (seconds)</h3>
        <p className="text-xs text-gray-600 mb-3">
          Start playing the audio from a specific time
        </p>
        <input
          type="number"
          min="0"
          step="0.1"
          value={config.audio.musicStartFrom}
          onChange={(e) => updateAudio({ musicStartFrom: parseFloat(e.target.value) || 0 })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </Card>

      {/* Fade In/Out */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold mb-3">Fade Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-600 block mb-2">
              Fade In Duration (frames)
            </label>
            <input
              type="range"
              min="0"
              max="60"
              step="1"
              value={config.audio.fadeInDuration}
              onChange={(e) => updateAudio({ fadeInDuration: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="text-xs text-gray-600 mt-1">
              {config.audio.fadeInDuration} frames ({(config.audio.fadeInDuration / 30).toFixed(1)}s)
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-600 block mb-2">
              Fade Out Duration (frames)
            </label>
            <input
              type="range"
              min="0"
              max="60"
              step="1"
              value={config.audio.fadeOutDuration}
              onChange={(e) => updateAudio({ fadeOutDuration: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="text-xs text-gray-600 mt-1">
              {config.audio.fadeOutDuration} frames ({(config.audio.fadeOutDuration / 30).toFixed(1)}s)
            </div>
          </div>
        </div>
      </Card>

      <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded-lg">
        <strong>Tips:</strong>
        <ul className="list-disc ml-4 mt-1 space-y-1">
          <li>Supported formats: MP3, WAV, AAC, OGG</li>
          <li>Audio is stored in browser localStorage (max 5MB)</li>
          <li>The audio will loop if shorter than the video</li>
          <li>Fade in/out creates smooth volume transitions</li>
        </ul>
      </div>
        </>
      )}
    </div>
  );
};
