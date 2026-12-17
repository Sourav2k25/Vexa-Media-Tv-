import React, { useEffect } from 'react';
import { X, ExternalLink, Tag, Sparkles, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { Project } from '../types';
import { getYouTubeEmbedUrl } from '../utils/youtube';

interface VideoModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  project,
  isOpen,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext
}) => {
  // ESC key listener & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev && hasPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext && hasNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!isOpen || !project) return null;

  const handleCopyLink = () => {
    if (navigator.clipboard && project.youtubeUrl) {
      navigator.clipboard.writeText(project.youtubeUrl);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/75 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FFFFFF] rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border border-black/10 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-black/5 bg-[#F8F8FA]">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-[#5B21B6]">
              {project.category}
            </span>
            <span className="text-xs text-[#52525B] font-medium hidden sm:inline">
              Client: {project.client} • {project.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasPrev && onPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="p-1.5 rounded-full text-[#52525B] hover:text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
                title="Previous project (←)"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {hasNext && onNext && (
              <button
                type="button"
                onClick={onNext}
                className="p-1.5 rounded-full text-[#52525B] hover:text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
                title="Next project (→)"
                aria-label="Next project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-[#52525B] hover:text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
              title="Close modal (Esc)"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Section */}
        <div className="relative w-full aspect-video bg-black flex-shrink-0">
          <iframe
            src={getYouTubeEmbedUrl(project.youtubeUrl, true)}
            title={project.title}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Project Metadata & Details Section */}
        <div className="p-5 md:p-7 overflow-y-auto bg-white">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h3 id="video-modal-title" className="text-xl md:text-2xl font-bold text-[#111111] tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm md:text-base text-[#52525B] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 flex-shrink-0">
              {project.highlightMetric && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-[#5B21B6] border border-indigo-100/50">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{project.highlightMetric}</span>
                </div>
              )}
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#111111] bg-[#F8F8FA] hover:bg-black hover:text-white transition-colors border border-black/5 shadow-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in YouTube</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#52525B] hover:text-[#111111] hover:bg-[#F8F8FA] transition-colors cursor-pointer border border-black/5 shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="mt-5 pt-4 border-t border-black/5 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#71717A] font-medium flex items-center gap-1">
                <Tag className="w-3 h-3" /> Disciplines:
              </span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#F8F8FA] text-[#52525B] border border-black/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
