import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const FeatureListScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const featureConfig = sceneConfig.featureList || {
    features: [
      { title: "Feature 1" },
      { title: "Feature 2" },
      { title: "Feature 3" },
    ],
    layout: "vertical",
    staggerDelay: 10,
    showCheckmarks: true,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const iconColor = featureConfig.iconColor || config.colors.accentGold;

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  const isGrid = featureConfig.layout === "grid";

  // Headline animation
  const headlineProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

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
            opacity: headlineProgress * exitProgress,
            transform: `translateY(${interpolate(headlineProgress, [0, 1], [-20, 0])}px)`,
            fontFamily: config.typography.headlineFont,
            fontWeight: config.typography.headlineFontWeight,
            fontSize: "3.5rem",
            color: textColor,
            textAlign: "center",
          }}
        >
          {sceneConfig.headline}
        </div>
      )}

      {/* Feature List */}
      <div
        className={`${isGrid ? "grid grid-cols-2 gap-6" : "flex flex-col gap-4"}`}
        style={{
          maxWidth: isGrid ? "800px" : "600px",
          width: "100%",
        }}
      >
        {featureConfig.features.map((feature, i) => {
          const staggerDelay = featureConfig.staggerDelay || 10;
          const itemProgress = spring({
            frame: frame - 15 - i * staggerDelay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          const checkProgress = spring({
            frame: frame - 20 - i * staggerDelay,
            fps,
            config: { damping: 8, stiffness: 200 },
          });

          return (
            <div
              key={i}
              className="flex items-start gap-4"
              style={{
                opacity: Math.max(0, itemProgress) * exitProgress,
                transform: `translateX(${interpolate(Math.max(0, itemProgress), [0, 1], [-30, 0])}px)`,
              }}
            >
              {/* Icon/Checkmark */}
              {featureConfig.showCheckmarks && (
                <div
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: `${iconColor}20`,
                    transform: `scale(${interpolate(Math.max(0, checkProgress), [0, 1], [0, 1])})`,
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={iconColor}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
              )}

              {/* Custom Icon */}
              {feature.icon && !featureConfig.showCheckmarks && (
                <div
                  className="flex-shrink-0 text-3xl"
                  style={{
                    transform: `scale(${interpolate(Math.max(0, checkProgress), [0, 1], [0, 1])})`,
                  }}
                >
                  {feature.icon}
                </div>
              )}

              {/* Text Content */}
              <div className="flex flex-col">
                <div
                  style={{
                    fontFamily: config.typography.bodyFont,
                    fontWeight: config.typography.bodyFontWeight,
                    fontSize: "1.5rem",
                    color: textColor,
                    marginBottom: feature.description ? "0.25rem" : 0,
                  }}
                >
                  {feature.title}
                </div>
                {feature.description && (
                  <div
                    style={{
                      fontFamily: config.typography.bodyFont,
                      fontSize: "1rem",
                      color: `${textColor}80`,
                    }}
                  >
                    {feature.description}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
