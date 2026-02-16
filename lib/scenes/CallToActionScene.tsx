import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const CallToActionScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaConfig = sceneConfig.callToAction || {
    headline: "Get Started Today",
    buttonText: "Sign Up Now",
    pulsate: true,
    showArrow: true,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const buttonColor = ctaConfig.buttonColor || config.colors.primaryBlue;
  const accentColor = sceneConfig.accentColor || config.colors.accentGold;

  // Entrance animations
  const headlineProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const buttonProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const urgencyProgress = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  // Button pulse
  const buttonPulse = ctaConfig.pulsate
    ? 1 + Math.sin(frame * 0.2) * 0.03
    : 1;

  // Arrow bounce
  const arrowBounce = Math.sin(frame * 0.3) * 5;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Main Headline */}
      <div
        style={{
          opacity: headlineProgress * exitProgress,
          transform: `translateY(${interpolate(headlineProgress, [0, 1], [-40, 0])}px) scale(${interpolate(headlineProgress, [0, 1], [0.9, 1])})`,
          fontFamily: config.typography.headlineFont,
          fontWeight: config.typography.headlineFontWeight,
          fontSize: "4.5rem",
          color: textColor,
          textAlign: "center",
          lineHeight: 1.2,
          padding: "0 2rem",
        }}
      >
        {ctaConfig.headline}
      </div>

      {/* Subheadline */}
      {ctaConfig.subheadline && (
        <div
          style={{
            marginTop: "1.5rem",
            opacity: spring({
              frame: frame - 10,
              fps,
              config: { damping: 12 },
            }) * exitProgress,
            fontFamily: config.typography.bodyFont,
            fontSize: "1.75rem",
            color: `${textColor}90`,
            textAlign: "center",
            padding: "0 2rem",
          }}
        >
          {ctaConfig.subheadline}
        </div>
      )}

      {/* CTA Button */}
      {ctaConfig.buttonText && (
        <div
          style={{
            marginTop: "3rem",
            opacity: Math.max(0, buttonProgress) * exitProgress,
            transform: `scale(${interpolate(Math.max(0, buttonProgress), [0, 1], [0.5, 1]) * buttonPulse})`,
          }}
        >
          <div
            className="flex items-center gap-3"
            style={{
              backgroundColor: buttonColor,
              padding: "1.25rem 3rem",
              borderRadius: "3rem",
              boxShadow: `0 10px 40px ${buttonColor}60`,
            }}
          >
            <span
              style={{
                fontFamily: config.typography.brandFont,
                fontWeight: config.typography.brandFontWeight,
                fontSize: "1.75rem",
                color: "#ffffff",
              }}
            >
              {ctaConfig.buttonText}
            </span>

            {/* Arrow */}
            {ctaConfig.showArrow && (
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: `translateX(${arrowBounce}px)`,
                }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>
      )}

      {/* Urgency Text */}
      {ctaConfig.urgencyText && (
        <div
          style={{
            marginTop: "2rem",
            opacity: Math.max(0, urgencyProgress) * exitProgress,
            transform: `translateY(${interpolate(Math.max(0, urgencyProgress), [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: `${accentColor}20`,
              border: `2px solid ${accentColor}40`,
              padding: "0.75rem 2rem",
              borderRadius: "2rem",
              fontFamily: config.typography.bodyFont,
              fontSize: "1.25rem",
              color: accentColor,
            }}
          >
            {ctaConfig.urgencyText}
          </div>
        </div>
      )}

      {/* Decorative elements */}
      <div
        className="absolute"
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: `2px solid ${accentColor}20`,
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${1 + frame * 0.005})`,
          opacity: Math.max(0, 0.5 - frame * 0.003) * exitProgress,
        }}
      />
      <div
        className="absolute"
        style={{
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: `1px solid ${accentColor}10`,
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${1 + frame * 0.003})`,
          opacity: Math.max(0, 0.3 - frame * 0.002) * exitProgress,
        }}
      />
    </div>
  );
};
