// Render Job Types for Server-Side Video Export

import { VideoConfig, AspectRatio } from "./video-config";

export type RenderStatus =
  | "queued"
  | "processing"
  | "rendering"
  | "encoding"
  | "completed"
  | "failed"
  | "cancelled";

export type OutputFormat = "mp4" | "webm" | "gif";

export type VideoQuality = "draft" | "standard" | "high" | "ultra";

export interface RenderQualityConfig {
  quality: VideoQuality;
  label: string;
  description: string;
  crf: number; // Constant Rate Factor (lower = better quality)
  bitrate?: string;
  scale?: number; // Output scale multiplier
}

export const RENDER_QUALITY_CONFIGS: Record<VideoQuality, RenderQualityConfig> = {
  draft: {
    quality: "draft",
    label: "Draft",
    description: "Fast preview, lower quality",
    crf: 28,
    scale: 0.5,
  },
  standard: {
    quality: "standard",
    label: "Standard",
    description: "Good balance of quality and speed",
    crf: 23,
    scale: 1,
  },
  high: {
    quality: "high",
    label: "High",
    description: "High quality for production",
    crf: 18,
    scale: 1,
  },
  ultra: {
    quality: "ultra",
    label: "Ultra",
    description: "Maximum quality, slower render",
    crf: 15,
    bitrate: "20M",
    scale: 1,
  },
};

export interface RenderOptions {
  format: OutputFormat;
  quality: VideoQuality;
  fps?: number;
  startFrame?: number;
  endFrame?: number;
  // Audio settings
  muted?: boolean;
  audioBitrate?: string;
  // Advanced options
  concurrency?: number;
  everyNthFrame?: number; // For GIFs
}

export interface RenderJob {
  id: string;
  status: RenderStatus;
  config: VideoConfig;
  options: RenderOptions;
  // Progress tracking
  progress: number; // 0-100
  currentFrame?: number;
  totalFrames?: number;
  // Timestamps
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  // Results
  outputUrl?: string;
  outputSize?: number; // in bytes
  renderTime?: number; // in seconds
  // Error handling
  error?: string;
  errorDetails?: string;
  retryCount: number;
  maxRetries: number;
  // Metadata
  userId?: string;
  name?: string;
  aspectRatio: AspectRatio;
  width: number;
  height: number;
  durationInFrames: number;
}

export interface CreateRenderJobRequest {
  config: VideoConfig;
  options?: Partial<RenderOptions>;
  name?: string;
}

export interface CreateRenderJobResponse {
  success: boolean;
  jobId?: string;
  error?: string;
  estimatedTime?: number; // in seconds
  queuePosition?: number;
}

export interface RenderJobStatusResponse {
  success: boolean;
  job?: RenderJob;
  error?: string;
}

export interface RenderJobListResponse {
  success: boolean;
  jobs: RenderJob[];
  total: number;
  error?: string;
}

export interface RenderProgressUpdate {
  jobId: string;
  status: RenderStatus;
  progress: number;
  currentFrame?: number;
  totalFrames?: number;
  estimatedTimeRemaining?: number;
}

// Default render options
export const DEFAULT_RENDER_OPTIONS: RenderOptions = {
  format: "mp4",
  quality: "standard",
  fps: 30,
  muted: false,
  audioBitrate: "192k",
  concurrency: 2,
};

// Helper to estimate render time based on options and duration
export function estimateRenderTime(
  durationInFrames: number,
  options: RenderOptions
): number {
  const fps = options.fps || 30;
  const durationSeconds = durationInFrames / fps;

  // Base time: roughly 2x real-time for standard quality
  let multiplier = 2;

  switch (options.quality) {
    case "draft":
      multiplier = 0.5;
      break;
    case "standard":
      multiplier = 2;
      break;
    case "high":
      multiplier = 4;
      break;
    case "ultra":
      multiplier = 8;
      break;
  }

  // Adjust for format
  if (options.format === "gif") {
    multiplier *= 1.5;
  } else if (options.format === "webm") {
    multiplier *= 1.2;
  }

  return Math.ceil(durationSeconds * multiplier);
}

// Helper to format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// Helper to format render time
export function formatRenderTime(seconds: number): string {
  if (seconds < 60) {
    return `${Math.round(seconds)}s`;
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}m ${secs}s`;
}
