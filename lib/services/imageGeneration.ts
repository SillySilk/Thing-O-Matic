// AI Image Generation Service
// Supports multiple providers for generating background images

export type ImageProvider = "huggingface" | "replicate" | "stability" | "placeholder";

export interface ImageGenerationRequest {
  prompt: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  style?: ImageStyle;
  provider?: ImageProvider;
}

export interface ImageGenerationResult {
  url: string;
  prompt: string;
  provider: ImageProvider;
  width: number;
  height: number;
}

export type ImageStyle =
  | "photorealistic"
  | "cinematic"
  | "abstract"
  | "minimalist"
  | "neon"
  | "vintage"
  | "futuristic"
  | "natural"
  | "gradient"
  | "geometric";

// Style prompt modifiers
const STYLE_MODIFIERS: Record<ImageStyle, string> = {
  photorealistic: "photorealistic, highly detailed, professional photography, 8k resolution",
  cinematic: "cinematic lighting, movie scene, dramatic atmosphere, film grain",
  abstract: "abstract art, vibrant colors, non-representational, artistic",
  minimalist: "minimalist design, clean, simple, modern, lots of negative space",
  neon: "neon lights, cyberpunk, glowing, dark background, vibrant colors",
  vintage: "vintage style, retro, nostalgic, film photography, warm tones",
  futuristic: "futuristic, sci-fi, advanced technology, sleek design",
  natural: "natural scenery, organic, serene, peaceful landscape",
  gradient: "smooth gradient, color transition, soft colors, modern design",
  geometric: "geometric patterns, shapes, modern art, clean lines",
};

// Prompt templates for different video scene types
export const SCENE_PROMPT_TEMPLATES = {
  hook: [
    "dramatic background with dynamic energy",
    "attention-grabbing visual with bold elements",
    "impactful scene with strong visual presence",
  ],
  feature: [
    "clean professional background for product showcase",
    "modern tech-inspired environment",
    "sleek presentation backdrop",
  ],
  brand: [
    "elegant brand-focused background",
    "sophisticated corporate environment",
    "premium quality backdrop with subtle textures",
  ],
  callToAction: [
    "energetic background encouraging action",
    "motivational scene with forward momentum",
    "compelling visual with urgency elements",
  ],
};

// Default negative prompt to avoid common issues
const DEFAULT_NEGATIVE_PROMPT =
  "text, watermark, logo, signature, blurry, low quality, distorted, ugly, deformed, nsfw";

/**
 * Generate a background image using AI
 */
export async function generateImage(
  request: ImageGenerationRequest
): Promise<ImageGenerationResult> {
  const {
    prompt,
    negativePrompt = DEFAULT_NEGATIVE_PROMPT,
    width = 1080,
    height = 1080,
    style = "cinematic",
    provider = "placeholder",
  } = request;

  // Add style modifier to prompt
  const enhancedPrompt = `${prompt}, ${STYLE_MODIFIERS[style]}`;

  switch (provider) {
    case "huggingface":
      return generateWithHuggingFace(enhancedPrompt, negativePrompt, width, height);
    case "replicate":
      return generateWithReplicate(enhancedPrompt, negativePrompt, width, height);
    case "stability":
      return generateWithStability(enhancedPrompt, negativePrompt, width, height);
    case "placeholder":
    default:
      return generatePlaceholder(enhancedPrompt, width, height, style);
  }
}

/**
 * Generate using Hugging Face Inference API
 */
async function generateWithHuggingFace(
  prompt: string,
  negativePrompt: string,
  width: number,
  height: number
): Promise<ImageGenerationResult> {
  const apiKey = process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY;

  if (!apiKey) {
    console.warn("Hugging Face API key not configured, using placeholder");
    return generatePlaceholder(prompt, width, height, "cinematic");
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            negative_prompt: negativePrompt,
            width,
            height,
            num_inference_steps: 30,
            guidance_scale: 7.5,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Hugging Face API error: ${response.status}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    return {
      url,
      prompt,
      provider: "huggingface",
      width,
      height,
    };
  } catch (error) {
    console.error("Hugging Face generation failed:", error);
    return generatePlaceholder(prompt, width, height, "cinematic");
  }
}

/**
 * Generate using Replicate API
 */
