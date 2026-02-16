import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const ProductShowcaseScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showcaseConfig = sceneConfig.productShowcase || {
    showGlow: true,
    floatEffect: true,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const glowColor = showcaseConfig.glowColor || config.colors.accentGold;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;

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

  // Float effect
  const floatY = showcaseConfig.floatEffect
    ? Math.sin(frame * 0.1) * 10
    : 0;

  // Rotation effect
  const rotation = showcaseConfig.rotation
    ? interpolate(frame, [0, durationInFrames], [0, 360])
    : 0;

  // Glow pulse
  const glowIntensity = showcaseConfig.showGlow
    ? 0.5 + Math.sin(frame * 0.15) * 0.3
    : 0;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Feature items animation
  const renderFeatures = () => {
    if (!showcaseConfig.features || showcaseConfig.features.length === 0) return null;

    return (
      <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-8">
        {showcaseConfig.features.map((feature, i) => {
          const featureProgress = spring({
            frame: frame - 30 - i * 10,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          return (
            <div
              key={i}
              style={{
                opacity: Math.max(0, featureProgress) * exitProgress,
                transform: `translateY(${interpolate(Math.max(0, featureProgress), [0, 1], [20, 0])}px)`,
                backgroundColor: `${primaryColor}20`,
                padding: "0.75rem 1.5rem",
                borderRadius: "2rem",
                border: `2px solid ${primaryColor}40`,
              }}
            >
              <span
                style={{
                  color: textColor,
                  fontFamily: config.typography.bodyFont,
                  fontSize: "1.25rem",
                }}
              >
                {feature}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Glow effect behind product */}
      {showcaseConfig.showGlow && (
        <div
          className="absolute"
          style={{
            width: 400,
            height: 400,
            background: `radial-gradient(circle, ${glowColor}${Math.floor(glowIntensity * 60).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
            transform: `translate(0, ${floatY}px)`,
            opacity: entranceProgress * exitProgress,
          }}
        />
      )}

      {/* Product Image/Placeholder */}
      <div
        style={{
          opacity: entranceProgress * exitProgress,
          transform: `scale(${interpolate(entranceProgress, [0, 1], [0.5, 1])}) translateY(${floatY}px) rotate(${rotation}deg)`,
        }}
      >
        {showcaseConfig.productImage ? (
          <img
            src={showcaseConfig.productImage}
            alt={showcaseConfig.productName || "Product"}
            style={{
              maxWidth: 350,
              maxHeight: 350,
              objectFit: "contain",
              filter: showcaseConfig.showGlow ? `drop-shadow(0 0 30px ${glowColor}80)` : undefined,
            }}
          />
        ) : (
          <div
            style={{
              width: 300,
              height: 300,
              backgroundColor: primaryColor,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: showcaseConfig.showGlow ? `0 0 60px ${glowColor}80` : undefined,
            }}
          >
            <svg width="150" height="150" viewBox="0 0 24 24" fill="none">
              <path
                d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Product Name */}
      {showcaseConfig.productName && (
        <div
          style={{
            marginTop: "2rem",
            opacity: spring({
              frame: frame - 15,
              fps,
              config: { damping: 12 },
            }) * exitProgress,
            fontFamily: config.typography.brandFont,
            fontWeight: config.typography.brandFontWeight,
            fontSize: "3rem",
            color: textColor,
          }}
        >
          {showcaseConfig.productName}
        </div>
      )}

      {/* Product Tagline */}
      {showcaseConfig.productTagline && (
        <div
          style={{
            marginTop: "1rem",
            opacity: spring({
              frame: frame - 25,
              fps,
              config: { damping: 12 },
            }) * exitProgress,
            fontFamily: config.typography.bodyFont,
            fontSize: "1.5rem",
            color: `${textColor}99`,
          }}
        >
          {showcaseConfig.productTagline}
        </div>
      )}

      {/* Features */}
      {renderFeatures()}
    </div>
  );
};
