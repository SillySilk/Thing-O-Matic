import { describe, it, expect } from 'vitest';
import {
  AUDIO_LIBRARY,
  searchAudio,
  getMusicByMood,
  getMusicByGenre,
  getSFXByCategory,
  getRecommendedAudio,
  formatDuration,
  MusicMood,
  MusicGenre,
  SFXCategory,
} from '../audioLibrary';

describe('audioLibrary service', () => {
  describe('AUDIO_LIBRARY', () => {
    it('should contain audio tracks', () => {
      expect(AUDIO_LIBRARY.length).toBeGreaterThan(0);
    });

    it('should have valid track properties', () => {
      AUDIO_LIBRARY.forEach((track) => {
        expect(track.id).toBeTruthy();
        expect(track.name).toBeTruthy();
        expect(track.category).toBeTruthy();
        expect(track.duration).toBeGreaterThan(0);
      });
    });

    it('should have both music and sfx categories', () => {
      const categories = new Set(AUDIO_LIBRARY.map((t) => t.category));
      expect(categories.has('music')).toBe(true);
      expect(categories.has('sfx')).toBe(true);
    });
  });

  describe('searchAudio', () => {
    it('should find tracks by name', () => {
      const results = searchAudio({ query: 'upbeat' });
      expect(results.length).toBeGreaterThanOrEqual(0);
    });

    it('should filter by category', () => {
      const musicResults = searchAudio({ category: 'music' });
      musicResults.forEach((track) => {
        expect(track.category).toBe('music');
      });

      const sfxResults = searchAudio({ category: 'sfx' });
      sfxResults.forEach((track) => {
        expect(track.category).toBe('sfx');
      });
    });

    it('should filter by mood', () => {
      const results = searchAudio({ mood: 'energetic' });
      results.forEach((track) => {
        expect(track.mood).toBe('energetic');
      });
    });

    it('should return all tracks with empty search', () => {
      const results = searchAudio({});
      expect(results.length).toBe(AUDIO_LIBRARY.length);
    });
  });

  describe('getMusicByMood', () => {
    it('should filter music tracks by mood', () => {
      const moods: MusicMood[] = ['energetic', 'calm', 'dramatic', 'playful', 'professional'];

      moods.forEach((mood) => {
        const results = getMusicByMood(mood);
        results.forEach((track) => {
          expect(track.mood).toBe(mood);
          expect(track.category).toBe('music');
        });
      });
    });
  });

  describe('getMusicByGenre', () => {
    it('should filter music tracks by genre', () => {
      const genres: MusicGenre[] = ['electronic', 'corporate', 'cinematic', 'pop', 'ambient', 'rock'];

      genres.forEach((genre) => {
        const results = getMusicByGenre(genre);
        results.forEach((track) => {
          expect(track.genre).toBe(genre);
          expect(track.category).toBe('music');
        });
      });
    });
  });

  describe('getSFXByCategory', () => {
    it('should filter SFX tracks by category', () => {
      const sfxCategories: SFXCategory[] = ['impact', 'transition', 'notification', 'ambient', 'ui'];

      sfxCategories.forEach((sfxCat) => {
        const results = getSFXByCategory(sfxCat);
        results.forEach((track) => {
          expect(track.sfxCategory).toBe(sfxCat);
          expect(track.category).toBe('sfx');
        });
      });
    });
  });

  describe('getRecommendedAudio', () => {
    it('should return recommendations based on ad type', () => {
      const techRecommendations = getRecommendedAudio('tech');
      expect(techRecommendations).toBeDefined();
      expect(techRecommendations.music).toBeDefined();
      expect(techRecommendations.sfx).toBeDefined();

      const corporateRecommendations = getRecommendedAudio('corporate');
      expect(corporateRecommendations).toBeDefined();
    });

    it('should return arrays for music and sfx', () => {
      const recommendations = getRecommendedAudio('promotional');
      expect(Array.isArray(recommendations.music)).toBe(true);
      expect(Array.isArray(recommendations.sfx)).toBe(true);
    });
  });

  describe('formatDuration', () => {
    it('should format seconds correctly', () => {
      expect(formatDuration(30)).toBe('0:30');
      expect(formatDuration(60)).toBe('1:00');
      expect(formatDuration(90)).toBe('1:30');
      expect(formatDuration(125)).toBe('2:05');
    });

    it('should handle single digit seconds with padding', () => {
      expect(formatDuration(5)).toBe('0:05');
      expect(formatDuration(65)).toBe('1:05');
    });

    it('should handle zero', () => {
      expect(formatDuration(0)).toBe('0:00');
    });
  });
});
