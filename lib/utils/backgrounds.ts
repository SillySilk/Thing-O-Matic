import React from "react";

export type BackgroundPattern = "solid" | "gradient" | "noise" | "grid" | "stripes";

/**
 * Generate background styles based on pattern type and color
 */
export function getBackgroundStyles(
  pattern: BackgroundPattern,
  baseColor: string,
  secondaryColor?: string
): React.CSSProperties {
  switch (pattern) {
    case "solid":
      return {
        backgroundColor: baseColor,
      };

    case "gradient":
      // Radial gradient from center
      return {
        background: `radial-gradient(circle at center, ${baseColor}, ${darkenColor(baseColor, 30)})`,
      };

    case "noise":
      // SVG noise pattern
      return {
        backgroundColor: baseColor,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`,
        backgroundSize: "200px 200px",
      };

    case "grid":
      // Grid lines pattern
      return {
        backgroundColor: baseColor,
        backgroundImage: `
          linear-gradient(${lightenColor(baseColor, 10)} 1px, transparent 1px),
          linear-gradient(90deg, ${lightenColor(baseColor, 10)} 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
      };

    case "stripes":
      // Diagonal stripes
      return {
        background: `repeating-linear-gradient(
          45deg,
          ${baseColor},
          ${baseColor} 20px,
          ${lightenColor(baseColor, 5)} 20px,
          ${lightenColor(baseColor, 5)} 40px
        )`,
      };

    default:
      return { backgroundColor: baseColor };
  }
}

/**
 * Darken a hex color by a percentage
 */
function darkenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = ((num >> 8) & 0x00ff) - amt;
  const B = (num & 0x0000ff) - amt;

  return "#" + (
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1);
}

/**
 * Lighten a hex color by a percentage
 */
function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;

  return "#" + (
    0x1000000 +
    (R < 255 ? R : 255) * 0x10000 +
    (G < 255 ? G : 255) * 0x100 +
    (B < 255 ? B : 255)
  ).toString(16).slice(1);
}
