import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";

export const SplitScreenScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitConfig = sceneConfig.splitScreen || {
    layout: "horizontal",
    animateIn: "simultaneous",
  };

  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;
  const textColor = sceneConfig.textColor || config.colors.textColor;

  // Animation timing based on animate style
  const leftDelay = splitConfig.animateIn === "rightFirst" ? 15 : 0;
  const rightDelay = splitConfig.animateIn === "leftFirst" ? 15 : 0;

  const leftProgress = spring({
    frame: frame - leftDelay,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const rightProgress = spring({
    frame: frame - rightDelay,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const isHorizontal = splitConfig.layout === "horizontal";
  const isDiagonal = splitConfig.layout === "diagonal";

  const leftBg = splitConfig.leftContent?.backgroundColor || primaryColor;
  const rightBg = splitConfig.rightContent?.backgroundColor || accentColor;

  // Calculate slide positions based on layout
  const getLeftTransform = () => {
    if (isHorizontal) {
      return `translateX(${interpolate(leftProgress, [0, 1], [-100, 0])}%)`;
    } else if (isDiagonal) {
      return `translateX(${interpolate(leftProgress, [0, 1], [-100, 0])}%) skewX(-10deg)`;
    }
    return `translateY(${interpolate(leftProgress, [0, 1], [-100, 0])}%)`;
  };

  const getRightTransform = () => {
    if (isHorizontal) {
      return `translateX(${interpolate(rightProgress, [0, 1], [100, 0])}%)`;
    } else if (isDiagonal) {
      return `translateX(${interpolate(rightProgress, [0, 1], [100, 0])}%) skewX(-10deg)`;
    }
    return `translateY(${interpolate(rightProgress, [0, 1], [100, 0])}%)`;
  };

  const renderContent = (
    content: typeof splitConfig.leftContent,
    isLeft: boolean
  ) => {
    if (!content) return null;

    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        {content.image ? (
          <img
            src={content.image}
            alt=""
            style={{
              maxWidth: "80%",
              maxHeight: "80%",
              objectFit: "contain",
            }}
          />
        ) : content.text ? (
          <div
            style={{
              fontSize: "2.5rem",
              fontFamily: config.typography.headlineFont,
              fontWeight: config.typography.headlineFontWeight,
              color: textColor,
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            {content.text}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <div
      className="absolute inset-0 flex overflow-hidden"
      style={{
        flexDirection: isHorizontal || isDiagonal ? "row" : "column",
        opacity: exitProgress,
      }}
    >
      {/* Left/Top Panel */}
      <div
        className="relative"
        style={{
          width: isHorizontal || isDiagonal ? "50%" : "100%",
          height: !isHorizontal && !isDiagonal ? "50%" : "100%",
          backgroundColor: leftBg,
          transform: getLeftTransform(),
          overflow: "hidden",
        }}
      >
        {splitConfig.leftContent?.image && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${splitConfig.leftContent.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        {renderContent(splitConfig.leftContent, true)}
      </div>

      {/* Divider */}
      {splitConfig.dividerWidth && splitConfig.dividerWidth > 0 && (
        <div
          style={{
            width: isHorizontal ? splitConfig.dividerWidth : "100%",
            height: isHorizontal ? "100%" : splitConfig.dividerWidth,
            backgroundColor: splitConfig.dividerColor || "#ffffff",
            zIndex: 10,
          }}
        />
      )}

      {/* Right/Bottom Panel */}
      <div
        className="relative"
        style={{
          width: isHorizontal || isDiagonal ? "50%" : "100%",
          height: !isHorizontal && !isDiagonal ? "50%" : "100%",
          backgroundColor: rightBg,
          transform: getRightTransform(),
          overflow: "hidden",
        }}
      >
        {splitConfig.rightContent?.image && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${splitConfig.rightContent.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        {renderContent(splitConfig.rightContent, false)}
      </div>
    </div>
  );
};
