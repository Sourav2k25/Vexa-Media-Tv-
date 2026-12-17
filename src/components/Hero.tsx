import React from 'react';
import { ArrowRight, Play, Film, Sliders, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { YouTubePlayer } from './YouTubePlayer';
import heroShowreelThumbnail from '../assets/images/regenerated_image_1787561421023.jpg';

interface HeroProps {
  onOpenShowreelModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShowreelModal }) => {
  return (
    <section 
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#F8F8FA]"
    >
      {/* Subtle Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Soft ambient indigo glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[400px] md:h-[550px] bg-gradient-to-tr from-indigo-100/50 via-purple-50/40 to-transparent rounded-full blur-[100px] opacity-70" />
        
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-noise opacity-30" />

        {/* Abstract keyframe guides */}
        <div className="hidden lg:block absolute top-36 left-12 opacity-25">
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#5B21B6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5B21B6]" />
            <span>00:00:00:00 [TIMELINE_ACTIVE]</span>
          </div>
          <div className="w-48 h-[1px] bg-gradient-to-r from-[#5B21B6] to-transparent mt-1" />
        </div>

        <div className="hidden lg:block absolute top-48 right-16 opacity-25">
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#52525B]">
            <Sliders className="w-3.5 h-3.5" />
            <span>4K_PRORES_422_HQ • 60FPS</span>
          </div>
          <div className="w-56 h-[1px] bg-gradient-to-l from-black/20 to-transparent mt-1" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Studio Tag Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full animate-pulse" />
            <span>2026 Creative Showreel</span>
            <span className="text-[#A1A1AA]">•</span>
            <span className="text-[#52525B] font-medium hidden sm:inline lowercase first-letter:uppercase">
              Intake open
            </span>
          </div>

          {/* Large Headline */}
          <h1 
            id="hero-headline"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-bold text-[#111111] tracking-tight leading-[1.05] mb-6 text-balance"
          >
            Professional Video Editing That Makes Your Content{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B21B6] to-[#8B5CF6]">
              Stand Out
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg md:text-xl text-[#52525B] max-w-2xl font-normal leading-relaxed text-balance mb-8 md:mb-10">
            Vexa Media is a professional video editing agency helping content creators, YouTubers, podcasters, and businesses turn raw footage into high-retention stories.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
            <a
              href="#work"
              id="hero-view-work-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111111] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all shadow-md group"
            >
              <span>VIEW OUR WORK</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              id="hero-start-project-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-black/10 bg-white rounded-full text-xs font-semibold uppercase tracking-wider text-[#111111] hover:bg-black/5 transition-all shadow-sm"
            >
              <span>START A PROJECT</span>
            </a>

            <button
              type="button"
              id="hero-play-showreel-btn"
              onClick={onOpenShowreelModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-xs font-semibold text-[#5B21B6] bg-indigo-50 hover:bg-indigo-100/70 transition-all cursor-pointer uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>WATCH REEL (1:20)</span>
            </button>
          </div>

          {/* Clean Metric Counters */}
          <div className="pt-8 border-t border-black/5 grid grid-cols-3 gap-6 sm:gap-16 w-full max-w-xl mb-8">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">1000+</div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A] mt-1 font-medium">Projects Edited</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">5+</div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A] mt-1 font-medium">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">50+</div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A] mt-1 font-medium">Active Clients</div>
            </div>
          </div>
        </div>

        {/* Cinematic Hero Showreel Container */}
        <div className="max-w-5xl mx-auto mt-4">
          <div className="flex items-center justify-between px-2 mb-3">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#5B21B6]" />
              <span className="text-xs uppercase tracking-widest font-bold text-[#111111]">
                VEXA MEDIA / SHOWREEL 2026
              </span>
            </div>
            <span className="text-xs text-[#71717A] font-medium hidden sm:inline">
              Cinematic Cut • Sound Design • 4K
            </span>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-black/5 bg-white">
            <YouTubePlayer
              youtubeUrl={siteConfig.showreelYoutubeUrl}
              title={siteConfig.showreelTitle}
              altText="Vexa Media 2026 professional video editing agency showreel thumbnail"
              priority={true}
              thumbnailOverride={heroShowreelThumbnail}
              badgeText="Agency Showreel 2026"
              duration="1:20"
              onPlayClick={onOpenShowreelModal}
              className="w-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
