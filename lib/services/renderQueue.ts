// Render Queue Service
// Manages video rendering jobs with queue, progress tracking, and status management

import {
  RenderJob,
  RenderStatus,
  RenderOptions,
  CreateRenderJobRequest,
  DEFAULT_RENDER_OPTIONS,
  estimateRenderTime,
} from "../types/render";
import { VideoConfig, ASPECT_RATIOS } from "../types/video-config";
import { calculateTotalDuration } from "../utils/timing";

// In-memory job storage (in production, use Redis or a database)
// For serverless, we'll use a simple Map that persists during the function lifecycle
const jobs = new Map<string, RenderJob>();

// Queue for pending jobs
const renderQueue: string[] = [];

// Currently processing job
let currentJob: string | null = null;

/**
 * Generate a unique job ID
 */
function generateJobId(): string {
  return `render_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Create a new render job
 */
export function createRenderJob(request: CreateRenderJobRequest): RenderJob {
  const { config, options = {}, name } = request;

  const mergedOptions: RenderOptions = {
    ...DEFAULT_RENDER_OPTIONS,
    ...options,
  };

  const aspectRatioConfig = ASPECT_RATIOS[config.format.aspectRatio];
  const durationInFrames = calculateTotalDuration(config);

  const job: RenderJob = {
    id: generateJobId(),
    status: "queued",
    config,
    options: mergedOptions,
    progress: 0,
    totalFrames: durationInFrames,
    createdAt: new Date().toISOString(),
    retryCount: 0,
    maxRetries: 3,
    name: name || `Video Export ${new Date().toLocaleDateString()}`,
    aspectRatio: config.format.aspectRatio,
    width: aspectRatioConfig.width,
    height: aspectRatioConfig.height,
    durationInFrames,
  };

  jobs.set(job.id, job);
  renderQueue.push(job.id);

  return job;
}

/**
 * Get a render job by ID
 */
export function getRenderJob(jobId: string): RenderJob | null {
  return jobs.get(jobId) || null;
}

/**
 * Get all render jobs
 */
export function getAllRenderJobs(): RenderJob[] {
  return Array.from(jobs.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Get jobs by status
 */
export function getJobsByStatus(status: RenderStatus): RenderJob[] {
  return getAllRenderJobs().filter((job) => job.status === status);
}

/**
 * Update job status
 */
export function updateJobStatus(
  jobId: string,
  status: RenderStatus,
  additionalData?: Partial<RenderJob>
): RenderJob | null {
  const job = jobs.get(jobId);
  if (!job) return null;

  const updatedJob: RenderJob = {
    ...job,
    ...additionalData,
    status,
  };

  // Set timestamps based on status
  if (status === "processing" && !updatedJob.startedAt) {
    updatedJob.startedAt = new Date().toISOString();
  }
  if (status === "completed" || status === "failed") {
    updatedJob.completedAt = new Date().toISOString();
    if (updatedJob.startedAt) {
      updatedJob.renderTime =
        (new Date(updatedJob.completedAt).getTime() -
          new Date(updatedJob.startedAt).getTime()) /
        1000;
    }
  }

  jobs.set(jobId, updatedJob);
  return updatedJob;
}

/**
 * Update job progress
 */
export function updateJobProgress(
  jobId: string,
  progress: number,
  currentFrame?: number
): RenderJob | null {
  const job = jobs.get(jobId);
  if (!job) return null;

  const updatedJob: RenderJob = {
    ...job,
    progress: Math.min(100, Math.max(0, progress)),
    currentFrame,
  };

  jobs.set(jobId, updatedJob);
  return updatedJob;
}

/**
 * Mark job as failed
 */
export function failJob(
  jobId: string,
  error: string,
  errorDetails?: string
): RenderJob | null {
  const job = jobs.get(jobId);
  if (!job) return null;

  // Check if we should retry
  if (job.retryCount < job.maxRetries) {
    const updatedJob: RenderJob = {
      ...job,
      status: "queued",
      retryCount: job.retryCount + 1,
      error,
      errorDetails,
      progress: 0,
      currentFrame: undefined,
    };
    jobs.set(jobId, updatedJob);
    renderQueue.push(jobId);
    return updatedJob;
  }

  return updateJobStatus(jobId, "failed", { error, errorDetails });
}

/**
 * Cancel a job
 */
export function cancelJob(jobId: string): boolean {
  const job = jobs.get(jobId);
  if (!job) return false;

  if (job.status === "completed" || job.status === "failed") {
    return false; // Cannot cancel finished jobs
  }

  // Remove from queue if queued
  const queueIndex = renderQueue.indexOf(jobId);
  if (queueIndex !== -1) {
    renderQueue.splice(queueIndex, 1);
  }

  updateJobStatus(jobId, "cancelled");
  return true;
}

/**
 * Delete a job
 */
export function deleteJob(jobId: string): boolean {
  const job = jobs.get(jobId);
  if (!job) return false;

  // Cannot delete active jobs
  if (job.status === "processing" || job.status === "rendering") {
    return false;
  }

  // Remove from queue if present
  const queueIndex = renderQueue.indexOf(jobId);
  if (queueIndex !== -1) {
    renderQueue.splice(queueIndex, 1);
  }

  jobs.delete(jobId);
  return true;
}

/**
 * Get queue position for a job
 */
export function getQueuePosition(jobId: string): number {
  const index = renderQueue.indexOf(jobId);
  return index === -1 ? -1 : index + 1;
}

/**
 * Get next job from queue
 */
export function getNextQueuedJob(): RenderJob | null {
  while (renderQueue.length > 0) {
    const jobId = renderQueue.shift();
    if (jobId) {
      const job = jobs.get(jobId);
      if (job && job.status === "queued") {
        currentJob = jobId;
        return job;
      }
    }
  }
  return null;
}

/**
 * Check if there's a job currently being processed
 */
export function isProcessing(): boolean {
  if (!currentJob) return false;
  const job = jobs.get(currentJob);
  return job?.status === "processing" || job?.status === "rendering";
}

/**
 * Get queue stats
 */
export function getQueueStats(): {
  total: number;
  queued: number;
  processing: number;
  completed: number;
  failed: number;
} {
  const allJobs = getAllRenderJobs();
  return {
    total: allJobs.length,
    queued: allJobs.filter((j) => j.status === "queued").length,
    processing: allJobs.filter(
      (j) => j.status === "processing" || j.status === "rendering"
    ).length,
    completed: allJobs.filter((j) => j.status === "completed").length,
    failed: allJobs.filter((j) => j.status === "failed").length,
  };
}

/**
 * Get estimated wait time for a job
 */
export function getEstimatedWaitTime(jobId: string): number {
  const position = getQueuePosition(jobId);
  if (position <= 0) return 0;

  let totalWait = 0;

  // Add time for currently processing job
  if (currentJob) {
    const current = jobs.get(currentJob);
    if (current) {
      const remaining = 100 - current.progress;
      const totalEstimate = estimateRenderTime(
        current.durationInFrames,
        current.options
      );
      totalWait += (totalEstimate * remaining) / 100;
    }
  }

  // Add time for jobs ahead in queue
  for (let i = 0; i < position - 1; i++) {
    const queuedJobId = renderQueue[i];
    if (queuedJobId) {
      const queuedJob = jobs.get(queuedJobId);
      if (queuedJob) {
        totalWait += estimateRenderTime(
          queuedJob.durationInFrames,
          queuedJob.options
        );
      }
    }
  }

  return totalWait;
}

/**
 * Clean up old completed/failed jobs
 */
export function cleanupOldJobs(maxAgeDays: number = 7): number {
  const cutoff = Date.now() - maxAgeDays * 24 * 60 * 60 * 1000;
  let cleaned = 0;

  for (const [jobId, job] of jobs.entries()) {
    if (job.status === "completed" || job.status === "failed" || job.status === "cancelled") {
      const jobDate = new Date(job.completedAt || job.createdAt).getTime();
      if (jobDate < cutoff) {
        jobs.delete(jobId);
        cleaned++;
      }
    }
  }

  return cleaned;
}

/**
 * Export job data (for localStorage persistence on client)
 */
export function exportJobsForClient(): RenderJob[] {
  return getAllRenderJobs().map((job) => ({
    ...job,
    // Don't include full config in client export to save space
    config: undefined as unknown as VideoConfig,
  }));
}
