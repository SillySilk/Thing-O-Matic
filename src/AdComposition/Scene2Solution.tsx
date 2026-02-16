import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  random,
  Video,
} from "remotion";
import { DeviceSVG } from "./DeviceSVG";
import { VideoConfig } from "../../lib/types/video-config";
import { getFontInfo } from "../../lib/utils/fonts";
import { getTextEffectStyles } from "../../lib/utils/textEffects";
import { getSpringConfig } from "../../lib/utils/animations";

export interface Scene2SolutionProps {
  config: VideoConfig;
}

export const Scene2Solution: React.FC<Scene2SolutionProps> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bodyFont = getFontInfo(config.typography.bodyFont, config.typography.bodyFontWeight);
  const cleaningWords = config.text.cleaningWords;

  // Thing-O-Matic enters from bottom with bounce
  const entrance = spring({
    frame,
    fps,
    config: getSpringConfig(config.animation.style, config.timing.animationSpeed),
  });

  // Move from bottom to center, then across
  const deviceY = interpolate(entrance, [0, 1], [150, 10]);

  // Horizontal movement across the screen
  const deviceX = interpolate(frame, [0, config.timing.scene2Duration], [-10, 110], {
    extrapolateRight: "clamp",
  });

  // Clean trail effect - background turns white as device moves
  const cleanProgress = interpolate(frame, [0, config.timing.scene2Duration], [0, 100], {
    extrapolateRight: "clamp",
  });

  // Flash cleaning words
  const currentWordIndex = Math.floor(frame / config.timing.wordFlashSpeed) % cleaningWords.length;
  const wordCycle = frame % config.timing.wordFlashSpeed;
  const wordOpacity = interpolate(
    wordCycle,
    [0, 3, config.timing.wordFlashSpeed - 3, config.timing.wordFlashSpeed],
    [0, 1, 1, 0],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    }
  );

  const wordScale = interpolate(
    wordCycle,
    [0, 3, config.timing.wordFlashSpeed - 3, config.timing.wordFlashSpeed],
    [0.8, 1, 1, 1.1],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    }
  );

  // Rotation of the device
  const rotation = interpolate(frame, [0, config.timing.scene2Duration], [0, 720], {
    extrapolateRight: "clamp",
  });

  // Device variant changes
  const variant: "compact" | "expanded" | "morphing" =
    frame % 30 < 10 ? "compact" : frame % 30 < 20 ? "expanded" : "morphing";

  const hasVideo = !!config.assets.scene2VideoUrl;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Video Background */}
      {hasVideo ? (
        <Video
          src={config.assets.scene2VideoUrl!}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          loop
          muted
        />
      ) : (
        /* Background: transitions from dark to light */
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right,
              ${config.colors.backgroundLight} 0%,
              ${config.colors.backgroundLight} ${cleanProgress}%,
              ${config.colors.backgroundDark} ${cleanProgress}%,
              ${config.colors.backgroundDark} 100%)`,
          }}
        />
      )}

      {/* Thing-O-Matic device */}
      <div
        className="absolute"
        style={{
          left: `${deviceX}%`,
          top: `${deviceY}%`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        }}
      >
        <DeviceSVG
          size={config.visual.deviceSize}
          variant={variant}
          primaryColor={config.colors.primaryBlue}
          accentColor={config.colors.accentGold}
        />
      </div>

      {/* Flashing cleaning words */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-8xl tracking-wider w-full px-8"
          style={{
            color: config.colors.textColor,
            opacity: wordOpacity,
            transform: `scale(${wordScale})`,
            fontFamily: bodyFont.fontFamily,
            fontWeight: bodyFont.fontWeight,
            textAlign: config.text.wordsAlignment,
            ...getTextEffectStyles(config.textEffects.body),
          }}
        >
          {cleaningWords[currentWordIndex]}
        </div>
      </div>

      {/* Sparkle trail behind device */}
      {config.visual.showSparkles && Array.from({ length: 10 }).map((_, i) => {
        const trailDelay = i * 3;
        const trailOpacity = interpolate(
          frame,
          [trailDelay, trailDelay + 10, trailDelay + 30],
          [0, 0.6, 0],
          {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }
        );

        const trailX = interpolate(
          frame - trailDelay,
          [0, config.timing.scene2Duration],
          [-10, 110],
          {
            extrapolateRight: "clamp",
          }
        );

        const trailY =
          deviceY + Math.sin(frame * 0.2 + i) * 5 + random(`trail-${i}`) * 10;

        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${trailX}%`,
              top: `${trailY}%`,
              width: 12,
              height: 12,
              background: `radial-gradient(circle, ${config.colors.accentGold} 0%, transparent 70%)`,
              opacity: trailOpacity,
            }}
          />
        );
      })}
    </div>
  );
};
