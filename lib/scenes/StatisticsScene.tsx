import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const StatisticsScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const statsConfig = sceneConfig.statistics || {
    stats: [
      { value: 1000, label: "Customers", suffix: "+" },
      { value: 99, label: "Satisfaction", suffix: "%" },
      { value: 24, label: "Support", suffix: "/7" },
    ],
    layout: "row",
    animateNumbers: true,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  const isGrid = statsConfig.layout === "grid";

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden p-12"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Optional Headline */}
      {sceneConfig.headline && (
        <div
          style={{
            marginBottom: "3rem",
            opacity: spring({ frame, fps, config: { damping: 15 } }) * exitProgress,
            fontFamily: config.typography.headlineFont,
            fontWeight: config.typography.headlineFontWeight,
            fontSize: "3rem",
            color: textColor,
            textAlign: "center",
          }}
        >
          {sceneConfig.headline}
        </div>
      )}

      {/* Statistics Grid/Row */}
      <div
        className={`${isGrid ? "grid grid-cols-2 gap-12" : "flex gap-16"}`}
        style={{
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {statsConfig.stats.map((stat, i) => {
          const staggerDelay = i * 15;

          // Entrance animation for this stat
          const statProgress = spring({
            frame: frame - staggerDelay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          // Animated number value
          const numberProgress = statsConfig.animateNumbers
            ? interpolate(
                frame,
                [staggerDelay + 10, staggerDelay + 50],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            : 1;

          const displayValue = Math.round(stat.value * numberProgress);

          const statColor = stat.color || accentColor;

          return (
            <div
              key={i}
              className="flex flex-col items-center"
              style={{
                opacity: Math.max(0, statProgress) * exitProgress,
                transform: `translateY(${interpolate(Math.max(0, statProgress), [0, 1], [30, 0])}px)`,
              }}
            >
              {/* Value with prefix/suffix */}
              <div
                className="flex items-baseline"
                style={{
                  gap: "0.25rem",
                }}
              >
                {stat.prefix && (
                  <span
                    style={{
                      fontFamily: config.typography.headlineFont,
                      fontSize: "2.5rem",
                      color: statColor,
                    }}
                  >
                    {stat.prefix}
                  </span>
                )}
                <span
                  style={{
                    fontFamily: config.typography.brandFont,
                    fontWeight: config.typography.brandFontWeight,
                    fontSize: "5rem",
                    color: textColor,
                    lineHeight: 1,
                  }}
                >
                  {displayValue.toLocaleString()}
                </span>
                {stat.suffix && (
                  <span
                    style={{
                      fontFamily: config.typography.headlineFont,
                      fontSize: "2.5rem",
                      color: statColor,
                    }}
                  >
                    {stat.suffix}
                  </span>
                )}
              </div>

              {/* Label */}
              <div
                style={{
                  marginTop: "0.75rem",
                  fontFamily: config.typography.bodyFont,
                  fontSize: "1.25rem",
                  color: `${textColor}80`,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {stat.label}
              </div>

              {/* Decorative underline */}
              <div
                style={{
                  marginTop: "0.75rem",
                  width: interpolate(Math.max(0, statProgress), [0, 1], [0, 60]),
                  height: 3,
                  backgroundColor: statColor,
                  opacity: 0.5,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Subheadline */}
      {sceneConfig.subheadline && (
        <div
          style={{
            marginTop: "3rem",
            opacity: spring({ frame: frame - 60, fps, config: { damping: 12 } }) * exitProgress,
            fontFamily: config.typography.bodyFont,
            fontSize: "1.5rem",
            color: `${textColor}70`,
            textAlign: "center",
          }}
        >
          {sceneConfig.subheadline}
        </div>
      )}
    </div>
  );
};
