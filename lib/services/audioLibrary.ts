// Audio Library Service
// Provides royalty-free music and sound effects for video ads

export type AudioCategory =
  | "music"
  | "sfx"
  | "ambient"
  | "vocals";

export type MusicMood =
  | "upbeat"
  | "energetic"
  | "calm"
  | "inspiring"
  | "dramatic"
  | "happy"
  | "sad"
  | "mysterious"
  | "corporate"
  | "epic";

export type MusicGenre =
  | "electronic"
  | "acoustic"
  | "orchestral"
  | "pop"
  | "rock"
  | "hiphop"
  | "jazz"
  | "ambient"
  | "cinematic"
  | "lofi";

export type SFXCategory =
  | "whoosh"
  | "impact"
  | "transition"
  | "notification"
  | "ui"
  | "nature"
  | "technology"
  | "success"
  | "error"
  | "typing";

export interface AudioTrack {
  id: string;
  name: string;
  category: AudioCategory;
  duration: number; // in seconds
  url: string;
  previewUrl?: string;
  thumbnail?: string;
  bpm?: number;
  mood?: MusicMood;
  genre?: MusicGenre;
  sfxCategory?: SFXCategory;
  tags: string[];
  license: "free" | "attribution" | "premium";
  artist?: string;
}

export interface AudioSearchParams {
  query?: string;
  category?: AudioCategory;
  mood?: MusicMood;
  genre?: MusicGenre;
  sfxCategory?: SFXCategory;
  minDuration?: number;
  maxDuration?: number;
  bpm?: { min: number; max: number };
}

