import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { AbsoluteFill } from "remotion";
import type { BaseSceneProps } from "./index";
import type { CanvasElement } from "../types/scenes";
import { getBackgroundStyles } from "../utils/backgrounds";

export const CanvasScene: React.FC<BaseSceneProps> = ({
  config,
  sceneConfig,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const canvasConfig = sceneConfig.canvas ?? { elements: [] };
  const elements = canvasConfig.elements;

  const backgroundColor =
    sceneConfig.backgroundColor || config.colors.backgroundDark;

  const backgroundStyle: React.CSSProperties = sceneConfig.backgroundImage
    ? {
        backgroundImage: `url(${sceneConfig.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : sceneConfig.backgroundPattern
      ? getBackgroundStyles(sceneConfig.backgroundPattern, backgroundColor)
      : {};

  // Entrance fade
  const entranceOpacity = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  // Exit fade
  const exitStart = durationInFrames - 15;
  const exitOpacity =
    frame > exitStart
      ? interpolate(frame, [exitStart, durationInFrames], [1, 0], {
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = entranceOpacity * exitOpacity;

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        ...backgroundStyle,
        opacity,
      }}
    >
      {/* Render canvas elements sorted by zIndex */}
      {[...elements]
        .sort((a, b) => a.zIndex - b.zIndex)
        .map((el) => (
          <CanvasElementRenderer key={el.id} element={el} config={config} />
        ))}
    </AbsoluteFill>
  );
};

const CanvasElementRenderer: React.FC<{
  element: CanvasElement;
  config: BaseSceneProps["config"];
}> = ({ element, config }) => {
  const containerStyle: React.CSSProperties = {
    position: "absolute",
    left: `${element.x}%`,
    top: `${element.y}%`,
    width: `${element.width}%`,
    height: `${element.height}%`,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    opacity: element.opacity,
    zIndex: element.zIndex,
    backgroundColor: element.backgroundColor || undefined,
    borderRadius: element.borderRadius ? `${element.borderRadius}px` : undefined,
    overflow: "hidden",
  };

  if (element.type === "image" && element.imageSrc) {
    return (
      <div style={containerStyle}>
        <img
          src={element.imageSrc}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: element.imageObjectFit || "cover",
            display: "block",
          }}
        />
      </div>
    );
  }

  if (element.type === "text") {
    return (
      <div
        style={{
          ...containerStyle,
          display: "flex",
          alignItems: "center",
          justifyContent:
            element.textAlign === "left"
              ? "flex-start"
              : element.textAlign === "right"
                ? "flex-end"
                : "center",
          padding: "4%",
        }}
      >
        <span
          style={{
            color: element.textColor || config.colors.textColor,
            fontSize: element.fontSize ? `${element.fontSize}px` : "24px",
            fontFamily: element.fontFamily || "inherit",
            fontWeight: element.fontWeight || "normal",
            textAlign: element.textAlign || "center",
            width: "100%",
            wordBreak: "break-word",
          }}
        >
          {element.text || "Text"}
        </span>
      </div>
    );
  }

  return null;
};
