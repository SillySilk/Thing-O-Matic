import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const KineticScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kineticConfig = sceneConfig.kinetic || {
    words: ["Dynamic", "Bold", "Creative"],
    layout: "sequential",
    fontVariation: true,
    colorVariation: true,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  const words = kineticConfig.words || ["Dynamic", "Bold", "Creative"];
  const colors = kineticConfig.colors || [textColor, primaryColor, accentColor];

  // Font weights for variation
  const fontWeights = [300, 400, 500, 600, 700, 800, 900];

  const renderKinetic = () => {
    switch (kineticConfig.layout) {
      case "overlap": {
        return (
          <div className="relative" style={{ width: "100%", height: 300 }}>
            {words.map((word, i) => {
              const wordProgress = spring({
                frame: frame - i * 20,
                fps,
                config: { damping: 10, stiffness: 100 },
              });

              const x = interpolate(Math.max(0, wordProgress), [0, 1], [i % 2 === 0 ? -200 : 200, 0]);
              const y = (i - (words.length - 1) / 2) * 80;
              const color = kineticConfig.colorVariation ? colors[i % colors.length] : textColor;
              const weight = kineticConfig.fontVariation ? fontWeights[i % fontWeights.length] : config.typography.headlineFontWeight;

              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    opacity: Math.max(0, wordProgress) * exitProgress,
                    fontFamily: config.typography.headlineFont,
                    fontWeight: weight,
                    fontSize: "5rem",
                    color,
                    whiteSpace: "nowrap",
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        );
      }

      case "bounce": {
        return (
          <div className="flex flex-wrap justify-center items-center gap-4">
            {words.map((word, i) => {
              const delay = i * 15;
              const bounceProgress = spring({
                frame: frame - delay,
                fps,
                config: { damping: 8, stiffness: 200 },
              });

              const y = interpolate(
                Math.max(0, bounceProgress),
                [0, 0.5, 0.7, 0.85, 1],
                [100, -30, 10, -5, 0]
              );

              const color = kineticConfig.colorVariation ? colors[i % colors.length] : textColor;
              const weight = kineticConfig.fontVariation ? fontWeights[i % fontWeights.length] : config.typography.headlineFontWeight;

              return (
                <div
                  key={i}
                  style={{
                    transform: `translateY(${y}px)`,
                    opacity: Math.max(0, bounceProgress) * exitProgress,
                    fontFamily: config.typography.headlineFont,
                    fontWeight: weight,
                    fontSize: "4rem",
                    color,
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        );
      }

      case "cascade": {
        return (
          <div className="flex flex-col items-center gap-2">
            {words.map((word, i) => {
              const delay = i * 12;
              const cascadeProgress = spring({
                frame: frame - delay,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              const x = interpolate(Math.max(0, cascadeProgress), [0, 1], [i % 2 === 0 ? -300 : 300, 0]);
              const rotation = interpolate(Math.max(0, cascadeProgress), [0, 1], [i % 2 === 0 ? -15 : 15, 0]);
              const color = kineticConfig.colorVariation ? colors[i % colors.length] : textColor;
              const weight = kineticConfig.fontVariation ? fontWeights[i % fontWeights.length] : config.typography.headlineFontWeight;
              const fontSize = 3 + (words.length - i) * 0.5;

              return (
                <div
                  key={i}
                  style={{
                    transform: `translateX(${x}px) rotate(${rotation}deg)`,
                    opacity: Math.max(0, cascadeProgress) * exitProgress,
                    fontFamily: config.typography.headlineFont,
                    fontWeight: weight,
                    fontSize: `${fontSize}rem`,
                    color,
                    letterSpacing: "0.05em",
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        );
      }

      case "sequential":
      default: {
        const framesPerWord = Math.floor(durationInFrames / words.length);
        const currentWordIndex = Math.min(Math.floor(frame / framesPerWord), words.length - 1);
        const wordProgress = (frame % framesPerWord) / framesPerWord;

        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {words.map((word, i) => {
              const isActive = i === currentWordIndex;
              const wasPrevious = i === currentWordIndex - 1;

              let opacity = 0;
              let scale = 0.8;
              let y = 50;

              if (isActive) {
                opacity = interpolate(wordProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
                scale = interpolate(wordProgress, [0, 0.1, 0.9, 1], [0.8, 1, 1, 1.1]);
                y = interpolate(wordProgress, [0, 0.1, 0.9, 1], [30, 0, 0, -30]);
              } else if (wasPrevious && wordProgress < 0.2) {
                opacity = interpolate(wordProgress, [0, 0.1], [0.5, 0]);
                scale = interpolate(wordProgress, [0, 0.1], [1.1, 1.2]);
                y = interpolate(wordProgress, [0, 0.1], [-30, -60]);
              }

              const color = kineticConfig.colorVariation ? colors[i % colors.length] : textColor;
              const weight = kineticConfig.fontVariation ? fontWeights[i % fontWeights.length] : config.typography.headlineFontWeight;

              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    opacity: opacity * exitProgress,
                    transform: `translateY(${y}px) scale(${scale})`,
                    fontFamily: config.typography.headlineFont,
                    fontWeight: weight,
                    fontSize: "6rem",
                    color,
                    textAlign: "center",
                    letterSpacing: "0.02em",
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        );
      }
    }
  };

  return (
    <div
      className="absolute inset-0 flex overflow-hidden p-8"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {renderKinetic()}
    </div>
  );
};
