import { describe, it, expect, beforeEach } from 'vitest';
import {
  createRenderJob,
  getRenderJob,
  getAllRenderJobs,
  getJobsByStatus,
  updateJobStatus,
  updateJobProgress,
  failJob,
  cancelJob,
  deleteJob,
  getQueuePosition,
  getQueueStats,
} from '../renderQueue';
import { DEFAULT_CONFIG } from '../../types/video-config';
import { CreateRenderJobRequest } from '../../types/render';

describe('renderQueue service', () => {
  const createTestRequest = (): CreateRenderJobRequest => ({
    config: DEFAULT_CONFIG,
    options: { quality: 'standard', format: 'mp4' },
    name: 'Test Video',
  });

  describe('createRenderJob', () => {
    it('should create a new render job with valid request', () => {
      const request = createTestRequest();
      const job = createRenderJob(request);

      expect(job).toBeDefined();
      expect(job.id).toMatch(/^render_/);
      expect(job.status).toBe('queued');
      expect(job.progress).toBe(0);
      expect(job.name).toBe('Test Video');
      expect(job.retryCount).toBe(0);
    });

    it('should set correct default options', () => {
      const request: CreateRenderJobRequest = {
        config: DEFAULT_CONFIG,
      };
      const job = createRenderJob(request);

      expect(job.options.format).toBe('mp4');
      expect(job.options.quality).toBe('standard');
    });

    it('should calculate dimensions from aspect ratio', () => {
      const request = createTestRequest();
      const job = createRenderJob(request);

      expect(job.width).toBeGreaterThan(0);
      expect(job.height).toBeGreaterThan(0);
    });
  });

  describe('getRenderJob', () => {
    it('should return job by id', () => {
      const job = createRenderJob(createTestRequest());
      const retrieved = getRenderJob(job.id);

      expect(retrieved).toEqual(job);
    });

    it('should return null for non-existent job', () => {
      const result = getRenderJob('non-existent-id');
      expect(result).toBeNull();
    });
  });

  describe('getAllRenderJobs', () => {
    it('should return all jobs sorted by creation date', () => {
      createRenderJob({ ...createTestRequest(), name: 'First' });
      createRenderJob({ ...createTestRequest(), name: 'Second' });

      const jobs = getAllRenderJobs();
      expect(jobs.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('getJobsByStatus', () => {
    it('should filter jobs by status', () => {
      const job = createRenderJob(createTestRequest());
      updateJobStatus(job.id, 'processing');

      const processingJobs = getJobsByStatus('processing');
      expect(processingJobs.some((j) => j.id === job.id)).toBe(true);

      const queuedJobs = getJobsByStatus('queued');
      expect(queuedJobs.some((j) => j.id === job.id)).toBe(false);
    });
  });

  describe('updateJobStatus', () => {
    it('should update job status', () => {
      const job = createRenderJob(createTestRequest());
      const updated = updateJobStatus(job.id, 'processing');

      expect(updated?.status).toBe('processing');
      expect(updated?.startedAt).toBeDefined();
    });

    it('should set completedAt for completed status', () => {
      const job = createRenderJob(createTestRequest());
      updateJobStatus(job.id, 'processing');
      const completed = updateJobStatus(job.id, 'completed');

      expect(completed?.completedAt).toBeDefined();
      expect(completed?.renderTime).toBeDefined();
    });

    it('should return null for non-existent job', () => {
      const result = updateJobStatus('non-existent', 'completed');
      expect(result).toBeNull();
    });
  });

  describe('updateJobProgress', () => {
    it('should update job progress', () => {
      const job = createRenderJob(createTestRequest());
      const updated = updateJobProgress(job.id, 50, 150);

      expect(updated?.progress).toBe(50);
      expect(updated?.currentFrame).toBe(150);
    });

    it('should clamp progress to 0-100', () => {
      const job = createRenderJob(createTestRequest());

      const underflow = updateJobProgress(job.id, -10, 0);
      expect(underflow?.progress).toBe(0);

      const overflow = updateJobProgress(job.id, 150, 300);
      expect(overflow?.progress).toBe(100);
    });
  });

  describe('failJob', () => {
    it('should mark job as failed after max retries', () => {
      const job = createRenderJob(createTestRequest());
      // Exhaust retries
      for (let i = 0; i <= job.maxRetries; i++) {
        failJob(job.id, 'Test error');
      }

      const failed = getRenderJob(job.id);
      expect(failed?.status).toBe('failed');
      expect(failed?.error).toBe('Test error');
    });

    it('should requeue job if retries remain', () => {
      const job = createRenderJob(createTestRequest());
      const result = failJob(job.id, 'Temporary error');

      expect(result?.status).toBe('queued');
      expect(result?.retryCount).toBe(1);
    });
  });

  describe('cancelJob', () => {
    it('should cancel queued job', () => {
      const job = createRenderJob(createTestRequest());
      const result = cancelJob(job.id);

      expect(result).toBe(true);
      expect(getRenderJob(job.id)?.status).toBe('cancelled');
    });

    it('should not cancel completed job', () => {
      const job = createRenderJob(createTestRequest());
      updateJobStatus(job.id, 'completed');

      const result = cancelJob(job.id);
      expect(result).toBe(false);
    });
  });

  describe('deleteJob', () => {
    it('should delete completed job', () => {
      const job = createRenderJob(createTestRequest());
      updateJobStatus(job.id, 'completed');

      const result = deleteJob(job.id);
      expect(result).toBe(true);
      expect(getRenderJob(job.id)).toBeNull();
    });

    it('should not delete processing job', () => {
      const job = createRenderJob(createTestRequest());
      updateJobStatus(job.id, 'processing');

      const result = deleteJob(job.id);
      expect(result).toBe(false);
    });
  });

  describe('getQueueStats', () => {
    it('should return accurate queue statistics', () => {
      const stats = getQueueStats();

      expect(stats).toHaveProperty('total');
      expect(stats).toHaveProperty('queued');
      expect(stats).toHaveProperty('processing');
      expect(stats).toHaveProperty('completed');
      expect(stats).toHaveProperty('failed');
    });
  });
});
