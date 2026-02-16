import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BaseSceneProps } from "./index";
import { getBackgroundStyles } from "../utils/backgrounds";
import { getContentPositionStyles } from "../utils/content-position";

export const GalleryScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const galleryConfig = sceneConfig.gallery || {
    images: [],
    layout: "grid",
    columns: 3,
    gap: 10,
  };

  const backgroundColor = sceneConfig.backgroundColor || config.colors.backgroundDark;
  const textColor = sceneConfig.textColor || config.colors.textColor;
  const primaryColor = sceneConfig.primaryColor || config.colors.primaryBlue;

  // Exit animation
  const exitStart = durationInFrames - 30;
  const exitProgress = frame > exitStart
    ? interpolate(frame, [exitStart, durationInFrames], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  const backgroundStyle = sceneConfig.backgroundImage
    ? { backgroundImage: `url(${sceneConfig.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : getBackgroundStyles(sceneConfig.backgroundPattern || "solid", backgroundColor);

  // Sample images if none provided
  const images = galleryConfig.images.length > 0
    ? galleryConfig.images
    : Array.from({ length: 6 }, (_, i) => ({ url: "", caption: `Image ${i + 1}` }));

  const renderGallery = () => {
    switch (galleryConfig.layout) {
      case "carousel": {
        const currentIndex = Math.floor(frame / 45) % images.length;
        const slideProgress = (frame % 45) / 45;

        return (
          <div className="relative w-full flex items-center justify-center" style={{ height: 400 }}>
            {images.map((image, i) => {
              const offset = i - currentIndex;
              const isActive = offset === 0;
              const x = offset * 320 + slideProgress * (offset > 0 ? -320 : 320);
              const scale = isActive ? 1 : 0.8;
              const opacity = Math.abs(offset) <= 1 ? (isActive ? 1 : 0.5) : 0;

              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    transform: `translateX(${x}px) scale(${scale})`,
                    opacity: opacity * exitProgress,
                    width: 300,
                    height: 200,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: isActive ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
                    transition: "all 0.3s ease-out",
                  }}
                >
                  {image.url ? (
                    <img src={image.url} alt={image.caption || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${primaryColor}30` }}
                    >
                      <span style={{ color: textColor }}>{image.caption}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      }

      case "stack": {
        return (
          <div className="relative" style={{ width: 400, height: 300 }}>
            {images.slice(0, 5).map((image, i) => {
              const stackProgress = spring({
                frame: frame - i * 10,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              const rotation = (i - 2) * 5;
              const offsetY = i * 2;

              return (
                <div
                  key={i}
                  className="absolute inset-0"
                  style={{
                    transform: `rotate(${rotation}deg) translateY(${-offsetY}px) scale(${interpolate(Math.max(0, stackProgress), [0, 1], [0.8, 1])})`,
                    opacity: Math.max(0, stackProgress) * exitProgress,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                    zIndex: images.length - i,
                  }}
                >
                  {image.url ? (
                    <img src={image.url} alt={image.caption || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${primaryColor}${30 + i * 10}` }}
                    >
                      <span style={{ color: textColor }}>{image.caption}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      }

      case "masonry": {
        const columns = galleryConfig.columns || 3;
        return (
          <div
            className="flex gap-4"
            style={{
              maxWidth: "90%",
            }}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={colIndex} className="flex-1 flex flex-col gap-4">
                {images
                  .filter((_, i) => i % columns === colIndex)
                  .map((image, i) => {
                    const actualIndex = colIndex + i * columns;
                    const itemProgress = spring({
                      frame: frame - actualIndex * 5,
                      fps,
                      config: { damping: 12, stiffness: 100 },
                    });

                    const height = 100 + (actualIndex % 3) * 50;

                    return (
                      <div
                        key={i}
                        style={{
                          height,
                          borderRadius: 8,
                          overflow: "hidden",
                          opacity: Math.max(0, itemProgress) * exitProgress,
                          transform: `scale(${interpolate(Math.max(0, itemProgress), [0, 1], [0.8, 1])})`,
                        }}
                      >
                        {image.url ? (
                          <img src={image.url} alt={image.caption || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ backgroundColor: `${primaryColor}30` }}
                          >
                            <span style={{ color: textColor, fontSize: "0.875rem" }}>{image.caption}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        );
      }

      case "grid":
      default: {
        const columns = galleryConfig.columns || 3;
        const gap = galleryConfig.gap || 10;

        return (
          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gap,
              maxWidth: "90%",
            }}
          >
            {images.map((image, i) => {
              const itemProgress = spring({
                frame: frame - i * 5,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              return (
                <div
                  key={i}
                  style={{
                    aspectRatio: "1",
                    borderRadius: 8,
                    overflow: "hidden",
                    opacity: Math.max(0, itemProgress) * exitProgress,
                    transform: `scale(${interpolate(Math.max(0, itemProgress), [0, 1], [0.8, 1])})`,
                  }}
                >
                  {image.url ? (
                    <img src={image.url} alt={image.caption || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${primaryColor}30` }}
                    >
                      <span style={{ color: textColor, fontSize: "0.875rem" }}>{image.caption}</span>
                    </div>
                  )}
                  {galleryConfig.showCaptions && image.caption && (
                    <div
                      className="absolute bottom-0 left-0 right-0 p-2"
                      style={{
                        background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                        color: "#ffffff",
                        fontSize: "0.75rem",
                      }}
                    >
                      {image.caption}
                    </div>
                  )}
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
      className="absolute inset-0 flex flex-col overflow-hidden p-8"
      style={{ ...backgroundStyle, ...getContentPositionStyles(sceneConfig.contentPosition) }}
    >
      {/* Headline */}
      {sceneConfig.headline && (
        <div
          style={{
            marginBottom: "2rem",
            opacity: spring({ frame, fps, config: { damping: 15 } }) * exitProgress,
            fontFamily: config.typography.headlineFont,
            fontWeight: config.typography.headlineFontWeight,
            fontSize: "2.5rem",
            color: textColor,
            textAlign: "center",
          }}
        >
          {sceneConfig.headline}
        </div>
      )}

      {renderGallery()}
    </div>
  );
};
