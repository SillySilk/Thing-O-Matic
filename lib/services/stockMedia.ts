// Stock Media Library Service
// Integration with free stock media providers (Pexels, Unsplash, Pixabay)

export type MediaType = "image" | "video";
export type MediaProvider = "pexels" | "unsplash" | "pixabay";

export interface StockMediaItem {
  id: string;
  type: MediaType;
  provider: MediaProvider;
  thumbnail: string;
  preview: string;
  fullUrl: string;
  downloadUrl: string;
  width: number;
  height: number;
  duration?: number; // For videos
  photographer?: string;
  photographerUrl?: string;
  alt?: string;
  tags?: string[];
}

export interface StockMediaSearchParams {
  query: string;
  type?: MediaType;
  provider?: MediaProvider;
  page?: number;
  perPage?: number;
  orientation?: "landscape" | "portrait" | "square";
  color?: string;
}

export interface StockMediaSearchResult {
  items: StockMediaItem[];
  totalResults: number;
  page: number;
  perPage: number;
  hasMore: boolean;
}

// Curated collections for common video ad needs
export const CURATED_COLLECTIONS = {
  business: ["office", "meeting", "teamwork", "laptop", "professional"],
  technology: ["computer", "coding", "innovation", "digital", "tech"],
  lifestyle: ["happy", "people", "family", "friends", "outdoor"],
  nature: ["landscape", "mountain", "ocean", "forest", "sunset"],
  food: ["cooking", "restaurant", "healthy", "delicious", "cafe"],
  fitness: ["workout", "gym", "running", "health", "exercise"],
  travel: ["adventure", "vacation", "city", "explore", "destination"],
  abstract: ["gradient", "geometric", "minimal", "pattern", "texture"],
};

/**
 * Search for stock media across providers
 */
export async function searchStockMedia(
  params: StockMediaSearchParams
): Promise<StockMediaSearchResult> {
  const {
    query,
    type = "image",
    provider = "pexels",
    page = 1,
    perPage = 20,
    orientation,
  } = params;

  switch (provider) {
    case "pexels":
      return searchPexels(query, type, page, perPage, orientation);
    case "unsplash":
      return searchUnsplash(query, type, page, perPage, orientation);
    case "pixabay":
      return searchPixabay(query, type, page, perPage, orientation);
    default:
      return searchPexels(query, type, page, perPage, orientation);
  }
}

/**
 * Search Pexels API
 */
