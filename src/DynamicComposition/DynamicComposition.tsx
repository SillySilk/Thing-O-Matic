import React from "react";
import { AbsoluteFill, Sequence, Audio, useVideoConfig, useCurrentFrame, interpolate } from "remotion";
import { ProjectConfig, DEFAULT_PROJECT } from "../../lib/types/project-config";
import { DEFAULT_CONFIG } from "../../lib/types/video-config";
import { getSceneComponent } from "../../lib/scenes";
import { TransitionWrapper } from "../../components/video/TransitionWrapper";

export interface DynamicCompositionProps {
  projectConfig?: ProjectConfig;
}

export const DynamicComposition: React.FC<DynamicCompositionProps> = ({
  projectConfig = DEFAULT_PROJECT,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const scenes = projectConfig.scenes;

  // Calculate scene start frames
  const sceneStarts: number[] = [];
  let currentStart = 0;
  for (const scene of scenes) {
    sceneStarts.push(currentStart);
    currentStart += scene.duration;
  }
  const totalDuration = currentStart || 1;

  // Build a compatibility VideoConfig from global style for BaseSceneProps
  const compatConfig = {
    ...DEFAULT_CONFIG,
    format: projectConfig.format,
    animation: { style: projectConfig.globalStyle.animationStyle },
    typography: {
      headlineFont: projectConfig.globalStyle.defaultFont,
      headlineFontWeight: projectConfig.globalStyle.defaultFontWeight,
      bodyFont: projectConfig.globalStyle.defaultFont,
      bodyFontWeight: projectConfig.globalStyle.defaultFontWeight,
      brandFont: projectConfig.globalStyle.defaultFont,
      brandFontWeight: projectConfig.globalStyle.defaultFontWeight,
    },
    colors: {
      primaryBlue: projectConfig.globalStyle.defaultColors.primary,
      accentGold: projectConfig.globalStyle.defaultColors.accent,
      backgroundDark: projectConfig.globalStyle.defaultColors.background,
      backgroundLight: "#ffffff",
      textColor: projectConfig.globalStyle.defaultColors.text,
    },
  };

  // Audio volume with fade
  const audioVolume = React.useMemo(() => {
    if (!projectConfig.audio.backgroundMusicUrl) return 0;
    const { fadeInDuration, fadeOutDuration, musicVolume } = projectConfig.audio;
    if (frame < fadeInDuration) {
      return interpolate(frame, [0, fadeInDuration], [0, musicVolume], { extrapolateRight: "clamp" });
    }
    if (frame > totalDuration - fadeOutDuration) {
      return interpolate(frame, [totalDuration - fadeOutDuration, totalDuration], [musicVolume, 0], { extrapolateRight: "clamp" });
    }
    return musicVolume;
  }, [frame, projectConfig.audio, totalDuration]);

  // Find transition type between two scenes
  const getTransitionType = (fromId: string, toId: string): "fade" | "slide" | "zoom" | "none" => {
    const t = projectConfig.transitions.find(
      (tr) => tr.fromSceneId === fromId && tr.toSceneId === toId
    );
    return t?.type ?? "fade";
  };

  if (scenes.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: projectConfig.globalStyle.defaultColors.background, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: projectConfig.globalStyle.defaultColors.text, fontSize: 24, opacity: 0.5 }}>
          Add scenes to get started
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: projectConfig.globalStyle.defaultColors.background }}>
      {scenes.map((scene, index) => {
        const SceneComponent = getSceneComponent(scene.type);
        const transitionIn = index === 0
          ? "none"
          : getTransitionType(scenes[index - 1].id, scene.id);
        const transitionOut = index === scenes.length - 1
          ? "none"
          : getTransitionType(scene.id, scenes[index + 1].id);

        return (
          <Sequence
            key={scene.id}
            from={sceneStarts[index]}
            durationInFrames={scene.duration}
            premountFor={Math.round(fps * 0.5)}
          >
            <TransitionWrapper
              transitionIn={transitionIn}
              transitionOut={transitionOut}
              sceneDuration={scene.duration}
            >
              <SceneComponent
                config={compatConfig}
                sceneConfig={scene.config}
                durationInFrames={scene.duration}
              />
            </TransitionWrapper>
          </Sequence>
        );
      })}

      {projectConfig.audio.backgroundMusicUrl && (
        <Audio
          src={projectConfig.audio.backgroundMusicUrl}
          startFrom={Math.floor(projectConfig.audio.musicStartFrom * fps)}
          volume={audioVolume}
          loop
        />
      )}
    </AbsoluteFill>
  );
};

export function calculateProjectDuration(project: ProjectConfig): number {
  return Math.max(
    project.scenes.reduce((sum, scene) => sum + scene.duration, 0),
    1
  );
}
