// Scene Registry
// Central export for all modular scene components

export * from "./TextRevealScene";
export * from "./SplitScreenScene";
export * from "./ProductShowcaseScene";
export * from "./FeatureListScene";
export * from "./CountdownScene";
export * from "./TestimonialScene";
export * from "./CallToActionScene";
export * from "./TransitionScene";
export * from "./LogoRevealScene";
export * from "./StatisticsScene";
export * from "./BeforeAfterScene";
export * from "./GalleryScene";
export * from "./ParticlesScene";
export * from "./KineticScene";
export * from "./CanvasScene";

// Scene component registry for dynamic rendering
import { SceneType, SceneConfig } from "../types/scenes";
import { VideoConfig } from "../types/video-config";

import { TextRevealScene } from "./TextRevealScene";
import { SplitScreenScene } from "./SplitScreenScene";
import { ProductShowcaseScene } from "./ProductShowcaseScene";
import { FeatureListScene } from "./FeatureListScene";
import { CountdownScene } from "./CountdownScene";
import { TestimonialScene } from "./TestimonialScene";
import { CallToActionScene } from "./CallToActionScene";
import { TransitionScene } from "./TransitionScene";
import { LogoRevealScene } from "./LogoRevealScene";
import { StatisticsScene } from "./StatisticsScene";
import { BeforeAfterScene } from "./BeforeAfterScene";
import { GalleryScene } from "./GalleryScene";
import { ParticlesScene } from "./ParticlesScene";
import { KineticScene } from "./KineticScene";
import { CanvasScene } from "./CanvasScene";

// Props interface for all scene components
export interface BaseSceneProps {
  config: VideoConfig;
  sceneConfig: SceneConfig;
  durationInFrames: number;
}

// Scene component type
type SceneComponent = React.FC<BaseSceneProps>;

// Registry mapping scene types to components
export const SCENE_COMPONENTS: Record<SceneType, SceneComponent> = {
  textReveal: TextRevealScene,
  splitScreen: SplitScreenScene,
  productShowcase: ProductShowcaseScene,
  featureList: FeatureListScene,
  countdown: CountdownScene,
  testimonial: TestimonialScene,
  callToAction: CallToActionScene,
  transition: TransitionScene,
  logoReveal: LogoRevealScene,
  statistics: StatisticsScene,
  beforeAfter: BeforeAfterScene,
  gallery: GalleryScene,
  particles: ParticlesScene,
  kinetic: KineticScene,
  canvas: CanvasScene,
};

// Helper to get scene component by type
export function getSceneComponent(type: SceneType): SceneComponent {
  const component = SCENE_COMPONENTS[type];
  if (!component) {
    throw new Error(`No component found for scene type: ${type}`);
  }
  return component;
}
