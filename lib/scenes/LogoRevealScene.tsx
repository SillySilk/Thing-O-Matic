import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const LogoRevealScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoConfig = sceneConfig.logoReveal || {
    revealStyle: "scale",
    showTagline: true,
  };

  const backgroundColor = logoConfig.backgroundColor || sceneConfig.backgroundColor || config.colors.backgroundLight;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;

  // Entrance animation
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Get reveal style transform
  const getRevealTransform = () => {
    switch (logoConfig.revealStyle) {
      case "fade":
        return {
          opacity: entranceProgress * exitProgress,
          transform: "scale(1)",
        };

      case "scale":
        return {
          opacity: entranceProgress * exitProgress,
          transform: `scale(${interpolate(entranceProgress, [0, 1], [0.3, 1])})`,
        };

      case "draw": {
        const drawProgress = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: "clamp" });
        return {
          opacity: exitProgress,
          clipPath: `inset(0 ${(1 - drawProgress) * 100}% 0 0)`,
        };
      }

      case "particles": {
        const particleProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
        return {
          opacity: particleProgress * exitProgress,
          transform: `scale(${interpolate(particleProgress, [0, 1], [0.5, 1])})`,
          filter: `blur(${interpolate(particleProgress, [0, 1], [10, 0])}px)`,
        };
      }

      case "glitch": {
        const glitchX = Math.sin(frame * 2) * (frame < 30 ? 10 : 0);
        const glitchY = Math.cos(frame * 3) * (frame < 30 ? 5 : 0);
        return {
          opacity: exitProgress,
          transform: `translate(${glitchX}px, ${glitchY}px)`,
        };
      }

      default:
        return {
          opacity: entranceProgress * exitProgress,
          transform: `scale(${interpolate(entranceProgress, [0, 1], [0.5, 1])})`,
        };
    }
  };

  // Tagline animation
  const taglineProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Glow effect */}
      <div
        className="absolute"
        style={{
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}30 0%, transparent 70%)`,
          opacity: entranceProgress * exitProgress,
        }}
      />

      {/* Logo Container */}
      <div style={getRevealTransform()}>
        {logoConfig.logoUrl ? (
          <img
            src={logoConfig.logoUrl}
            alt="Logo"
            style={{
              maxWidth: 300,
              maxHeight: 300,
              objectFit: "contain",
            }}
          />
        ) : logoConfig.logoText ? (
          <div
            style={{
              fontFamily: config.typography.brandFont,
              fontWeight: config.typography.brandFontWeight,
              fontSize: "5rem",
              color: textColor,
              letterSpacing: "0.05em",
            }}
          >
            {logoConfig.logoText}
          </div>
        ) : (
          /* Default placeholder logo */
          <div
            style={{
              width: 200,
              height: 200,
              borderRadius: 30,
              background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 20px 60px ${primaryColor}40`,
            }}
          >
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Tagline */}
      {logoConfig.showTagline && logoConfig.tagline && (
        <div
          style={{
            marginTop: "2rem",
            opacity: Math.max(0, taglineProgress) * exitProgress,
            transform: `translateY(${interpolate(Math.max(0, taglineProgress), [0, 1], [20, 0])}px)`,
            fontFamily: config.typography.bodyFont,
            fontSize: "1.75rem",
            color: `${textColor}90`,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {logoConfig.tagline}
        </div>
      )}

      {/* Sparkle particles for particle reveal */}
      {logoConfig.revealStyle === "particles" &&
        Array.from({ length: 20 }).map((_, i) => {
          const particleDelay = i * 2;
          const particleProgress = interpolate(
            frame,
            [particleDelay, particleDelay + 30],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const angle = (i * 18) * (Math.PI / 180);
          const distance = 100 + i * 10;
          const x = Math.cos(angle) * distance * (1 - particleProgress);
          const y = Math.sin(angle) * distance * (1 - particleProgress);

          return (
            <div
              key={i}
              className="absolute"
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: accentColor,
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                opacity: (1 - particleProgress) * exitProgress * 0.8,
              }}
            />
          );
        })}
    </div>
  );
};
