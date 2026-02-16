import { AnimationStyle, ANIMATION_STYLES } from "../types/video-config";

export interface SpringConfig {
  damping: number;
  stiffness: number;
  mass: number;
}

/**
 * Get spring configuration for an animation style
 */
export function getSpringConfig(style: AnimationStyle, speedMultiplier: number = 1): SpringConfig {
  const styleConfig = ANIMATION_STYLES[style];

  return {
    damping: styleConfig.springDamping / speedMultiplier,
    stiffness: styleConfig.springStiffness,
    mass: styleConfig.springMass,
  };
}
