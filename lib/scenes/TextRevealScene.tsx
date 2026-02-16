import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const TextRevealScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textConfig = sceneConfig.textReveal || {
    text: "Your Message Here",
    fontSize: "large",
    textAlign: "center",
    revealStyle: "fade",
  };

  const text = textConfig.text;
  const words = text.split(" ");
  const characters = text.split("");

  // Font size mapping
  const fontSizeMap = {
    small: "3rem",
    medium: "4.5rem",
    large: "6rem",
    xlarge: "8rem",
  };

  // Get entrance progress
  const entranceProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Get exit progress
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const highlightColor = textConfig.highlightColor || config.colors.accentGold;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Render based on reveal style
  const renderText = () => {
    switch (textConfig.revealStyle) {
      case "typewriter": {
        const visibleChars = Math.floor(interpolate(frame, [0, durationInFrames * 0.6], [0, characters.length], { extrapolateRight: "clamp" }));
        return (
          <span style={{ opacity: exitProgress }}>
            {characters.slice(0, visibleChars).join("")}
            {visibleChars < characters.length && (
              <span style={{ opacity: frame % 15 < 8 ? 1 : 0 }}>|</span>
            )}
          </span>
        );
      }

      case "wordByWord": {
        return (
          <span style={{ opacity: exitProgress }}>
            {words.map((word, i) => {
              const wordProgress = spring({
                frame: frame - i * 8,
                fps,
                config: { damping: 12, stiffness: 100 },
              });
              const isHighlighted = textConfig.highlightWords?.includes(word);
              return (
                <span
                  key={i}
                  style={{
                    opacity: Math.max(0, wordProgress),
                    transform: `translateY(${interpolate(wordProgress, [0, 1], [20, 0])}px)`,
                    display: "inline-block",
                    marginRight: "0.3em",
                    color: isHighlighted ? highlightColor : textColor,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </span>
        );
      }

      case "characterSpin": {
        return (
          <span style={{ opacity: exitProgress }}>
            {characters.map((char, i) => {
              const charProgress = spring({
                frame: frame - i * 2,
                fps,
                config: { damping: 10, stiffness: 150 },
              });
              return (
                <span
                  key={i}
                  style={{
                    opacity: Math.max(0, charProgress),
                    transform: `rotate(${interpolate(charProgress, [0, 1], [180, 0])}deg) scale(${charProgress})`,
                    display: "inline-block",
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              );
            })}
          </span>
        );
      }

      case "glitch": {
        const glitchIntensity = Math.sin(frame * 0.5) * 5;
        const rgbShift = frame % 3;
        return (
          <span
            style={{
              opacity: entranceProgress * exitProgress,
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: rgbShift === 0 ? glitchIntensity : 0,
                color: "rgba(255,0,0,0.5)",
                clipPath: "inset(0 0 50% 0)",
              }}
            >
              {text}
            </span>
            <span
              style={{
                position: "absolute",
                left: rgbShift === 1 ? -glitchIntensity : 0,
                color: "rgba(0,255,0,0.5)",
                clipPath: "inset(50% 0 0 0)",
              }}
            >
              {text}
            </span>
            <span style={{ color: textColor }}>{text}</span>
          </span>
        );
      }

      case "fade":
      default: {
        return (
          <span
            style={{
              opacity: entranceProgress * exitProgress,
              transform: `scale(${interpolate(entranceProgress, [0, 1], [0.9, 1])})`,
            }}
          >
            {words.map((word, i) => {
              const isHighlighted = textConfig.highlightWords?.includes(word);
              return (
                <span
                  key={i}
                  style={{
                    color: isHighlighted ? highlightColor : textColor,
                    marginRight: "0.3em",
                    display: "inline-block",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </span>
        );
      }
    }
  };

  return (
    <div
      className="absolute inset-0 flex overflow-hidden"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      <div
        style={{
          fontSize: fontSizeMap[textConfig.fontSize || "large"],
          textAlign: textConfig.textAlign || "center",
          fontFamily: config.typography.headlineFont,
          fontWeight: config.typography.headlineFontWeight,
          color: textColor,
          padding: "0 2rem",
          lineHeight: 1.2,
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};
