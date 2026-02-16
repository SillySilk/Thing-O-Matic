'use client';

import React, { useState, useRef, useEffect } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import {
  AUDIO_LIBRARY,
  AudioTrack,
  AudioCategory,
  MusicMood,
  MusicGenre,
  SFXCategory,
  searchAudio,
  formatDuration,
} from "@/lib/services/audioLibrary";

export const AudioLibraryTab: React.FC = () => {
  const { config, updateAudio } = useVideoConfig();
  const [activeCategory, setActiveCategory] = useState<AudioCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMood, setSelectedMood] = useState<MusicMood | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<MusicGenre | null>(null);
  const [selectedSFX, setSelectedSFX] = useState<SFXCategory | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [results, setResults] = useState<AudioTrack[]>(AUDIO_LIBRARY);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const categories: { id: AudioCategory | "all"; name: string; icon: React.ReactNode }[] = [
    { id: "all", name: "All", icon: <span>All</span> },
    {
      id: "music",
      name: "Music",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      ),
    },
    {
      id: "sfx",
      name: "Sound FX",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
      ),
    },
    {
      id: "ambient",
      name: "Ambient",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3v18M8 8l4-4 4 4M8 16l4 4 4-4" />
        </svg>
      ),
    },
  ];

  const moods: MusicMood[] = ["upbeat", "energetic", "calm", "inspiring", "dramatic", "happy", "corporate", "epic"];
  const genres: MusicGenre[] = ["electronic", "acoustic", "orchestral", "pop", "cinematic", "lofi", "ambient"];
  const sfxCategories: SFXCategory[] = ["whoosh", "impact", "transition", "notification", "ui", "technology", "success"];

  // Update search results
  useEffect(() => {
    const searchResults = searchAudio({
      query: searchQuery || undefined,
      category: activeCategory === "all" ? undefined : activeCategory,
      mood: selectedMood || undefined,
      genre: selectedGenre || undefined,
      sfxCategory: selectedSFX || undefined,
    });
    setResults(searchResults);
  }, [searchQuery, activeCategory, selectedMood, selectedGenre, selectedSFX]);

  // Handle audio playback
  const handlePlayPause = (track: AudioTrack) => {
    if (playingTrackId === track.id) {
      audioRef.current?.pause();
      setPlayingTrackId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      // Use a placeholder audio URL for demo
      const audioUrl = track.url.startsWith("http") ? track.url : `https://www.soundjay.com/button/beep-07.wav`;
      audioRef.current = new Audio(audioUrl);
      audioRef.current.play().catch(console.error);
      audioRef.current.onended = () => setPlayingTrackId(null);
      setPlayingTrackId(track.id);
    }
  };

  // Apply track to video config
  const handleApplyTrack = (track: AudioTrack) => {
    if (track.category === "music") {
      updateAudio({ backgroundMusicUrl: track.url });
    }
    // For SFX, we could add to a list of sound effects
  };

  // Clear filters
  const clearFilters = () => {
    setSelectedMood(null);
    setSelectedGenre(null);
    setSelectedSFX(null);
    setSearchQuery("");
  };

  const hasActiveFilters = selectedMood || selectedGenre || selectedSFX || searchQuery;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search music, sound effects..."
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setActiveCategory(cat.id);
              setSelectedMood(null);
              setSelectedGenre(null);
              setSelectedSFX(null);
            }}
            className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeCategory === cat.id
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat.icon}
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filters */}
      {(activeCategory === "all" || activeCategory === "music") && (
        <div className="space-y-2">
          <p className="text-xs text-gray-500">Mood:</p>
          <div className="flex flex-wrap gap-1">
            {moods.map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(selectedMood === mood ? null : mood)}
                className={`px-2 py-1 text-xs rounded-full transition-colors capitalize ${
                  selectedMood === mood
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {mood}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-2">Genre:</p>
          <div className="flex flex-wrap gap-1">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
                className={`px-2 py-1 text-xs rounded-full transition-colors capitalize ${
                  selectedGenre === genre
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      )}

      {(activeCategory === "all" || activeCategory === "sfx") && (
        <div className="space-y-2">
          <p className="text-xs text-gray-500">SFX Type:</p>
          <div className="flex flex-wrap gap-1">
            {sfxCategories.map((sfx) => (
              <button
                key={sfx}
                onClick={() => setSelectedSFX(selectedSFX === sfx ? null : sfx)}
                className={`px-2 py-1 text-xs rounded-full transition-colors capitalize ${
                  selectedSFX === sfx
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {sfx}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="text-xs text-blue-600 hover:text-blue-700"
        >
          Clear all filters
        </button>
      )}

      {/* Results */}
      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        <p className="text-xs text-gray-500">{results.length} tracks</p>

        {results.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">No tracks found</p>
            <p className="text-xs mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          results.map((track) => (
            <div
              key={track.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {/* Play Button */}
              <button
                onClick={() => handlePlayPause(track)}
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  playingTrackId === track.id
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-blue-400"
                }`}
              >
                {playingTrackId === track.id ? (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                )}
              </button>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-gray-900 truncate">
                    {track.name}
                  </span>
                  <span className={`px-1.5 py-0.5 text-[10px] rounded-full ${
                    track.category === "music"
                      ? "bg-purple-100 text-purple-700"
                      : track.category === "sfx"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}>
                    {track.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{formatDuration(track.duration)}</span>
                  {track.bpm && <span>• {track.bpm} BPM</span>}
                  {track.mood && <span className="capitalize">• {track.mood}</span>}
                </div>
              </div>

              {/* Apply Button */}
              {track.category === "music" && (
                <button
                  onClick={() => handleApplyTrack(track)}
                  className="flex-shrink-0 px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  Use
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Current Background Music */}
      {config.audio.backgroundMusicUrl && (
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-blue-900">Current Background Music</p>
              <p className="text-xs text-blue-700 truncate mt-0.5">
                {config.audio.backgroundMusicUrl}
              </p>
            </div>
            <button
              onClick={() => updateAudio({ backgroundMusicUrl: undefined })}
              className="text-xs text-blue-600 hover:text-blue-700"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-500">
          Royalty-free music and sound effects for your videos.
          All tracks are free for commercial use.
        </p>
      </div>
    </div>
  );
};
