import { Template } from "../types/templates";
// Original style templates
import { modernTemplate } from "./modern";
import { boldTemplate } from "./bold";
import { playfulTemplate } from "./playful";
import { minimalTemplate } from "./minimal";
import { elegantTemplate } from "./elegant";
// Entertainment/Creative templates
import { cinematicTemplate } from "./cinematic";
import { neonCyberpunkTemplate } from "./neonCyberpunk";
import { retroWaveTemplate } from "./retroWave";
import { memeTemplate } from "./meme";
import { vaporwaveTemplate } from "./vaporwave";
import { lofiTemplate } from "./lofi";
import { glitchTemplate } from "./glitch";
import { gamingTemplate } from "./gaming";
import { dreamyTemplate } from "./dreamy";
import { comicTemplate } from "./comic";
import { filmNoirTemplate } from "./filmNoir";
import { abstractTemplate } from "./abstract";
import { hypeTemplate } from "./hype";
import { mysteriousTemplate } from "./mysterious";
import { minimalistTemplate } from "./minimalist";

export const templates: Template[] = [
  // Style Templates
  {
    id: "modern",
    name: "Modern",
    description: "Clean blues and whites with smooth animations. Professional and approachable.",
    industry: "Style",
    config: modernTemplate,
  },
  {
    id: "bold",
    name: "Bold",
    description: "Energetic reds and oranges with snappy animations. High-energy and attention-grabbing.",
    industry: "Style",
    config: boldTemplate,
  },
  {
    id: "playful",
    name: "Playful",
    description: "Vibrant purples and yellows with bouncy animations. Fun and engaging.",
    industry: "Style",
    config: playfulTemplate,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Black and white with subtle animations. Sleek and sophisticated.",
    industry: "Style",
    config: minimalTemplate,
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Deep purples and golds with graceful animations. Refined and luxurious.",
    industry: "Style",
    config: elegantTemplate,
  },
  // Entertainment/Creative Templates
  {
    id: "cinematic",
    name: "Cinematic",
    description: "Dark dramatic tones with epic feel. Movie trailer vibes.",
    industry: "Entertainment",
    config: cinematicTemplate,
  },
  {
    id: "neon-cyberpunk",
    name: "Neon Cyberpunk",
    description: "Electric cyan and magenta with futuristic glow effects. Jack into the future.",
    industry: "Entertainment",
    config: neonCyberpunkTemplate,
  },
  {
    id: "retro-wave",
    name: "Retro Wave",
    description: "80s synthwave nostalgia with pink and purple neon. Totally radical.",
    industry: "Entertainment",
    config: retroWaveTemplate,
  },
  {
    id: "meme",
    name: "Meme",
    description: "Bold Impact-style text with internet culture vibes. It hits different.",
    industry: "Entertainment",
    config: memeTemplate,
  },
  {
    id: "vaporwave",
    name: "Vaporwave",
    description: "90s internet aesthetic with pastel gradients and Japanese text. A E S T H E T I C.",
    industry: "Entertainment",
    config: vaporwaveTemplate,
  },
  {
    id: "lofi",
    name: "Lo-Fi Chill",
    description: "Warm, cozy tones with relaxing animations. Study and chill vibes.",
    industry: "Entertainment",
    config: lofiTemplate,
  },
  {
    id: "glitch",
    name: "Glitch",
    description: "Digital distortion with corrupted data aesthetic. Reality.exe has stopped working.",
    industry: "Entertainment",
    config: glitchTemplate,
  },
  {
    id: "gaming",
    name: "Gaming",
    description: "High energy esports style with Twitch purple and neon green. Ready to dominate.",
    industry: "Entertainment",
    config: gamingTemplate,
  },
  {
    id: "dreamy",
    name: "Dreamy",
    description: "Soft, ethereal pastels with floating animations. Where dreams take flight.",
    industry: "Entertainment",
    config: dreamyTemplate,
  },
  {
    id: "comic",
    name: "Comic Book",
    description: "Bold POW! ZAP! style with halftone vibes. Every panel tells a story.",
    industry: "Entertainment",
    config: comicTemplate,
  },
  {
    id: "film-noir",
    name: "Film Noir",
    description: "Black and white with dramatic shadows. Some secrets never sleep.",
    industry: "Entertainment",
    config: filmNoirTemplate,
  },
  {
    id: "abstract",
    name: "Abstract Art",
    description: "Bold shapes and vibrant colors. Expression without limits.",
    industry: "Entertainment",
    config: abstractTemplate,
  },
  {
    id: "hype",
    name: "Hype",
    description: "Maximum intensity with explosive energy. No limits, full throttle.",
    industry: "Entertainment",
    config: hypeTemplate,
  },
  {
    id: "mysterious",
    name: "Mysterious",
    description: "Dark purple tones with intriguing shadows. The truth hides in shadows.",
    industry: "Entertainment",
    config: mysteriousTemplate,
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Clean white space with subtle typography. Less is more.",
    industry: "Entertainment",
    config: minimalistTemplate,
  },
];

// Export all templates individually
export {
  // Style
  modernTemplate,
  boldTemplate,
  playfulTemplate,
  minimalTemplate,
  elegantTemplate,
  // Entertainment
  cinematicTemplate,
  neonCyberpunkTemplate,
  retroWaveTemplate,
  memeTemplate,
  vaporwaveTemplate,
  lofiTemplate,
  glitchTemplate,
  gamingTemplate,
  dreamyTemplate,
  comicTemplate,
  filmNoirTemplate,
  abstractTemplate,
  hypeTemplate,
  mysteriousTemplate,
  minimalistTemplate,
};
