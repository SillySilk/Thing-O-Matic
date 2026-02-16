import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Video } from "remotion";
import { VideoConfig } from "../../lib/types/video-config";
import { getFontInfo } from "../../lib/utils/fonts";
import { getTextEffectStyles } from "../../lib/utils/textEffects";
import { getSpringConfig } from "../../lib/utils/animations";
import { getBackgroundStyles } from "../../lib/utils/backgrounds";

// Generate consistent random positions for dust particles
const generateDustParticles = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    x: Math.sin(i * 12.345) * 50 + 50, // Pseudo-random but deterministic
    y: Math.cos(i * 23.456) * 50 + 50,
    size: Math.abs(Math.sin(i * 34.567)) * 4 + 2,
    speed: Math.abs(Math.cos(i * 45.678)) * 2 + 1,
  }));

export interface Scene1ChaosProps {
  config: VideoConfig;
}

export const Scene1Chaos: React.FC<Scene1ChaosProps> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineFont = getFontInfo(config.typography.headlineFont, config.typography.headlineFontWeight);

  const dustParticles = React.useMemo(
    () => (config.visual.showParticles ? generateDustParticles(config.visual.dustParticleCount) : []),
    [config.visual.dustParticleCount, config.visual.showParticles]
  );

  // Text shake animation - high tension spring
  const shake = spring({
    frame,
    fps,
    config: getSpringConfig(config.animation.style, config.timing.animationSpeed),
  });

  // Shake in X and Y directions
  const shakeX = interpolate(
    Math.sin(frame * 0.5) * shake,
    [-1, 1],
    [-10, 10]
  );
  const shakeY = interpolate(
    Math.cos(frame * 0.7) * shake,
    [-1, 1],
    [-8, 8]
  );

  // Text fade in
  const textOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const hasVideo = !!config.assets.scene1VideoUrl;
  const hasImage = !!config.assets.scene1BackgroundUrl;

  const backgroundStyle = !hasVideo && hasImage
    ? {
        backgroundImage: `url(${config.assets.scene1BackgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : !hasVideo && !hasImage
    ? getBackgroundStyles(config.backgrounds.scene1Pattern, config.colors.backgroundDark)
    : {};

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={backgroundStyle}
    >
      {/* Video Background */}
      {hasVideo && (
        <Video
          src={config.assets.scene1VideoUrl!}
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
      {/* Dust particles floating randomly */}
      {dustParticles.map((particle, i) => {
        const physics = config.visual.particlePhysics;

        // Apply gravity (vertical movement)
        const gravityEffect = physics.gravity * 20;
        const baseFloatY = particle.y + particle.speed * 20;
        const floatY = interpolate(
          frame,
          [0, config.timing.scene1Duration],
          [particle.y, baseFloatY + gravityEffect],
          { extrapolateRight: "clamp" }
        );

        // Apply wind (horizontal movement)
        const windEffect = physics.windSpeed * 30;
        const baseFloatX = particle.x + Math.sin(frame * 0.1 + i) * (particle.speed * 2);
        const floatX = baseFloatX + (frame / config.timing.scene1Duration) * windEffect;

        // Apply turbulence (random chaotic movement)
        const turbulenceX = Math.sin(frame * 0.05 + i * 2.5) * physics.turbulence * 10;
        const turbulenceY = Math.cos(frame * 0.07 + i * 1.8) * physics.turbulence * 10;

        // Calculate fade in/out opacity
        const fadeInProgress = physics.fadeIn
          ? Math.min(frame / 20, 1)
          : 1;
        const fadeOutProgress = physics.fadeOut
          ? Math.max(0, (config.timing.scene1Duration - frame) / 20)
          : 1;
        const fadeOpacity = Math.min(fadeInProgress, fadeOutProgress) * 0.3;

        return (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `calc(${floatX}% + ${turbulenceX}px)`,
              top: `calc(${floatY}% + ${turbulenceY}px)`,
              width: particle.size,
              height: particle.size,
              opacity: fadeOpacity,
            }}
          />
        );
      })}

      {/* Headline text with shake animation */}
      <div
        className="text-white text-9xl w-full px-8"
        style={{
          opacity: textOpacity,
          transform: `translate(${shakeX}px, ${shakeY}px) rotate(${shakeX * 0.5}deg)`,
          fontFamily: headlineFont.fontFamily,
          fontWeight: headlineFont.fontWeight,
          textAlign: config.text.headlineAlignment,
          ...getTextEffectStyles(config.textEffects.headline),
        }}
      >
        {config.text.headline}
      </div>
    </div>
  );
};
