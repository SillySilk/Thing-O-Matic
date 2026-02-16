import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const ParticlesScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const particlesConfig = sceneConfig.particles || {
    particleCount: 50,
    pattern: "random",
    speed: 1,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const particleColor = particlesConfig.particleColor || config.colors.accentGold;

  // Entrance/exit
  const entranceProgress = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Particle size
  const sizeMap = { small: 4, medium: 8, large: 12 };
  const baseSize = sizeMap[particlesConfig.particleSize || "medium"];

  // Generate particles based on pattern
  const renderParticles = () => {
    const count = particlesConfig.particleCount || 50;
    const speed = particlesConfig.speed || 1;

    switch (particlesConfig.pattern) {
      case "explosion": {
        return Array.from({ length: count }).map((_, i) => {
          const angle = (i / count) * Math.PI * 2;
          const distance = (frame * speed * 3) % 500;
          const x = 50 + Math.cos(angle) * distance * 0.1;
          const y = 50 + Math.sin(angle) * distance * 0.1;
          const opacity = Math.max(0, 1 - distance / 500);

          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: baseSize + Math.random() * 4,
                height: baseSize + Math.random() * 4,
                backgroundColor: particleColor,
                opacity: opacity * exitProgress,
                transform: `scale(${entranceProgress})`,
              }}
            />
          );
        });
      }

      case "rain": {
        return Array.from({ length: count }).map((_, i) => {
          const x = (i * 137.5) % 100; // Golden ratio distribution
          const y = ((frame * speed * 2 + i * 50) % 120) - 10;
          const opacity = y > 0 && y < 100 ? 0.6 : 0;

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: 2,
                height: 15,
                backgroundColor: particleColor,
                opacity: opacity * exitProgress,
                borderRadius: 2,
              }}
            />
          );
        });
      }

      case "snow": {
        return Array.from({ length: count }).map((_, i) => {
          const baseX = (i * 137.5) % 100;
          const x = baseX + Math.sin(frame * 0.05 + i) * 5;
          const y = ((frame * speed * 0.5 + i * 30) % 120) - 10;
          const opacity = y > 0 && y < 100 ? 0.8 : 0;
          const size = baseSize * (0.5 + Math.sin(i) * 0.5);

          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                backgroundColor: "#ffffff",
                opacity: opacity * exitProgress,
              }}
            />
          );
        });
      }

      case "confetti": {
        const colors = [particleColor, config.colors.primaryBlue, "#FF6B6B", "#4ECDC4", "#FFE66D"];
        return Array.from({ length: count }).map((_, i) => {
          const baseX = (i * 137.5) % 100;
          const x = baseX + Math.sin(frame * 0.03 + i * 2) * 10;
          const y = ((frame * speed + i * 40) % 130) - 15;
          const rotation = frame * (i % 2 === 0 ? 5 : -5) + i * 45;
          const color = colors[i % colors.length];
          const opacity = y > 0 && y < 100 ? 1 : 0;

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: 10,
                height: 6,
                backgroundColor: color,
                opacity: opacity * exitProgress,
                transform: `rotate(${rotation}deg)`,
                borderRadius: 1,
              }}
            />
          );
        });
      }

      case "fireworks": {
        const burstCount = 3;

        return Array.from({ length: burstCount }).map((_, burstIndex) => {
          const burstStart = burstIndex * 40;
          const burstProgress = Math.max(0, frame - burstStart) / 60;
          const burstX = 20 + burstIndex * 30;
          const burstY = 30 + (burstIndex % 2) * 20;

          if (burstProgress <= 0 || burstProgress > 1) return null;

          return (
            <React.Fragment key={burstIndex}>
              {Array.from({ length: 20 }).map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const distance = burstProgress * 150;
                const x = burstX + Math.cos(angle) * distance * 0.1;
                const y = burstY + Math.sin(angle) * distance * 0.1 + burstProgress * 20;
                const opacity = 1 - burstProgress;
                const colors = [particleColor, "#FF6B6B", "#FFE66D"];

                return (
                  <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: baseSize * (1 - burstProgress * 0.5),
                      height: baseSize * (1 - burstProgress * 0.5),
                      backgroundColor: colors[i % colors.length],
                      opacity: opacity * exitProgress,
                      boxShadow: `0 0 ${10 * opacity}px ${colors[i % colors.length]}`,
                    }}
                  />
                );
              })}
            </React.Fragment>
          );
        });
      }

      case "random":
      default: {
        return Array.from({ length: count }).map((_, i) => {
          // Deterministic random using index
          const seed1 = Math.sin(i * 12.9898) * 43758.5453;
          const seed2 = Math.sin(i * 78.233) * 43758.5453;

          const baseX = (seed1 - Math.floor(seed1)) * 100;
          const baseY = (seed2 - Math.floor(seed2)) * 100;

          const x = baseX + Math.sin(frame * 0.02 * speed + i) * 5;
          const y = baseY + Math.cos(frame * 0.02 * speed + i * 0.7) * 5;

          const twinkle = 0.5 + Math.sin(frame * 0.1 + i * 2) * 0.5;
          const size = baseSize * (0.5 + (seed1 - Math.floor(seed1)) * 0.5);

          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                backgroundColor: particleColor,
                opacity: twinkle * entranceProgress * exitProgress,
              }}
            />
          );
        });
      }
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden" style={backgroundStyle}>
      {renderParticles()}

      {/* Center text if provided */}
      {particlesConfig.centerText && (
        <div className="absolute inset-0 flex" style={getContentPositionStyles(sceneConfig.contentPosition)}>
          <div
            style={{
              opacity: entranceProgress * exitProgress,
              transform: `scale(${interpolate(entranceProgress, [0, 1], [0.8, 1])})`,
              fontFamily: config.typography.headlineFont,
              fontWeight: config.typography.headlineFontWeight,
              fontSize: "4rem",
              color: textColor,
              textAlign: "center",
              textShadow: "0 0 30px rgba(0,0,0,0.5)",
            }}
          >
            {particlesConfig.centerText}
          </div>
        </div>
      )}
    </div>
  );
};
