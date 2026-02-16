import { interpolate, spring } from "remotion";
import { TextAnimationType, TextAnimation } from "../types/video-config";

export interface AnimationResult {
  opacity: number;
  transform: string;
  filter?: string;
}

/**
 * Calculate animation styles for text based on animation type
 */
export function getTextAnimationStyle(
  animationType: TextAnimationType,
  progress: number, // 0 to 1
  direction: "in" | "out" = "in"
): AnimationResult {
  // Reverse progress for exit animations
  const p = direction === "out" ? 1 - progress : progress;

  switch (animationType) {
    case "none":
      return { opacity: 1, transform: "none" };

    case "fade":
      return {
        opacity: p,
        transform: "none",
      };

    case "slideUp":
      return {
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px)`,
      };

    case "slideDown":
      return {
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [-50, 0])}px)`,
      };

    case "slideLeft":
      return {
        opacity: p,
        transform: `translateX(${interpolate(p, [0, 1], [50, 0])}px)`,
      };

    case "slideRight":
      return {
        opacity: p,
        transform: `translateX(${interpolate(p, [0, 1], [-50, 0])}px)`,
      };

    case "scale":
      return {
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.5, 1])})`,
      };

    case "scaleUp":
      return {
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0, 1])})`,
      };

    case "scaleDown":
      return {
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [1.5, 1])})`,
      };

    case "rotate":
      return {
        opacity: p,
        transform: `rotate(${interpolate(p, [0, 1], [-180, 0])}deg) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
      };

    case "flip":
      return {
        opacity: interpolate(p, [0, 0.5, 1], [0, 1, 1]),
        transform: `perspective(500px) rotateY(${interpolate(p, [0, 1], [90, 0])}deg)`,
      };

    case "blur":
      return {
        opacity: p,
        transform: "none",
        filter: `blur(${interpolate(p, [0, 1], [10, 0])}px)`,
      };

    case "bounce": {
      // Create a bounce effect using overshoot
      const bounceScale = interpolate(
        p,
        [0, 0.6, 0.8, 1],
        [0, 1.2, 0.9, 1],
        { extrapolateRight: "clamp" }
      );
      return {
        opacity: Math.min(p * 2, 1),
        transform: `scale(${bounceScale})`,
      };
    }

    case "elastic": {
      // Elastic overshoot effect
      const elasticScale = interpolate(
        p,
        [0, 0.5, 0.7, 0.85, 1],
        [0, 1.3, 0.85, 1.1, 1],
        { extrapolateRight: "clamp" }
      );
      return {
        opacity: Math.min(p * 2, 1),
        transform: `scale(${elasticScale})`,
      };
    }

    case "typewriter":
    case "letterByLetter":
    case "wordByWord":
      // These are handled at the component level with stagger
      return {
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [5, 0])}px)`,
      };

    default:
      return { opacity: 1, transform: "none" };
  }
}

/**
 * Calculate progress for an animation based on current frame
 */
export function calculateAnimationProgress(
  frame: number,
  _fps: number,
  animation: TextAnimation,
  sceneDuration: number,
  isEntrance: boolean = true
): number {
  if (isEntrance) {
    // Entrance animation at the start of the scene
    const entranceFrames = animation.entranceDuration;
    if (frame >= entranceFrames) return 1;
    return Math.min(frame / entranceFrames, 1);
  } else {
    // Exit animation at the end of the scene
    const exitStart = sceneDuration - animation.exitDuration;
    if (frame < exitStart) return 1;
    return 1 - Math.min((frame - exitStart) / animation.exitDuration, 1);
  }
}

/**
 * Spring-based animation progress for smoother animations
 */
export function springAnimationProgress(
  frame: number,
  fps: number,
  delay: number = 0,
  config: { damping?: number; stiffness?: number; mass?: number } = {}
): number {
  const {
    damping = 15,
    stiffness = 100,
    mass = 1,
  } = config;

  if (frame < delay) return 0;

  return spring({
    frame: frame - delay,
    fps,
    config: {
      damping,
      stiffness,
      mass,
    },
  });
}

/**
 * Get animation for individual characters (for typewriter/letter effects)
 */
export function getCharacterAnimationDelay(
  charIndex: number,
  totalChars: number,
  stagger: number
): number {
  return charIndex * stagger;
}

/**
 * Get animation for individual words (for word-by-word effect)
 */
export function getWordAnimationDelay(
  wordIndex: number,
  totalWords: number,
  stagger: number
): number {
  return wordIndex * stagger;
}

/**
 * Combine entrance and exit animations
 */
export function getCombinedAnimationStyle(
  frame: number,
  sceneDuration: number,
  animation: TextAnimation
): AnimationResult {
  const entranceProgress = calculateAnimationProgress(
    frame,
    30,
    animation,
    sceneDuration,
    true
  );

  const exitProgress = calculateAnimationProgress(
    frame,
    30,
    animation,
    sceneDuration,
    false
  );

  // Get entrance style
  const entranceStyle = getTextAnimationStyle(animation.entrance, entranceProgress, "in");

  // Get exit style
  const exitStyle = getTextAnimationStyle(animation.exit, exitProgress, "out");

  // Combine - use entrance during entrance phase, exit during exit phase
  const exitStart = sceneDuration - animation.exitDuration;

  if (frame < animation.entranceDuration) {
    return entranceStyle;
  } else if (frame >= exitStart && animation.exit !== "none") {
    // Blend exit opacity with current state
    return {
      opacity: exitProgress,
      transform: exitStyle.transform,
      filter: exitStyle.filter,
    };
  }

  return { opacity: 1, transform: "none" };
}

/**
 * Animation presets for quick selection
 */
export const ANIMATION_PRESETS = {
  subtle: {
    entrance: "fade" as TextAnimationType,
    exit: "fade" as TextAnimationType,
    entranceDuration: 20,
    exitDuration: 15,
    stagger: 0,
  },
  dynamic: {
    entrance: "bounce" as TextAnimationType,
    exit: "scale" as TextAnimationType,
    entranceDuration: 15,
    exitDuration: 10,
    stagger: 0,
  },
  elegant: {
    entrance: "slideUp" as TextAnimationType,
    exit: "fade" as TextAnimationType,
    entranceDuration: 25,
    exitDuration: 20,
    stagger: 0,
  },
  dramatic: {
    entrance: "scaleUp" as TextAnimationType,
    exit: "blur" as TextAnimationType,
    entranceDuration: 20,
    exitDuration: 15,
    stagger: 0,
  },
  playful: {
    entrance: "elastic" as TextAnimationType,
    exit: "scaleDown" as TextAnimationType,
    entranceDuration: 20,
    exitDuration: 12,
    stagger: 0,
  },
  cinematic: {
    entrance: "blur" as TextAnimationType,
    exit: "fade" as TextAnimationType,
    entranceDuration: 30,
    exitDuration: 25,
    stagger: 0,
  },
};
