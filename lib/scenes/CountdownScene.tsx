import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const CountdownScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countConfig = sceneConfig.countdown || {
    startNumber: 0,
    endNumber: 100,
    format: "number",
    countDirection: "up",
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;

  // Calculate current value
  const startNum = countConfig.startNumber ?? 0;
  const endNum = countConfig.endNumber ?? 100;
  const isCountingUp = countConfig.countDirection === "up";

  const countProgress = interpolate(
    frame,
    [15, durationInFrames - 30],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const currentValue = isCountingUp
    ? Math.round(startNum + (endNum - startNum) * countProgress)
    : Math.round(startNum - (startNum - endNum) * countProgress);

  // Format the number
  const formatValue = (val: number): string => {
    switch (countConfig.format) {
      case "percentage":
        return `${val}%`;
      case "currency":
        return `$${val.toLocaleString()}`;
      case "timer": {
        const minutes = Math.floor(val / 60);
        const seconds = val % 60;
        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
      }
      default:
        return val.toLocaleString();
    }
  };

  // Entrance animation
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  // Number scale pulse
  const numberPulse = 1 + Math.sin(frame * 0.3) * 0.02;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Progress bar width
  const progressWidth = countConfig.showProgress
    ? interpolate(countProgress, [0, 1], [0, 100])
    : 0;

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Headline */}
      {sceneConfig.headline && (
        <div
          style={{
            marginBottom: "2rem",
            opacity: entranceProgress * exitProgress,
            fontFamily: config.typography.headlineFont,
            fontSize: "2rem",
            color: `${textColor}99`,
          }}
        >
          {sceneConfig.headline}
        </div>
      )}

      {/* Main Number Display */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "0.5rem",
          opacity: entranceProgress * exitProgress,
          transform: `scale(${interpolate(entranceProgress, [0, 1], [0.5, 1]) * numberPulse})`,
        }}
      >
        {/* Prefix */}
        {countConfig.prefix && (
          <span
            style={{
              fontFamily: config.typography.headlineFont,
              fontSize: "4rem",
              color: accentColor,
            }}
          >
            {countConfig.prefix}
          </span>
        )}

        {/* Number */}
        <span
          style={{
            fontFamily: config.typography.brandFont,
            fontWeight: config.typography.brandFontWeight,
            fontSize: "10rem",
            color: textColor,
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {formatValue(currentValue)}
        </span>

        {/* Suffix */}
        {countConfig.suffix && (
          <span
            style={{
              fontFamily: config.typography.headlineFont,
              fontSize: "4rem",
              color: accentColor,
            }}
          >
            {countConfig.suffix}
          </span>
        )}
      </div>

      {/* Progress Bar */}
      {countConfig.showProgress && (
        <div
          style={{
            marginTop: "3rem",
            width: "60%",
            height: 12,
            backgroundColor: `${primaryColor}30`,
            borderRadius: 6,
            overflow: "hidden",
            opacity: entranceProgress * exitProgress,
          }}
        >
          <div
            style={{
              width: `${progressWidth}%`,
              height: "100%",
              backgroundColor: primaryColor,
              borderRadius: 6,
              transition: "width 0.1s ease-out",
            }}
          />
        </div>
      )}

      {/* Subheadline */}
      {sceneConfig.subheadline && (
        <div
          style={{
            marginTop: "2rem",
            opacity: spring({
              frame: frame - 20,
              fps,
              config: { damping: 12 },
            }) * exitProgress,
            fontFamily: config.typography.bodyFont,
            fontSize: "1.5rem",
            color: `${textColor}80`,
          }}
        >
          {sceneConfig.subheadline}
        </div>
      )}
    </div>
  );
};
