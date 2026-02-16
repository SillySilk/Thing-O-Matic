import { useCurrentFrame } from "remotion";

export type TransitionType = "fade" | "slide" | "zoom" | "none";

export function getTransitionStyle(
  type: TransitionType,
  direction: "in" | "out",
  progress: number
): React.CSSProperties {
  if (type === "none") {
    return {};
  }

  const isOut = direction === "out";
  const effectiveProgress = isOut ? 1 - progress : progress;

  switch (type) {
    case "fade":
      return {
        opacity: effectiveProgress,
      };

    case "slide": {
      const slideDistance = isOut ? -100 : 100;
      return {
        opacity: effectiveProgress,
        transform: `translateX(${(1 - effectiveProgress) * slideDistance}%)`,
      };
    }

    case "zoom": {
      const scale = 0.8 + effectiveProgress * 0.2;
      return {
        opacity: effectiveProgress,
        transform: `scale(${scale})`,
      };
    }

    default:
      return {};
  }
}

export function useTransitionProgress(
  durationInFrames: number,
  direction: "in" | "out"
): number {
  const frame = useCurrentFrame();

  if (direction === "in") {
    // Transition in: 0 to 1 over first durationInFrames
    return Math.min(frame / durationInFrames, 1);
  } else {
    // Transition out: stays at 1, not used for exit transitions
    return 1;
  }
}

export const TRANSITION_DURATION = 15; // frames (0.5 seconds at 30fps)
