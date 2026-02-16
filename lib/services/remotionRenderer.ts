// Remotion Renderer Service
// This service provides the interface for actual Remotion video rendering
// In development, it simulates rendering. In production, integrate with Remotion Lambda or a render farm.

import { VideoConfig, ASPECT_RATIOS } from "../types/video-config";
import { calculateTotalDuration } from "../utils/timing";
import {
  RenderOptions,
  RENDER_QUALITY_CONFIGS,
} from "../types/render";

// Render progress callback type
export type RenderProgressCallback = (
  progress: number,
  currentFrame: number,
  totalFrames: number
) => void;

// Render result type
export interface RenderResult {
  success: boolean;
  outputPath?: string;
  outputUrl?: string;
  outputSize?: number;
  renderTime?: number;
  error?: string;
}

/**
 * Generate the Remotion CLI command for local rendering
 */
export function generateRenderCommand(
  config: VideoConfig,
  options: RenderOptions,
  outputPath: string = "output.mp4"
): string {
  const qualityConfig = RENDER_QUALITY_CONFIGS[options.quality];

  // Base command
  let command = `npx remotion render src/index.ts VideoAd "${outputPath}"`;

  // Add props
  const propsJson = JSON.stringify({ config });
  command += ` --props='${propsJson.replace(/'/g, "\\'")}'`;

  // Add quality settings
  command += ` --crf=${qualityConfig.crf}`;

  // Add scale if not 1
  if (qualityConfig.scale && qualityConfig.scale !== 1) {
    command += ` --scale=${qualityConfig.scale}`;
  }

  // Add bitrate if specified
  if (qualityConfig.bitrate) {
    command += ` --video-bitrate=${qualityConfig.bitrate}`;
  }

  // Add codec based on format
  switch (options.format) {
    case "webm":
      command += ` --codec=vp8`;
      break;
    case "gif":
      command += ` --codec=gif`;
      if (options.everyNthFrame) {
        command += ` --every-nth-frame=${options.everyNthFrame}`;
      }
      break;
    default:
      command += ` --codec=h264`;
  }

  // Add muted flag
  if (options.muted) {
    command += ` --muted`;
  }

  // Add audio bitrate
  if (!options.muted && options.audioBitrate) {
    command += ` --audio-bitrate=${options.audioBitrate}`;
  }

  // Add concurrency
  if (options.concurrency) {
    command += ` --concurrency=${options.concurrency}`;
  }

  return command;
}

/**
 * Generate the Remotion Lambda deployment command
 */
export function generateLambdaCommand(
  config: VideoConfig,
  options: RenderOptions
): string {
  const propsJson = JSON.stringify({ config });

  return `npx remotion lambda render \\
  --region=us-east-1 \\
  --function-name=remotion-render \\
  VideoAd \\
  --props='${propsJson.replace(/'/g, "\\'")}'`;
}

/**
 * Calculate estimated file size based on duration and quality
 */
export function estimateOutputSize(
  config: VideoConfig,
  options: RenderOptions
): number {
  const duration = calculateTotalDuration(config) / 30; // seconds
  const aspectRatio = ASPECT_RATIOS[config.format.aspectRatio];
  const pixels = aspectRatio.width * aspectRatio.height;

  // Base bitrate estimation (Mbps)
  let bitrate: number;
  switch (options.quality) {
    case "draft":
      bitrate = 2;
      break;
    case "standard":
      bitrate = 5;
      break;
    case "high":
      bitrate = 10;
      break;
    case "ultra":
      bitrate = 20;
      break;
    default:
      bitrate = 5;
  }

  // Adjust for resolution
  const pixelFactor = pixels / (1920 * 1080);
  bitrate *= Math.sqrt(pixelFactor);

  // Adjust for format
  switch (options.format) {
    case "webm":
      bitrate *= 0.8; // VP8/VP9 is more efficient
      break;
    case "gif":
      bitrate *= 2; // GIFs are larger
      break;
  }

  // Calculate size in bytes
  const sizeMB = (bitrate * duration) / 8;
  return Math.round(sizeMB * 1024 * 1024);
}

