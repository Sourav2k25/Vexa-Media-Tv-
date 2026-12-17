import React, { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';
import { extractYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbnail } from '../utils/youtube';

interface YouTubePlayerProps {
  youtubeUrl: string;
  title: string;
  altText?: string;
  priority?: boolean;
  thumbnailOverride?: string;
  aspectRatio?: '16/9' | '9/16' | '4/3';
  className?: string;
  autoPlayOnClick?: boolean;
  onPlayClick?: () => void;
  badgeText?: string;
  duration?: string;
}

export const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  youtubeUrl,
  title,
  altText,
  priority = false,
  thumbnailOverride,
  aspectRatio = '16/9',
  className = '',
  autoPlayOnClick = false,
  onPlayClick,
  badgeText,
  duration
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imageError, setImageError] = useState(false);

  const videoId = extractYouTubeId(youtubeUrl);
  const primaryThumb = thumbnailOverride || (videoId ? getYouTubeThumbnail(videoId, 'maxres') : '');
  const fallbackThumb = videoId ? getYouTubeThumbnail(videoId, 'hq') : '';

  const handleStartPlay = () => {
    if (onPlayClick) {
      onPlayClick();
      return;
    }
    if (autoPlayOnClick) {
      setIsPlaying(true);
    }
  };

  const aspectClass = aspectRatio === '9/16' 
    ? 'aspect-[9/16]' 
    : aspectRatio === '4/3' 
    ? 'aspect-[4/3]' 
    : 'aspect-video';

  return (
    <div 
      className={`relative w-full overflow-hidden rounded-2xl bg-[#EBEBF0] border border-black/[0.08] shadow-[0_12px_36px_-8px_rgba(0,0,0,0.08)] group ${aspectClass} ${className}`}
      id={`video-player-${videoId || 'custom'}`}
    >
      {isPlaying ? (
        <iframe
          src={getYouTubeEmbedUrl(youtubeUrl, true)}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={handleStartPlay}
          className="w-full h-full text-left relative block focus:outline-none focus:ring-2 focus:ring-[#5B21B6] focus:ring-offset-2 transition-all cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          {/* Thumbnail image with subtle zoom */}
          <img
            src={imageError ? fallbackThumb : primaryThumb}
            alt={altText || `${title} — Vexa Media video editing showcase`}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
          />

          {/* Cinematic overlay */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all z-10" />

          {/* Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none z-20">
            {badgeText && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-md text-[#111111] shadow-sm">
                <Sparkles className="w-3 h-3 text-[#5B21B6]" />
                {badgeText}
              </span>
            )}
            {duration && (
              <span className="ml-auto px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-black/70 backdrop-blur-md text-white">
                {duration}
              </span>
            )}
          </div>

          {/* Play Button Trigger */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
              <Play className="w-7 h-7 md:w-8 md:h-8 text-[#5B21B6] fill-current ml-1" />
            </div>
          </div>

          {/* Bottom Title Bar on Preview */}
          <div className="absolute bottom-4 left-5 right-5 text-white pointer-events-none z-20">
            <div className="text-[10px] font-bold text-white tracking-[0.2em] uppercase opacity-80 mb-1">
              Currently Playing
            </div>
            <p className="text-base md:text-lg font-bold text-white tracking-tight line-clamp-1">
              {title}
            </p>
          </div>
        </button>
      )}
    </div>
  );
};