async function searchPexels(
  query: string,
  type: MediaType,
  page: number,
  perPage: number,
  orientation?: string
): Promise<StockMediaSearchResult> {
  const apiKey = process.env.NEXT_PUBLIC_PEXELS_API_KEY;

  if (!apiKey) {
    console.warn("Pexels API key not configured, using demo data");
    return getDemoResults(query, type, page, perPage);
  }

  try {
    const endpoint = type === "video"
      ? "https://api.pexels.com/videos/search"
      : "https://api.pexels.com/v1/search";

    const params = new URLSearchParams({
      query,
      page: page.toString(),
      per_page: perPage.toString(),
      ...(orientation && { orientation }),
    });

    const response = await fetch(`${endpoint}?${params}`, {
      headers: {
        Authorization: apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.status}`);
    }

    const data = await response.json();

    const items: StockMediaItem[] = type === "video"
      ? data.videos.map((video: any) => ({
          id: video.id.toString(),
          type: "video" as MediaType,
          provider: "pexels" as MediaProvider,
          thumbnail: video.image,
          preview: video.video_files[0]?.link || video.image,
          fullUrl: video.video_files.find((f: any) => f.quality === "hd")?.link || video.video_files[0]?.link,
          downloadUrl: video.video_files.find((f: any) => f.quality === "hd")?.link || video.video_files[0]?.link,
          width: video.width,
          height: video.height,
          duration: video.duration,
          photographer: video.user.name,
          photographerUrl: video.user.url,
        }))
      : data.photos.map((photo: any) => ({
          id: photo.id.toString(),
          type: "image" as MediaType,
          provider: "pexels" as MediaProvider,
          thumbnail: photo.src.small,
          preview: photo.src.medium,
          fullUrl: photo.src.large2x,
          downloadUrl: photo.src.original,
          width: photo.width,
          height: photo.height,
          photographer: photo.photographer,
          photographerUrl: photo.photographer_url,
          alt: photo.alt,
        }));

    return {
      items,
      totalResults: data.total_results,
      page,
      perPage,
      hasMore: page * perPage < data.total_results,
    };
  } catch (error) {
    console.error("Pexels search failed:", error);
    return getDemoResults(query, type, page, perPage);
  }
}

/**
 * Search Unsplash API
 */
async function searchUnsplash(
  query: string,
  type: MediaType,
  page: number,
  perPage: number,
  orientation?: string
): Promise<StockMediaSearchResult> {
  // Unsplash only supports images
  if (type === "video") {
    return getDemoResults(query, type, page, perPage);
  }

  const apiKey = process.env.NEXT_PUBLIC_UNSPLASH_API_KEY;

  if (!apiKey) {
    console.warn("Unsplash API key not configured, using demo data");
    return getDemoResults(query, type, page, perPage);
  }

  try {
    const params = new URLSearchParams({
      query,
      page: page.toString(),
      per_page: perPage.toString(),
      ...(orientation && { orientation }),
    });

    const response = await fetch(
      `https://api.unsplash.com/search/photos?${params}`,
      {
        headers: {
          Authorization: `Client-ID ${apiKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();

    const items: StockMediaItem[] = data.results.map((photo: any) => ({
      id: photo.id,
      type: "image" as MediaType,
      provider: "unsplash" as MediaProvider,
      thumbnail: photo.urls.thumb,
      preview: photo.urls.small,
      fullUrl: photo.urls.regular,
      downloadUrl: photo.urls.full,
      width: photo.width,
      height: photo.height,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
      alt: photo.alt_description,
      tags: photo.tags?.map((t: any) => t.title) || [],
    }));

    return {
      items,
      totalResults: data.total,
      page,
      perPage,
      hasMore: page * perPage < data.total,
    };
  } catch (error) {
    console.error("Unsplash search failed:", error);
    return getDemoResults(query, type, page, perPage);
  }
}

/**
 * Search Pixabay API
 */
async function searchPixabay(
  query: string,
  type: MediaType,
  page: number,
  perPage: number,
  orientation?: string
): Promise<StockMediaSearchResult> {
  const apiKey = process.env.NEXT_PUBLIC_PIXABAY_API_KEY;

  if (!apiKey) {
    console.warn("Pixabay API key not configured, using demo data");
    return getDemoResults(query, type, page, perPage);
  }

  try {
    const endpoint = type === "video"
      ? "https://pixabay.com/api/videos/"
      : "https://pixabay.com/api/";

    const params = new URLSearchParams({
      key: apiKey,
      q: query,
      page: page.toString(),
      per_page: perPage.toString(),
      ...(orientation && { orientation }),
    });

    const response = await fetch(`${endpoint}?${params}`);

    if (!response.ok) {
      throw new Error(`Pixabay API error: ${response.status}`);
    }

    const data = await response.json();

    const items: StockMediaItem[] = type === "video"
      ? data.hits.map((video: any) => ({
          id: video.id.toString(),
          type: "video" as MediaType,
          provider: "pixabay" as MediaProvider,
          thumbnail: video.videos.tiny.thumbnail || `https://i.vimeocdn.com/video/${video.picture_id}_640x360.jpg`,
          preview: video.videos.small.url,
          fullUrl: video.videos.large?.url || video.videos.medium.url,
          downloadUrl: video.videos.large?.url || video.videos.medium.url,
          width: video.videos.large?.width || video.videos.medium.width,
          height: video.videos.large?.height || video.videos.medium.height,
          duration: video.duration,
          photographer: video.user,
          photographerUrl: `https://pixabay.com/users/${video.user_id}/`,
          tags: video.tags.split(", "),
        }))
      : data.hits.map((photo: any) => ({
          id: photo.id.toString(),
          type: "image" as MediaType,
          provider: "pixabay" as MediaProvider,
          thumbnail: photo.previewURL,
          preview: photo.webformatURL,
          fullUrl: photo.largeImageURL,
          downloadUrl: photo.largeImageURL,
          width: photo.imageWidth,
          height: photo.imageHeight,
          photographer: photo.user,
          photographerUrl: `https://pixabay.com/users/${photo.user_id}/`,
          tags: photo.tags.split(", "),
        }));

    return {
      items,
      totalResults: data.totalHits,
      page,
      perPage,
      hasMore: page * perPage < data.totalHits,
    };
  } catch (error) {
    console.error("Pixabay search failed:", error);
    return getDemoResults(query, type, page, perPage);
  }
}

/**
 * Get demo results when API is not available
 */
function getDemoResults(
  query: string,
  type: MediaType,
  page: number,
  perPage: number
): StockMediaSearchResult {
  // Generate placeholder items based on query
  const colors = ["3B82F6", "8B5CF6", "EC4899", "10B981", "F59E0B", "EF4444"];
  const items: StockMediaItem[] = Array.from({ length: perPage }, (_, i) => {
    const color = colors[(i + page) % colors.length];
    const id = `demo-${query}-${page}-${i}`;

    return {
      id,
      type,
      provider: "pexels" as MediaProvider,
      thumbnail: `https://placehold.co/200x200/${color}/ffffff?text=${encodeURIComponent(query)}`,
      preview: `https://placehold.co/400x300/${color}/ffffff?text=${encodeURIComponent(query)}`,
      fullUrl: `https://placehold.co/1920x1080/${color}/ffffff?text=${encodeURIComponent(query)}`,
      downloadUrl: `https://placehold.co/1920x1080/${color}/ffffff?text=${encodeURIComponent(query)}`,
      width: 1920,
      height: 1080,
      duration: type === "video" ? 10 : undefined,
      photographer: "Demo User",
      photographerUrl: "#",
      alt: `${query} placeholder`,
      tags: [query, "demo", "placeholder"],
    };
  });

  return {
    items,
    totalResults: 100,
    page,
    perPage,
    hasMore: page < 5,
  };
}

/**
 * Get popular/trending media
 */
export async function getPopularMedia(
  type: MediaType = "image",
  provider: MediaProvider = "pexels"
): Promise<StockMediaSearchResult> {
  return searchStockMedia({
    query: "trending",
    type,
    provider,
    page: 1,
    perPage: 20,
  });
}

/**
 * Get curated collection
 */
export async function getCuratedCollection(
  category: keyof typeof CURATED_COLLECTIONS,
  type: MediaType = "image"
): Promise<StockMediaSearchResult> {
  const queries = CURATED_COLLECTIONS[category];
  const query = queries[Math.floor(Math.random() * queries.length)];

  return searchStockMedia({
    query,
    type,
    page: 1,
    perPage: 20,
  });
}
