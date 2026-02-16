import { VideoConfig } from "./video-config";

export interface Template {
  id: string;
  name: string;
  description: string;
  industry: string;
  config: VideoConfig;
  thumbnail?: string; // Path to preview image
}
