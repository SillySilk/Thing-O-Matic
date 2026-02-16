'use client';

import React from "react";
import { Player } from "@remotion/player";
import { DynamicComposition, calculateProjectDuration } from "@/src/DynamicComposition/DynamicComposition";
import type { ProjectConfig } from "@/lib/types/project-config";
import { ASPECT_RATIOS } from "@/lib/types/video-config";

interface ProjectVideoPlayerProps {
  project: ProjectConfig;
  className?: string;
}

export const ProjectVideoPlayer: React.FC<ProjectVideoPlayerProps> = ({ project, className }) => {
  const totalDuration = calculateProjectDuration(project);
  const aspectRatio = project.format.aspectRatio;
  const { width, height, ratio } = ASPECT_RATIOS[aspectRatio];

  return (
    <div className={className}>
      <Player
        component={DynamicComposition}
        inputProps={{ projectConfig: project }}
        durationInFrames={totalDuration}
        fps={30}
        compositionWidth={width}
        compositionHeight={height}
        style={{
          width: "100%",
          aspectRatio: ratio.replace(":", "/"),
          borderRadius: "0.75rem",
          overflow: "hidden",
        }}
        controls
        loop
      />
    </div>
  );
};
