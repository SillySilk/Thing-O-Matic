import React from "react";

interface DeviceSVGProps {
  size?: number;
  variant?: "compact" | "expanded" | "morphing";
  primaryColor?: string;
  accentColor?: string;
}

export const DeviceSVG: React.FC<DeviceSVGProps> = ({
  size = 200,
  variant = "compact",
  primaryColor = "#007AFF",
  accentColor = "#FFD700",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dynamic geometric shape with customizable colors */}
      <defs>
        <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="50%" stopColor={primaryColor} stopOpacity="0.7" />
          <stop offset="100%" stopColor={primaryColor} />
        </linearGradient>
        <radialGradient id="sparkleGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="1" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Multi-segmented geometric device */}
      {variant === "compact" && (
        <g>
          {/* Central core */}
          <circle cx="100" cy="100" r="40" fill="url(#mainGradient)" />

          {/* Outer segments */}
          <path
            d="M 100 40 L 120 60 L 100 80 L 80 60 Z"
            fill={primaryColor}
            opacity="0.8"
          />
          <path
            d="M 160 100 L 140 120 L 120 100 L 140 80 Z"
            fill={primaryColor}
            opacity="0.8"
          />
          <path
            d="M 100 160 L 80 140 L 100 120 L 120 140 Z"
            fill={primaryColor}
            opacity="0.8"
          />
          <path
            d="M 40 100 L 60 80 L 80 100 L 60 120 Z"
            fill={primaryColor}
            opacity="0.8"
          />

          {/* Golden sparkle accents */}
          <circle cx="100" cy="100" r="8" fill={accentColor} />
          <circle cx="100" cy="40" r="4" fill={accentColor} />
          <circle cx="160" cy="100" r="4" fill={accentColor} />
          <circle cx="100" cy="160" r="4" fill={accentColor} />
          <circle cx="40" cy="100" r="4" fill={accentColor} />
        </g>
      )}

      {variant === "expanded" && (
        <g>
          {/* Central core - larger */}
          <circle cx="100" cy="100" r="45" fill="url(#mainGradient)" />

          {/* Extended segments */}
          <path
            d="M 100 20 L 130 50 L 100 80 L 70 50 Z"
            fill={primaryColor}
            opacity="0.9"
          />
          <path
            d="M 180 100 L 150 130 L 120 100 L 150 70 Z"
            fill={primaryColor}
            opacity="0.9"
          />
          <path
            d="M 100 180 L 70 150 L 100 120 L 130 150 Z"
            fill={primaryColor}
            opacity="0.9"
          />
          <path
            d="M 20 100 L 50 70 L 80 100 L 50 130 Z"
            fill={primaryColor}
            opacity="0.9"
          />

          {/* Rotating ring */}
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            opacity="0.6"
          />

          {/* Golden core */}
          <circle cx="100" cy="100" r="12" fill={accentColor} />
        </g>
      )}

      {variant === "morphing" && (
        <g>
          {/* Morphing hexagonal shape */}
          <path
            d="M 100 30 L 165 65 L 165 135 L 100 170 L 35 135 L 35 65 Z"
            fill="url(#mainGradient)"
            opacity="0.9"
          />

          {/* Inner geometric pattern */}
          <path
            d="M 100 60 L 135 80 L 135 120 L 100 140 L 65 120 L 65 80 Z"
            fill={accentColor}
            opacity="0.3"
          />

          {/* Central orb */}
          <circle cx="100" cy="100" r="20" fill="url(#sparkleGradient)" />
          <circle cx="100" cy="100" r="10" fill={accentColor} />
        </g>
      )}
    </svg>
  );
};
