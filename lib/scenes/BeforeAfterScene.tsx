import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const BeforeAfterScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const baConfig = sceneConfig.beforeAfter || {
    beforeLabel: "Before",
    afterLabel: "After",
    transitionStyle: "slider",
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;

  // Main transition progress
  const transitionStart = 30;
  const transitionEnd = durationInFrames - 30;
  const revealProgress = interpolate(
    frame,
    [transitionStart, transitionEnd],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Entrance animation
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Exit animation
  const exitStart = durationInFrames - 20;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  const renderComparison = () => {
    switch (baConfig.transitionStyle) {
      case "slider": {
        const sliderPos = interpolate(revealProgress, [0, 1], [10, 90]);
        return (
          <div
            className="relative w-full h-full"
            style={{ maxWidth: 800, maxHeight: 500 }}
          >
            {/* Before Image */}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `${primaryColor}40`,
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              {baConfig.beforeImage ? (
                <img
                  src={baConfig.beforeImage}
                  alt="Before"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span style={{ color: textColor, fontSize: "2rem" }}>Before</span>
                </div>
              )}
            </div>

            {/* After Image */}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `${accentColor}40`,
                clipPath: `inset(0 0 0 ${sliderPos}%)`,
              }}
            >
              {baConfig.afterImage ? (
                <img
                  src={baConfig.afterImage}
                  alt="After"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span style={{ color: textColor, fontSize: "2rem" }}>After</span>
                </div>
              )}
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 flex flex-col items-center"
              style={{
                left: `${sliderPos}%`,
                transform: "translateX(-50%)",
              }}
            >
              <div
                style={{
                  width: 4,
                  height: "100%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M8 4l-6 8 6 8M16 4l6 8-6 8" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        );
      }

      case "fade": {
        return (
          <div className="relative w-full h-full" style={{ maxWidth: 800, maxHeight: 500 }}>
            {/* Before */}
            <div
              className="absolute inset-0"
              style={{
                opacity: 1 - revealProgress,
                backgroundColor: `${primaryColor}40`,
              }}
            >
              {baConfig.beforeImage ? (
                <img src={baConfig.beforeImage} alt="Before" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span style={{ color: textColor, fontSize: "2rem" }}>Before</span>
                </div>
              )}
            </div>
            {/* After */}
            <div
              className="absolute inset-0"
              style={{
                opacity: revealProgress,
                backgroundColor: `${accentColor}40`,
              }}
            >
              {baConfig.afterImage ? (
                <img src={baConfig.afterImage} alt="After" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span style={{ color: textColor, fontSize: "2rem" }}>After</span>
                </div>
              )}
            </div>
          </div>
        );
      }

      case "flip": {
        const rotation = interpolate(revealProgress, [0, 1], [0, 180]);
        return (
          <div className="relative" style={{ width: 600, height: 400, perspective: 1000 }}>
            <div
              style={{
                width: "100%",
                height: "100%",
                transformStyle: "preserve-3d",
                transform: `rotateY(${rotation}deg)`,
              }}
            >
              {/* Before (front) */}
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  backgroundColor: `${primaryColor}40`,
                }}
              >
                {baConfig.beforeImage ? (
                  <img src={baConfig.beforeImage} alt="Before" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span style={{ color: textColor, fontSize: "2rem" }}>Before</span>
                  </div>
                )}
              </div>
              {/* After (back) */}
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundColor: `${accentColor}40`,
                }}
              >
                {baConfig.afterImage ? (
                  <img src={baConfig.afterImage} alt="After" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span style={{ color: textColor, fontSize: "2rem" }}>After</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }

      case "split":
      default: {
        return (
          <div className="flex gap-8" style={{ maxWidth: 900 }}>
            {/* Before */}
            <div
              className="flex-1"
              style={{
                opacity: entranceProgress * exitProgress,
                transform: `translateX(${interpolate(entranceProgress, [0, 1], [-50, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4/3",
                  backgroundColor: `${primaryColor}40`,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                {baConfig.beforeImage ? (
                  <img src={baConfig.beforeImage} alt="Before" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span style={{ color: textColor, fontSize: "1.5rem" }}>Before</span>
                  </div>
                )}
              </div>
              <div
                style={{
                  marginTop: "1rem",
                  textAlign: "center",
                  fontFamily: config.typography.bodyFont,
                  fontSize: "1.25rem",
                  color: textColor,
                }}
              >
                {baConfig.beforeLabel}
              </div>
            </div>

            {/* Arrow */}
            <div
              className="flex items-center"
              style={{
                opacity: spring({ frame: frame - 20, fps, config: { damping: 12 } }) * exitProgress,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* After */}
            <div
              className="flex-1"
              style={{
                opacity: spring({ frame: frame - 15, fps, config: { damping: 12 } }) * exitProgress,
                transform: `translateX(${interpolate(spring({ frame: frame - 15, fps, config: { damping: 12 } }), [0, 1], [50, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4/3",
                  backgroundColor: `${accentColor}40`,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                {baConfig.afterImage ? (
                  <img src={baConfig.afterImage} alt="After" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span style={{ color: textColor, fontSize: "1.5rem" }}>After</span>
                  </div>
                )}
              </div>
              <div
                style={{
                  marginTop: "1rem",
                  textAlign: "center",
                  fontFamily: config.typography.bodyFont,
                  fontSize: "1.25rem",
                  color: textColor,
                }}
              >
                {baConfig.afterLabel}
              </div>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div
      className="absolute inset-0 flex overflow-hidden p-12"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      <div
        style={{
          opacity: entranceProgress * exitProgress,
          transform: `scale(${interpolate(entranceProgress, [0, 1], [0.9, 1])})`,
        }}
      >
        {renderComparison()}
      </div>
    </div>
  );
};
