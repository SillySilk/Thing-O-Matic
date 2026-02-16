import React from "react";
import { AbsoluteFill, Sequence, Audio, useVideoConfig, useCurrentFrame, interpolate } from "remotion";
import { Scene1Chaos } from "./Scene1Chaos";
import { Scene2Solution } from "./Scene2Solution";
import { Scene3Zen } from "./Scene3Zen";
import { VideoConfig, DEFAULT_CONFIG } from "../../lib/types/video-config";
import { TransitionWrapper } from "../../components/video/TransitionWrapper";
import { calculateTotalDuration } from "../../lib/utils/timing";

export interface AdCompositionProps {
  config?: VideoConfig;
}

export const AdComposition: React.FC<AdCompositionProps> = ({
  config = DEFAULT_CONFIG
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Calculate scene timings
  let currentFrame = 0;
  const scene1Duration = config.timing.scene1Enabled ? config.timing.scene1Duration : 0;
  currentFrame += scene1Duration;

  const scene2Start = currentFrame;
  const scene2Duration = config.timing.scene2Enabled ? config.timing.scene2Duration : 0;
  currentFrame += scene2Duration;

  const scene3Start = currentFrame;
  const scene3Duration = config.timing.scene3Enabled ? config.timing.scene3Duration : 0;

  // Calculate total duration and audio volume with fade
  const totalDuration = calculateTotalDuration(config);
  const audioVolume = React.useMemo(() => {
    if (!config.audio.backgroundMusicUrl) return 0;

    // Fade in
    if (frame < config.audio.fadeInDuration) {
      return interpolate(
        frame,
        [0, config.audio.fadeInDuration],
        [0, config.audio.musicVolume],
        { extrapolateRight: "clamp" }
      );
    }

    // Fade out
    if (frame > totalDuration - config.audio.fadeOutDuration) {
      return interpolate(
        frame,
        [totalDuration - config.audio.fadeOutDuration, totalDuration],
        [config.audio.musicVolume, 0],
        { extrapolateRight: "clamp" }
      );
    }

    return config.audio.musicVolume;
  }, [frame, config.audio, totalDuration]);

  return (
    <AbsoluteFill className="bg-white">
      {/* Scene 1: Problem/Hook */}
      {config.timing.scene1Enabled && (
        <Sequence durationInFrames={scene1Duration} premountFor={1 * fps}>
          <TransitionWrapper
            transitionIn="none"
            transitionOut={config.transitions.scene1to2}
            sceneDuration={scene1Duration}
          >
            <Scene1Chaos config={config} />
          </TransitionWrapper>
        </Sequence>
      )}

      {/* Scene 2: Action/Solution */}
      {config.timing.scene2Enabled && (
        <Sequence
          from={scene2Start}
          durationInFrames={scene2Duration}
          premountFor={1 * fps}
        >
          <TransitionWrapper
            transitionIn={config.transitions.scene1to2}
            transitionOut={config.transitions.scene2to3}
            sceneDuration={scene2Duration}
          >
            <Scene2Solution config={config} />
          </TransitionWrapper>
        </Sequence>
      )}

      {/* Scene 3: Resolution/Brand */}
      {config.timing.scene3Enabled && (
        <Sequence
          from={scene3Start}
          durationInFrames={scene3Duration}
          premountFor={1 * fps}
        >
          <TransitionWrapper
            transitionIn={config.transitions.scene2to3}
            transitionOut="none"
            sceneDuration={scene3Duration}
          >
            <Scene3Zen config={config} />
          </TransitionWrapper>
        </Sequence>
      )}

      {/* Background Music */}
      {config.audio.backgroundMusicUrl && (
        <Audio
          src={config.audio.backgroundMusicUrl}
          startFrom={Math.floor(config.audio.musicStartFrom * fps)}
          volume={audioVolume}
          loop
        />
      )}
    </AbsoluteFill>
  );
};