/**
 * Validate configuration before rendering
 */
export function validateRenderConfig(config: VideoConfig): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Check required fields
  if (!config.format?.aspectRatio) {
    errors.push("Missing aspect ratio");
  }

  if (!config.timing) {
    errors.push("Missing timing configuration");
  }

  // Check at least one scene is enabled
  if (config.timing) {
    const enabledScenes = [
      config.timing.scene1Enabled,
      config.timing.scene2Enabled,
      config.timing.scene3Enabled,
    ].filter(Boolean).length;

    if (enabledScenes === 0) {
      errors.push("At least one scene must be enabled");
    }
  }

  // Check text content
  if (!config.text?.headline) {
    errors.push("Headline text is required");
  }

  if (!config.text?.brandName) {
    errors.push("Brand name is required");
  }

  // Check colors are valid hex
  const colorFields = [
    "primaryBlue",
    "accentGold",
    "backgroundDark",
    "backgroundLight",
    "textColor",
  ] as const;

  for (const field of colorFields) {
    const color = config.colors?.[field];
    if (color && !/^#[0-9A-Fa-f]{6}$/.test(color)) {
      errors.push(`Invalid color format for ${field}: ${color}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Create a render job preview with metadata
 */
export function createRenderPreview(
  config: VideoConfig,
  options: RenderOptions
): {
  duration: number;
  durationFormatted: string;
  resolution: string;
  aspectRatio: string;
  estimatedSize: string;
  format: string;
  quality: string;
  scenes: { name: string; enabled: boolean; duration: number }[];
} {
  const aspectRatioConfig = ASPECT_RATIOS[config.format.aspectRatio];
  const totalFrames = calculateTotalDuration(config);
  const duration = totalFrames / 30;
  const estimatedBytes = estimateOutputSize(config, options);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return {
    duration: totalFrames,
    durationFormatted: `${duration.toFixed(1)}s`,
    resolution: `${aspectRatioConfig.width}×${aspectRatioConfig.height}`,
    aspectRatio: `${aspectRatioConfig.ratio} (${aspectRatioConfig.label})`,
    estimatedSize: formatSize(estimatedBytes),
    format: options.format.toUpperCase(),
    quality: RENDER_QUALITY_CONFIGS[options.quality].label,
    scenes: [
      {
        name: "Scene 1 - Hook",
        enabled: config.timing.scene1Enabled,
        duration: config.timing.scene1Duration,
      },
      {
        name: "Scene 2 - Solution",
        enabled: config.timing.scene2Enabled,
        duration: config.timing.scene2Duration,
      },
      {
        name: "Scene 3 - Brand",
        enabled: config.timing.scene3Enabled,
        duration: config.timing.scene3Duration,
      },
    ],
  };
}

/**
 * Check if Remotion Lambda is configured
 */
export function isLambdaConfigured(): boolean {
  // Check for environment variables
  return !!(
    process.env.AWS_ACCESS_KEY_ID &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    process.env.REMOTION_AWS_REGION
  );
}

/**
 * Get rendering instructions based on available infrastructure
 */
export function getRenderInstructions(): {
  method: "local" | "lambda" | "docker";
  description: string;
  command: string;
  prerequisites: string[];
} {
  if (isLambdaConfigured()) {
    return {
      method: "lambda",
      description: "Render using AWS Lambda (fastest for cloud deployment)",
      command: "npx remotion lambda render ...",
      prerequisites: [
        "AWS credentials configured",
        "Remotion Lambda function deployed",
        "S3 bucket configured",
      ],
    };
  }

  return {
    method: "local",
    description: "Render locally using Remotion CLI",
    command: "npx remotion render src/index.ts VideoAd output.mp4",
    prerequisites: [
      "Node.js 18+ installed",
      "Chrome/Chromium available",
      "Sufficient disk space for output",
    ],
  };
}
