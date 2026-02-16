import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Video } from "remotion";
import { DeviceSVG } from "./DeviceSVG";
import { VideoConfig } from "../../lib/types/video-config";
import { getFontInfo } from "../../lib/utils/fonts";
import { getTextEffectStyles } from "../../lib/utils/textEffects";
import { getSpringConfig } from "../../lib/utils/animations";
import { getBackgroundStyles } from "../../lib/utils/backgrounds";

export interface Scene3ZenProps {
  config: VideoConfig;
}

export const Scene3Zen: React.FC<Scene3ZenProps> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandFont = getFontInfo(config.typography.brandFont, config.typography.brandFontWeight);

  // Sparkle expansion from center
  const sparkleProgress = spring({
    frame,
    fps,
    config: getSpringConfig(config.animation.style, config.timing.animationSpeed),
  });

  const sparkleRadius = interpolate(sparkleProgress, [0, 1], [0, 150]);

  // Logo settles in center with gentle bounce
  const logoEntrance = spring({
    frame: frame - 20,
    fps,
    config: getSpringConfig(config.animation.style, config.timing.animationSpeed),
  });

  const logoScale = interpolate(logoEntrance, [0, 1], [0.5, 1]);
  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Tagline fade in
  const taglineOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [40, 70], [10, 0], {
    extrapolateRight: "clamp",
  });

  // Rotating golden sparkles
  const sparkleRotation = interpolate(frame, [0, config.timing.scene3Duration], [0, 360]);

  const hasVideo = !!config.assets.scene3VideoUrl;
  const hasImage = !!config.assets.scene3BackgroundUrl;

  const backgroundStyle = !hasVideo && hasImage
    ? {
        backgroundImage: `url(${config.assets.scene3BackgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : !hasVideo && !hasImage
    ? getBackgroundStyles(config.backgrounds.scene3Pattern, config.colors.backgroundLight)
    : {};

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={backgroundStyle}
    >
      {/* Video Background */}
      {hasVideo && (
        <Video
          src={config.assets.scene3VideoUrl!}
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
      )}
      {/* Expanding sparkle effect */}
      {config.visual.showSparkles && (
        <div
          className="absolute rounded-full"
          style={{
            width: sparkleRadius * 2,
            height: sparkleRadius * 2,
            background: `radial-gradient(circle, ${config.colors.accentGold}30 0%, ${config.colors.accentGold}00 70%)`,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      {/* Multiple sparkle rings */}
      {[0, 1, 2, 3].map((i) => {
        const ringDelay = i * 15;
        const ringProgress = spring({
          frame: frame - ringDelay,
          fps,
          config: { damping: 200 },
        });

        const ringRadius = interpolate(ringProgress, [0, 1], [0, 120 + i * 20]);
        const ringOpacity = interpolate(ringProgress, [0, 0.5, 1], [0, 0.4, 0]);

        return (
          <div
            key={i}
            className="absolute rounded-full border-2 border-yellow-400"
            style={{
              width: ringRadius * 2,
              height: ringRadius * 2,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              opacity: ringOpacity,
            }}
          />
        );
      })}

      {/* Floating golden particles */}
      {config.visual.showParticles &&
        Array.from({ length: config.visual.sparkleCount }).map((_, i) => {
          const physics = config.visual.particlePhysics;
          const angle = (i * 360) / config.visual.sparkleCount;

          // Base circular motion
          const baseParticleX =
            50 + Math.cos((angle * Math.PI) / 180 + sparkleRotation * 0.01) * 25;
          const baseParticleY =
            50 + Math.sin((angle * Math.PI) / 180 + sparkleRotation * 0.01) * 25;

          // Apply wind effect
          const windOffsetX = (frame / config.timing.scene3Duration) * physics.windSpeed * 15;

          // Apply gravity effect
          const gravityOffsetY = (frame / config.timing.scene3Duration) * physics.gravity * 15;

          // Apply turbulence
          const turbulenceX = Math.sin(frame * 0.08 + i * 3) * physics.turbulence * 8;
          const turbulenceY = Math.cos(frame * 0.06 + i * 2) * physics.turbulence * 8;

          const particleX = baseParticleX + windOffsetX;
          const particleY = baseParticleY + gravityOffsetY;

          // Base opacity with fade
          const baseOpacity = interpolate(
            Math.sin(frame * 0.1 + i) * sparkleProgress,
            [-1, 1],
            [0.2, 0.8]
          );

          // Apply fade in/out
          const fadeInProgress = physics.fadeIn ? Math.min(frame / 20, 1) : 1;
          const fadeOutProgress = physics.fadeOut
            ? Math.max(0, (config.timing.scene3Duration - frame) / 20)
            : 1;
          const particleOpacity = baseOpacity * Math.min(fadeInProgress, fadeOutProgress);

          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                backgroundColor: config.colors.accentGold,
                left: `calc(${particleX}% + ${turbulenceX}px)`,
                top: `calc(${particleY}% + ${turbulenceY}px)`,
                width: 6,
                height: 6,
                opacity: particleOpacity,
              }}
            />
          );
        })}

      {/* Brand logo in center */}
      <div className="absolute flex flex-col items-center gap-8">
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          {config.assets.logoUrl ? (
            <img
              src={config.assets.logoUrl}
              alt="Logo"
              style={{
                width: 220,
                height: 220,
                objectFit: "contain",
              }}
            />
          ) : (
            <DeviceSVG
              size={220}
              variant="expanded"
              primaryColor={config.colors.primaryBlue}
              accentColor={config.colors.accentGold}
            />
          )}
        </div>

        {/* Brand name */}
        <div
          className="text-6xl tracking-tight w-full px-8"
          style={{
            color: config.colors.textColor,
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            fontFamily: brandFont.fontFamily,
            fontWeight: brandFont.fontWeight,
            textAlign: config.text.brandAlignment,
            ...getTextEffectStyles(config.textEffects.brand),
          }}
        >
          {config.text.brandName}
        </div>

        {/* Tagline */}
        <div
          className="text-3xl tracking-wide text-slate-700 w-full px-8"
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            fontFamily: brandFont.fontFamily,
            fontWeight: 300,
            textAlign: config.text.taglineAlignment,
            ...getTextEffectStyles(config.textEffects.brand),
          }}
        >
          {config.text.tagline}
        </div>
      </div>

      {/* Final sparkle accents in corners */}
      {config.visual.showSparkles &&
        [
          { x: 10, y: 10 },
          { x: 90, y: 10 },
          { x: 10, y: 90 },
          { x: 90, y: 90 },
        ].map((pos, i) => {
          const cornerDelay = i * 10 + 60;
          const cornerOpacity = interpolate(
            frame,
            [cornerDelay, cornerDelay + 20],
            [0, 0.6],
            {
              extrapolateRight: "clamp",
            }
          );

          const twinkle = Math.abs(Math.sin((frame + i * 30) * 0.2));

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                opacity: cornerOpacity * twinkle,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40">
                <path
                  d="M20 0 L22 18 L40 20 L22 22 L20 40 L18 22 L0 20 L18 18 Z"
                  fill={config.colors.accentGold}
                />
              </svg>
            </div>
          );
        })}
    </div>
  );
};
