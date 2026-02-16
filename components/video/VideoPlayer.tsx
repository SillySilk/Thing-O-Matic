'use client';

import React from "react";
import { Player } from "@remotion/player";
import { AdComposition } from "@/src/AdComposition/AdComposition";
import { VideoConfig, ASPECT_RATIOS } from "@/lib/types/video-config";
import { calculateTotalDuration } from "@/lib/utils/timing";

interface VideoPlayerProps {
  config: VideoConfig;
  className?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ config, className }) => {
  const totalDuration = calculateTotalDuration(config);
  const aspectRatio = config?.format?.aspectRatio || "1:1";
  const aspectRatioConfig = ASPECT_RATIOS[aspectRatio];
  const { width, height, ratio } = aspectRatioConfig;

  return (
    <div className={className}>
      <Player
        component={AdComposition}
        inputProps={{ config }}
        durationInFrames={totalDuration}
        fps={30}
        compositionWidth={width}
        compositionHeight={height}
        style={{
          width: "100%",
          aspectRatio: ratio.replace(":", "/"),
          borderRadius: "0.5rem",
          overflow: "hidden",
        }}
        controls
        loop
      />
    </div>
  );
};
