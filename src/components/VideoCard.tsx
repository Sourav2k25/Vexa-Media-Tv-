import React, { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';
import { Project } from '../types';
import { extractYouTubeId, getYouTubeThumbnail } from '../utils/youtube';

interface VideoCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ project, onSelect }) => {
  const [imageError, setImageError] = useState(false);
  const videoId = extractYouTubeId(project.youtubeUrl);
  
  const thumbnail = project.thumbnailOverride || (videoId ? getYouTubeThumbnail(videoId, 'maxres') : '');
  const fallbackThumb = videoId ? getYouTubeThumbnail(videoId, 'hq') : '';

  return (
    <div
      id={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-black/5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-xl hover:border-[#5B21B6]/30 transition-all duration-300 cursor-pointer"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#EAEAF0]">
        <img
          src={imageError ? fallbackThumb : thumbnail}
          alt={`${project.title} — ${project.category} video editing project by Vexa Media`}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#111111] backdrop-blur-md shadow-sm">
            {project.category}
          </span>
          {project.duration && (
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-black/70 backdrop-blur-md text-white">
              {project.duration}
            </span>
          )}
        </div>

        {/* Center Play Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/95 text-[#5B21B6] shadow-lg flex items-center justify-center transition-all duration-300 transform scale-90 opacity-90 group-hover:scale-110 group-hover:opacity-100 group-hover:bg-[#5B21B6] group-hover:text-white">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>

        {/* Bottom Metric highlight inside thumbnail */}
        {project.highlightMetric && (
          <div className="absolute bottom-3 left-3 right-3 pointer-events-none z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-white">
              <Sparkles className="w-3 h-3 text-indigo-300" />
              {project.highlightMetric}
            </span>
          </div>
        )}
      </div>

      {/* Info Container */}
      <div className="p-4 md:p-5 flex flex-col flex-grow justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#71717A] uppercase tracking-wider mb-1.5 font-medium">
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="text-base font-bold text-[#111111] leading-snug group-hover:text-[#5B21B6] transition-colors line-clamp-2">
            {project.title}
          </h3>
        </div>

        {project.tags && project.tags.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-black/5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-[#52525B] bg-[#F8F8FA] px-2 py-0.5 rounded font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
