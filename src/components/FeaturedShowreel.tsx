import React from 'react';
import { Play, Sparkles, Volume2, Maximize2, ShieldCheck, Zap } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { YouTubePlayer } from './YouTubePlayer';

interface FeaturedShowreelProps {
  onOpenShowreelModal: () => void;
}

export const FeaturedShowreel: React.FC<FeaturedShowreelProps> = ({ onOpenShowreelModal }) => {
  return (
    <section id="showreel" className="py-20 md:py-28 bg-[#FFFFFF] border-y border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
              <span>Cinematic Direction</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
              Our Work, In Motion.
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
              A selection of edits crafted around storytelling, pacing, retention, and visual impact.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenShowreelModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all shadow-sm cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>FULL SCREEN EXPERIENCE</span>
            </button>
          </div>
        </div>

        {/* Large Featured Player */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-black/5 bg-[#F8F8FA] p-2 md:p-4">
          <YouTubePlayer
            youtubeUrl={siteConfig.showreelYoutubeUrl}
            title={siteConfig.showreelTitle}
            altText="Vexa Media 4K HDR master video editing showreel preview"
            thumbnailOverride="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1600&q=80"
            badgeText="4K HDR Master Reel"
            duration="1:20"
            onPlayClick={onOpenShowreelModal}
            className="rounded-2xl shadow-inner"
          />

          {/* Reel Feature Highlights below video */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 px-2">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-black/5 shadow-xs">
              <div className="p-2 rounded-lg bg-indigo-50 text-[#5B21B6]">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#111111]">Pacing & Micro-Hooks</h3>
                <p className="text-[11px] text-[#52525B] mt-0.5">Engineered pattern interrupts to eliminate drop-off.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-black/5 shadow-xs">
              <div className="p-2 rounded-lg bg-indigo-50 text-[#5B21B6]">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#111111]">Layered Sound Design</h3>
                <p className="text-[11px] text-[#52525B] mt-0.5">Atmospheric room tone, foley SFX, and custom risers.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-black/5 shadow-xs">
              <div className="p-2 rounded-lg bg-indigo-50 text-[#5B21B6]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#111111]">Color & Brand Identity</h3>
                <p className="text-[11px] text-[#52525B] mt-0.5">Bespoke film emulation and consistent skin tone grading.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
