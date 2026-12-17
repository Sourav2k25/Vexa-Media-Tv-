/**
 * Robust YouTube URL parser and embed generator
 * Supports:
 * - youtube.com/watch?v=ID
 * - youtu.be/ID
 * - youtube.com/shorts/ID
 * - youtube.com/embed/ID
 */
export function extractYouTubeId(url: string): string | null {
  if (!url) return null;

  // Trim whitespace
  const cleanUrl = url.trim();

  // If already an 11-character ID (standard YouTube ID format)
  if (/^[a-zA-Z0-9_-]{11}$/.test(cleanUrl)) {
    return cleanUrl;
  }

  // Handle youtube.com/shorts/ID
  const shortsMatch = cleanUrl.match(/(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/i);
  if (shortsMatch && shortsMatch[1]) {
    return shortsMatch[1];
  }

  // Handle youtu.be/ID
  const youtuBeMatch = cleanUrl.match(/(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
  if (youtuBeMatch && youtuBeMatch[1]) {
    return youtuBeMatch[1];
  }

  // Handle youtube.com/watch?v=ID or /embed/ID or with query parameters
  const standardMatch = cleanUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=))([a-zA-Z0-9_-]{11})/i);
  if (standardMatch && standardMatch[1]) {
    return standardMatch[1];
  }

  return null;
}

/**
 * Generates reliable YouTube thumbnail URL with fallback support
 */
export function getYouTubeThumbnail(urlOrId: string, quality: 'maxres' | 'hq' | 'mq' = 'maxres'): string {
  const videoId = extractYouTubeId(urlOrId);
  if (!videoId) {
    // Return a sleek placeholder if invalid
    return 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80';
  }

  switch (quality) {
    case 'maxres':
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    case 'hq':
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    case 'mq':
      return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    default:
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }
}

/**
 * Generates an optimized embed URL for iframe
 */
export function getYouTubeEmbedUrl(urlOrId: string, autoplay: boolean = true): string {
  const videoId = extractYouTubeId(urlOrId) || 'olYhNAQkzuA';
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    enablejsapi: '1',
    origin: typeof window !== 'undefined' ? window.location.origin : ''
  });

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}
