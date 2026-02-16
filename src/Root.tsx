import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { DynamicComposition, DynamicCompositionProps, calculateProjectDuration } from "./DynamicComposition/DynamicComposition";
import { DEFAULT_PROJECT, ProjectConfig } from "../lib/types/project-config";
import { ASPECT_RATIOS } from "../lib/types/video-config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Video"
        component={DynamicComposition}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          projectConfig: DEFAULT_PROJECT,
        }}
        calculateMetadata={({ props }: { props: DynamicCompositionProps }) => {
          const config: ProjectConfig = props.projectConfig ?? DEFAULT_PROJECT;
          const aspectRatioConfig = ASPECT_RATIOS[config.format.aspectRatio];
          const totalDuration = calculateProjectDuration(config);

          return {
            width: aspectRatioConfig.width,
            height: aspectRatioConfig.height,
            durationInFrames: totalDuration,
            fps: 30,
          };
        }}
      />
    </>
  );
};
