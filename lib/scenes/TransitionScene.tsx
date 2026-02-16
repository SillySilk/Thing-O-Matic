import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { BaseSceneProps } from "./index";

export const TransitionScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const transitionConfig = sceneConfig.transition || {
    style: "wipe",
    direction: "right",
  };

  const transitionColor = transitionConfig.color || config.colors.primaryBlue;

  const progress = interpolate(
    frame,
    [0, durationInFrames / 2, durationInFrames],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderTransition = () => {
    switch (transitionConfig.style) {
      case "wipe": {
        let clipPath: string;
        switch (transitionConfig.direction) {
          case "left":
            clipPath = `inset(0 ${progress * 100}% 0 0)`;
            break;
          case "up":
            clipPath = `inset(0 0 ${progress * 100}% 0)`;
            break;
          case "down":
            clipPath = `inset(${progress * 100}% 0 0 0)`;
            break;
          case "right":
          default:
            clipPath = `inset(0 0 0 ${(1 - progress) * 100}%)`;
            break;
        }

        return (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: transitionColor,
              clipPath,
            }}
          />
        );
      }

      case "fade": {
        return (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: transitionColor,
              opacity: progress,
            }}
          />
        );
      }

      case "zoom": {
        const scale = interpolate(progress, [0, 0.5, 1], [0, 1.5, 0]);
        return (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "transparent" }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                backgroundColor: transitionColor,
                transform: `scale(${scale * 20})`,
                opacity: progress < 0.5 ? progress * 2 : (1 - progress) * 2,
              }}
            />
          </div>
        );
      }

      case "rotate": {
        const rotation = interpolate(progress, [0, 1], [0, 360]);
        const scale = interpolate(progress, [0, 0.5, 1], [0, 1.5, 0]);
        return (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "transparent" }}
          >
            <div
              style={{
                width: "150%",
                height: "150%",
                backgroundColor: transitionColor,
                transform: `rotate(${rotation}deg) scale(${scale})`,
                transformOrigin: "center",
              }}
            />
          </div>
        );
      }

      case "blinds": {
        const blindCount = 10;
        return (
          <div className="absolute inset-0 flex" style={{ flexDirection: transitionConfig.direction === "up" || transitionConfig.direction === "down" ? "column" : "row" }}>
            {Array.from({ length: blindCount }).map((_, i) => {
              const blindProgress = interpolate(
                frame,
                [i * 2, i * 2 + durationInFrames / 2, durationInFrames - i * 2],
                [0, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );

              const isVertical = transitionConfig.direction === "up" || transitionConfig.direction === "down";

              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    backgroundColor: transitionColor,
                    transform: isVertical
                      ? `scaleY(${blindProgress})`
                      : `scaleX(${blindProgress})`,
                    transformOrigin: transitionConfig.direction === "down" || transitionConfig.direction === "right" ? "top" : "bottom",
                  }}
                />
              );
            })}
          </div>
        );
      }

      case "pixelate": {
        const pixelSize = interpolate(progress, [0, 0.5, 1], [1, 50, 1]);
        return (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: transitionColor,
              opacity: progress,
              filter: `blur(${pixelSize}px)`,
            }}
          />
        );
      }

      default:
        return (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: transitionColor,
              opacity: progress,
            }}
          />
        );
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      {renderTransition()}
    </div>
  );
};