// Built-in audio library with royalty-free tracks
// In production, these would be hosted on a CDN
export const AUDIO_LIBRARY: AudioTrack[] = [
  // Music Tracks
  {
    id: "music-upbeat-1",
    name: "Rise Up",
    category: "music",
    duration: 120,
    url: "/audio/music/rise-up.mp3",
    mood: "upbeat",
    genre: "electronic",
    bpm: 128,
    tags: ["energetic", "motivational", "modern"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-corporate-1",
    name: "Business Forward",
    category: "music",
    duration: 90,
    url: "/audio/music/business-forward.mp3",
    mood: "corporate",
    genre: "acoustic",
    bpm: 110,
    tags: ["professional", "clean", "presentation"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-inspiring-1",
    name: "New Horizons",
    category: "music",
    duration: 150,
    url: "/audio/music/new-horizons.mp3",
    mood: "inspiring",
    genre: "orchestral",
    bpm: 95,
    tags: ["emotional", "uplifting", "cinematic"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-dramatic-1",
    name: "Epic Journey",
    category: "music",
    duration: 180,
    url: "/audio/music/epic-journey.mp3",
    mood: "dramatic",
    genre: "cinematic",
    bpm: 100,
    tags: ["intense", "powerful", "trailer"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-happy-1",
    name: "Sunny Days",
    category: "music",
    duration: 105,
    url: "/audio/music/sunny-days.mp3",
    mood: "happy",
    genre: "pop",
    bpm: 120,
    tags: ["cheerful", "bright", "fun"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-calm-1",
    name: "Peaceful Mind",
    category: "music",
    duration: 200,
    url: "/audio/music/peaceful-mind.mp3",
    mood: "calm",
    genre: "ambient",
    bpm: 70,
    tags: ["relaxing", "meditation", "soft"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-lofi-1",
    name: "Late Night Vibes",
    category: "music",
    duration: 180,
    url: "/audio/music/late-night-vibes.mp3",
    mood: "calm",
    genre: "lofi",
    bpm: 85,
    tags: ["chill", "study", "beats"],
    license: "free",
    artist: "Stock Audio",
  },
  {
    id: "music-energetic-1",
    name: "Full Power",
    category: "music",
    duration: 135,
    url: "/audio/music/full-power.mp3",
    mood: "energetic",
    genre: "electronic",
    bpm: 140,
    tags: ["high-energy", "sports", "action"],
    license: "free",
    artist: "Stock Audio",
  },

  // Sound Effects
  {
    id: "sfx-whoosh-1",
    name: "Quick Whoosh",
    category: "sfx",
    duration: 1,
    url: "/audio/sfx/whoosh-1.mp3",
    sfxCategory: "whoosh",
    tags: ["fast", "transition", "movement"],
    license: "free",
  },
  {
    id: "sfx-whoosh-2",
    name: "Soft Swoosh",
    category: "sfx",
    duration: 1.5,
    url: "/audio/sfx/whoosh-2.mp3",
    sfxCategory: "whoosh",
    tags: ["gentle", "smooth", "slide"],
    license: "free",
  },
  {
    id: "sfx-impact-1",
    name: "Deep Impact",
    category: "sfx",
    duration: 2,
    url: "/audio/sfx/impact-1.mp3",
    sfxCategory: "impact",
    tags: ["bass", "hit", "dramatic"],
    license: "free",
  },
  {
    id: "sfx-impact-2",
    name: "Metal Clang",
    category: "sfx",
    duration: 1,
    url: "/audio/sfx/impact-2.mp3",
    sfxCategory: "impact",
    tags: ["metallic", "industrial", "sharp"],
    license: "free",
  },
  {
    id: "sfx-transition-1",
    name: "Scene Change",
    category: "sfx",
    duration: 1,
    url: "/audio/sfx/transition-1.mp3",
    sfxCategory: "transition",
    tags: ["cut", "switch", "video"],
    license: "free",
  },
  {
    id: "sfx-notification-1",
    name: "Success Chime",
    category: "sfx",
    duration: 1,
    url: "/audio/sfx/notification-1.mp3",
    sfxCategory: "notification",
    tags: ["positive", "complete", "bell"],
    license: "free",
  },
  {
    id: "sfx-notification-2",
    name: "Alert Ping",
    category: "sfx",
    duration: 0.5,
    url: "/audio/sfx/notification-2.mp3",
    sfxCategory: "notification",
    tags: ["attention", "message", "ui"],
    license: "free",
  },
  {
    id: "sfx-ui-1",
    name: "Button Click",
    category: "sfx",
    duration: 0.3,
    url: "/audio/sfx/ui-click-1.mp3",
    sfxCategory: "ui",
    tags: ["click", "tap", "interface"],
    license: "free",
  },
  {
    id: "sfx-ui-2",
    name: "Pop Sound",
    category: "sfx",
    duration: 0.5,
    url: "/audio/sfx/ui-pop-1.mp3",
    sfxCategory: "ui",
    tags: ["pop", "bubble", "playful"],
    license: "free",
  },
  {
    id: "sfx-tech-1",
    name: "Digital Beep",
    category: "sfx",
    duration: 0.5,
    url: "/audio/sfx/tech-beep-1.mp3",
    sfxCategory: "technology",
    tags: ["computer", "digital", "futuristic"],
    license: "free",
  },
  {
    id: "sfx-tech-2",
    name: "Glitch Effect",
    category: "sfx",
    duration: 1,
    url: "/audio/sfx/tech-glitch-1.mp3",
    sfxCategory: "technology",
    tags: ["error", "glitch", "electronic"],
    license: "free",
  },
  {
    id: "sfx-success-1",
    name: "Achievement Unlocked",
    category: "sfx",
    duration: 2,
    url: "/audio/sfx/success-1.mp3",
    sfxCategory: "success",
    tags: ["victory", "reward", "positive"],
    license: "free",
  },
  {
    id: "sfx-typing-1",
    name: "Keyboard Typing",
    category: "sfx",
    duration: 3,
    url: "/audio/sfx/typing-1.mp3",
    sfxCategory: "typing",
    tags: ["keyboard", "computer", "work"],
    license: "free",
  },

  // Ambient Sounds
  {
    id: "ambient-office-1",
    name: "Office Ambiance",
    category: "ambient",
    duration: 60,
    url: "/audio/ambient/office-1.mp3",
    tags: ["workplace", "background", "subtle"],
    license: "free",
  },
  {
    id: "ambient-city-1",
    name: "City Traffic",
    category: "ambient",
    duration: 60,
    url: "/audio/ambient/city-1.mp3",
    tags: ["urban", "street", "background"],
    license: "free",
  },
  {
    id: "ambient-nature-1",
    name: "Forest Birds",
    category: "ambient",
    duration: 60,
    url: "/audio/ambient/nature-1.mp3",
    tags: ["nature", "birds", "peaceful"],
    license: "free",
  },
];

/**
 * Search audio tracks
 */
export function searchAudio(params: AudioSearchParams): AudioTrack[] {
  let results = [...AUDIO_LIBRARY];

  if (params.category) {
    results = results.filter((t) => t.category === params.category);
  }

  if (params.mood) {
    results = results.filter((t) => t.mood === params.mood);
  }

  if (params.genre) {
    results = results.filter((t) => t.genre === params.genre);
  }

  if (params.sfxCategory) {
    results = results.filter((t) => t.sfxCategory === params.sfxCategory);
  }

  if (params.minDuration !== undefined) {
    results = results.filter((t) => t.duration >= params.minDuration!);
  }

  if (params.maxDuration !== undefined) {
    results = results.filter((t) => t.duration <= params.maxDuration!);
  }

  if (params.bpm) {
    results = results.filter(
      (t) => t.bpm && t.bpm >= params.bpm!.min && t.bpm <= params.bpm!.max
    );
  }

  if (params.query) {
    const query = params.query.toLowerCase();
    results = results.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        t.artist?.toLowerCase().includes(query)
    );
  }

  return results;
}

/**
 * Get music by mood
 */
export function getMusicByMood(mood: MusicMood): AudioTrack[] {
  return searchAudio({ category: "music", mood });
}

/**
 * Get music by genre
 */
export function getMusicByGenre(genre: MusicGenre): AudioTrack[] {
  return searchAudio({ category: "music", genre });
}

/**
 * Get sound effects by category
 */
export function getSFXByCategory(sfxCategory: SFXCategory): AudioTrack[] {
  return searchAudio({ category: "sfx", sfxCategory });
}

/**
 * Get recommended audio for video ad type
 */
export function getRecommendedAudio(adType: "promotional" | "corporate" | "lifestyle" | "tech"): {
  music: AudioTrack[];
  sfx: AudioTrack[];
} {
  const recommendations: Record<typeof adType, { moods: MusicMood[]; sfx: SFXCategory[] }> = {
    promotional: {
      moods: ["upbeat", "energetic", "happy"],
      sfx: ["whoosh", "impact", "notification"],
    },
    corporate: {
      moods: ["corporate", "inspiring", "calm"],
      sfx: ["transition", "notification", "ui"],
    },
    lifestyle: {
      moods: ["happy", "calm", "inspiring"],
      sfx: ["notification", "transition"],
    },
    tech: {
      moods: ["energetic", "dramatic", "mysterious"],
      sfx: ["technology", "whoosh", "impact"],
    },
  };

  const config = recommendations[adType];

  return {
    music: AUDIO_LIBRARY.filter(
      (t) => t.category === "music" && t.mood && config.moods.includes(t.mood)
    ),
    sfx: AUDIO_LIBRARY.filter(
      (t) => t.category === "sfx" && t.sfxCategory && config.sfx.includes(t.sfxCategory)
    ),
  };
}

/**
 * Format duration as MM:SS
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
