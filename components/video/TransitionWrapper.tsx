import React from "react";
import { useCurrentFrame } from "remotion";
import { getTransitionStyle, TRANSITION_DURATION, type TransitionType } from "../../lib/utils/transitions";

interface TransitionWrapperProps {
  children: React.ReactNode;
  transitionIn?: TransitionType;
  transitionOut?: TransitionType;
  sceneDuration: number;
}

export const TransitionWrapper: React.FC<TransitionWrapperProps> = ({
  children,
  transitionIn = "none",
  transitionOut = "none",
  sceneDuration,
}) => {
  const frame = useCurrentFrame();

  // Calculate transition progress
  const transitionInProgress = transitionIn !== "none"
    ? Math.min(frame / TRANSITION_DURATION, 1)
    : 1;

  const transitionOutProgress = transitionOut !== "none" && frame > sceneDuration - TRANSITION_DURATION
    ? Math.max((sceneDuration - frame) / TRANSITION_DURATION, 0)
    : 1;

  // Combine transition styles
  const inStyle = getTransitionStyle(transitionIn, "in", transitionInProgress);
  const outStyle = getTransitionStyle(transitionOut, "out", transitionOutProgress);

  // Merge styles (transition out takes precedence near the end)
  const combinedStyle: React.CSSProperties = {
    ...inStyle,
    ...(transitionOutProgress < 1 ? outStyle : {}),
  };

  return (
    <div style={{ width: "100%", height: "100%", ...combinedStyle }}>
      {children}
    </div>
  );
};
