import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const TestimonialScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const testimonialConfig = sceneConfig.testimonial || {
    quote: "This product changed my life!",
    author: "Happy Customer",
    showQuoteMarks: true,
    layout: "centered",
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const quoteMarkColor = testimonialConfig.quoteMarkColor || config.colors.accentGold;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;

  // Entrance animations
  const quoteProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const authorProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  const isLeft = testimonialConfig.layout === "left";
  const isRight = testimonialConfig.layout === "right";

  return (
    <div
      className="absolute inset-0 flex overflow-hidden p-16"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      <div
        className={`flex flex-col ${isLeft ? "items-start" : isRight ? "items-end" : "items-center"}`}
        style={{
          maxWidth: "900px",
          width: "100%",
          textAlign: isLeft ? "left" : isRight ? "right" : "center",
        }}
      >
        {/* Quote Marks */}
        {testimonialConfig.showQuoteMarks && (
          <div
            style={{
              opacity: quoteProgress * exitProgress,
              transform: `scale(${interpolate(quoteProgress, [0, 1], [0.5, 1])})`,
              marginBottom: "-1rem",
              marginLeft: isLeft ? "-1rem" : 0,
              marginRight: isRight ? "-1rem" : 0,
            }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill={quoteMarkColor}
              opacity={0.5}
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
        )}

        {/* Quote Text */}
        <div
          style={{
            opacity: quoteProgress * exitProgress,
            transform: `translateY(${interpolate(quoteProgress, [0, 1], [30, 0])}px)`,
            fontFamily: config.typography.headlineFont,
            fontWeight: 400,
            fontSize: "2.5rem",
            color: textColor,
            lineHeight: 1.4,
            fontStyle: "italic",
          }}
        >
          "{testimonialConfig.quote}"
        </div>

        {/* Author Section */}
        <div
          className={`flex items-center gap-4 mt-8 ${isLeft ? "flex-row" : isRight ? "flex-row-reverse" : "flex-col"}`}
          style={{
            opacity: Math.max(0, authorProgress) * exitProgress,
            transform: `translateY(${interpolate(Math.max(0, authorProgress), [0, 1], [20, 0])}px)`,
          }}
        >
          {/* Author Image */}
          {testimonialConfig.authorImage && (
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                overflow: "hidden",
                border: `3px solid ${primaryColor}`,
              }}
            >
              <img
                src={testimonialConfig.authorImage}
                alt={testimonialConfig.author || "Author"}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* Author Info */}
          <div className={`flex flex-col ${isLeft ? "items-start" : isRight ? "items-end" : "items-center"}`}>
            {testimonialConfig.author && (
              <div
                style={{
                  fontFamily: config.typography.brandFont,
                  fontWeight: config.typography.brandFontWeight,
                  fontSize: "1.5rem",
                  color: textColor,
                }}
              >
                {testimonialConfig.author}
              </div>
            )}
            {testimonialConfig.authorTitle && (
              <div
                style={{
                  fontFamily: config.typography.bodyFont,
                  fontSize: "1rem",
                  color: `${textColor}80`,
                  marginTop: "0.25rem",
                }}
              >
                {testimonialConfig.authorTitle}
              </div>
            )}
          </div>
        </div>

        {/* Decorative line */}
        <div
          style={{
            marginTop: "2rem",
            width: interpolate(authorProgress, [0, 1], [0, 100]),
            height: 3,
            backgroundColor: primaryColor,
            opacity: Math.max(0, authorProgress) * exitProgress,
          }}
        />
      </div>
    </div>
  );
};
