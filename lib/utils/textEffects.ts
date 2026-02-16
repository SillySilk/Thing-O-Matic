import { TextEffects } from "../types/video-config";
import React from "react";

/**
 * Generate CSS styles from TextEffects configuration
 */
export function getTextEffectStyles(effects: TextEffects): React.CSSProperties {
  const styles: React.CSSProperties = {};
  const shadows: string[] = [];

  // Text stroke (WebKit only)
  if (effects.stroke.enabled) {
    styles.WebkitTextStroke = `${effects.stroke.width}px ${effects.stroke.color}`;
    (styles as any).paintOrder = "stroke fill";
  }

  // Drop shadow
  if (effects.shadow.enabled) {
    shadows.push(
      `${effects.shadow.offsetX}px ${effects.shadow.offsetY}px ${effects.shadow.blur}px ${effects.shadow.color}`
    );
  }

  // Glow effect (uses text-shadow with multiple layers)
  if (effects.glow.enabled) {
    const glowBlur = effects.glow.blur;
    const glowColor = effects.glow.color;

    // Multiple shadows for stronger glow
    shadows.push(
      `0 0 ${glowBlur}px ${glowColor}`,
      `0 0 ${glowBlur * 1.5}px ${glowColor}`,
      `0 0 ${glowBlur * 2}px ${glowColor}`
    );
  }

  if (shadows.length > 0) {
    styles.textShadow = shadows.join(", ");
  }

  // Gradient text (uses background-clip)
  if (effects.gradient.enabled) {
    styles.background = `linear-gradient(${effects.gradient.angle}deg, ${effects.gradient.colorStart}, ${effects.gradient.colorEnd})`;
    styles.WebkitBackgroundClip = "text";
    styles.WebkitTextFillColor = "transparent";
    styles.backgroundClip = "text";
    (styles as any).color = "transparent";
  }

  return styles;
}
