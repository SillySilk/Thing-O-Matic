import { VideoConfig } from "../types/video-config";

/**
 * Calculate total duration from enabled scenes only
 */
export function calculateTotalDuration(config: VideoConfig): number {
  let totalDuration = 0;

  if (config.timing.scene1Enabled) {
    totalDuration += config.timing.scene1Duration;
  }

  if (config.timing.scene2Enabled) {
    totalDuration += config.timing.scene2Duration;
  }

  if (config.timing.scene3Enabled) {
    totalDuration += config.timing.scene3Duration;
  }

  // Return at least 1 frame to avoid errors
  return Math.max(totalDuration, 1);
}
