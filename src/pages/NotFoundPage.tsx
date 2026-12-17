import React from 'react';
import { ArrowLeft, Film, BookOpen, Compass } from 'lucide-react';
import { navigateTo } from '../utils/navigation';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="pt-36 pb-28 bg-[#F8F8FA] min-h-[75vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-3">
          Error 404 · Page Not Found
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111111] tracking-tight mb-4">
          This Page Could Not Be Found
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed mb-8">
          The URL you requested does not exist or may have moved. Explore Vexa Media’s video editing services, portfolio, or studio guides below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
          <a
            href="/services/youtube-video-editing"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/services/youtube-video-editing');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#111111] border border-black/10 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-colors"
          >
            <Film className="w-4 h-4 text-[#5B21B6]" />
            <span>YouTube Editing</span>
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/about');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#111111] border border-black/10 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-colors"
          >
            <Compass className="w-4 h-4 text-[#5B21B6]" />
            <span>About Vexa Media</span>
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/blog');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#111111] border border-black/10 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#5B21B6]" />
            <span>Blog Guides</span>
          </a>
        </div>
      </div>
    </div>
  );
};