async function generateWithReplicate(
  prompt: string,
  negativePrompt: string,
  width: number,
  height: number
): Promise<ImageGenerationResult> {
  const apiKey = process.env.NEXT_PUBLIC_REPLICATE_API_KEY;

  if (!apiKey) {
    console.warn("Replicate API key not configured, using placeholder");
    return generatePlaceholder(prompt, width, height, "cinematic");
  }

  try {
    // Start prediction
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        version: "39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        input: {
          prompt,
          negative_prompt: negativePrompt,
          width,
          height,
          num_inference_steps: 30,
          guidance_scale: 7.5,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Replicate API error: ${response.status}`);
    }

    const prediction = await response.json();

    // Poll for completion
    let result = prediction;
    while (result.status !== "succeeded" && result.status !== "failed") {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const pollResponse = await fetch(
        `https://api.replicate.com/v1/predictions/${result.id}`,
        {
          headers: {
            Authorization: `Token ${apiKey}`,
          },
        }
      );
      result = await pollResponse.json();
    }

    if (result.status === "failed") {
      throw new Error("Replicate prediction failed");
    }

    return {
      url: result.output[0],
      prompt,
      provider: "replicate",
      width,
      height,
    };
  } catch (error) {
    console.error("Replicate generation failed:", error);
    return generatePlaceholder(prompt, width, height, "cinematic");
  }
}

/**
 * Generate using Stability AI API
 */
async function generateWithStability(
  prompt: string,
  negativePrompt: string,
  width: number,
  height: number
): Promise<ImageGenerationResult> {
  const apiKey = process.env.NEXT_PUBLIC_STABILITY_API_KEY;

  if (!apiKey) {
    console.warn("Stability AI API key not configured, using placeholder");
    return generatePlaceholder(prompt, width, height, "cinematic");
  }

  try {
    const response = await fetch(
      "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          text_prompts: [
            { text: prompt, weight: 1 },
            { text: negativePrompt, weight: -1 },
          ],
          cfg_scale: 7,
          width,
          height,
          steps: 30,
          samples: 1,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Stability AI API error: ${response.status}`);
    }

    const data = await response.json();
    const base64Image = data.artifacts[0].base64;
    const url = `data:image/png;base64,${base64Image}`;

    return {
      url,
      prompt,
      provider: "stability",
      width,
      height,
    };
  } catch (error) {
    console.error("Stability AI generation failed:", error);
    return generatePlaceholder(prompt, width, height, "cinematic");
  }
}

/**
 * Generate a placeholder gradient image
 */
function generatePlaceholder(
  prompt: string,
  width: number,
  height: number,
  style: ImageStyle
): ImageGenerationResult {
  // Create a placeholder using a gradient service or canvas
  const colors = getStyleColors(style);

  // Use placeholder.com or similar service
  const gradientUrl = `https://placehold.co/${width}x${height}/${colors.primary.slice(1)}/${colors.secondary.slice(1)}?text=AI+Generated`;

  return {
    url: gradientUrl,
    prompt,
    provider: "placeholder",
    width,
    height,
  };
}

/**
 * Get colors for a style
 */
function getStyleColors(style: ImageStyle): { primary: string; secondary: string } {
  const colorMap: Record<ImageStyle, { primary: string; secondary: string }> = {
    photorealistic: { primary: "#1a1a2e", secondary: "#16213e" },
    cinematic: { primary: "#0f0f1a", secondary: "#1a1a2e" },
    abstract: { primary: "#6366f1", secondary: "#ec4899" },
    minimalist: { primary: "#f8fafc", secondary: "#e2e8f0" },
    neon: { primary: "#0a0a0a", secondary: "#7c3aed" },
    vintage: { primary: "#78716c", secondary: "#a8a29e" },
    futuristic: { primary: "#0f172a", secondary: "#1e3a5f" },
    natural: { primary: "#166534", secondary: "#15803d" },
    gradient: { primary: "#3b82f6", secondary: "#8b5cf6" },
    geometric: { primary: "#1e293b", secondary: "#334155" },
  };
  return colorMap[style] || colorMap.cinematic;
}

/**
 * Generate prompt suggestions based on video content
 */
export function generatePromptSuggestions(
  brandName: string,
  tagline: string,
  colors: { primary: string; accent: string }
): string[] {
  return [
    `Professional background for ${brandName} brand, ${tagline} theme`,
    `Modern abstract background with ${colors.primary} and ${colors.accent} tones`,
    `Cinematic atmosphere for ${brandName} advertisement`,
    `Dynamic energy background matching "${tagline}" concept`,
    `Premium corporate backdrop with subtle ${colors.accent} accents`,
    `Tech-inspired environment for ${brandName} showcase`,
  ];
}
