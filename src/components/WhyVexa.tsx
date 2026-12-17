import React from 'react';
import { Sparkles, Activity, Wand2, Clock, Compass, ShieldCheck } from 'lucide-react';
import { whyVexaPillars } from '../data/whyVexa';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Wand2: <Wand2 className="w-5 h-5" />,
  Clock: <Clock className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />
};

export const WhyVexa: React.FC = () => {
  return (
    <section id="why-vexa" className="py-20 md:py-32 bg-[#FFFFFF] border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
              <span>Agency Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
              More Than Just Cutting Clips.
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
              We approach every edit with an editorial mindset, algorithmic awareness, and uncompromised craftsmanship.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8F8FA] border border-black/5 flex items-center gap-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#5B21B6] text-white flex items-center justify-center font-bold text-lg shadow-sm">
              V
            </div>
            <div>
              <p className="text-xs font-bold text-[#111111]">Studio Standard Guarantee</p>
              <p className="text-[11px] text-[#52525B]">Dedicated lead editor on every project.</p>
            </div>
          </div>
        </div>

        {/* 5 Feature Blocks Layout (2 large + 3 standard cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyVexaPillars.map((pillar, index) => {
            const isFeatured = index === 0 || index === 1;
            return (
              <div
                key={pillar.id}
                id={`why-pillar-${pillar.id}`}
                className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  isFeatured 
                    ? 'bg-gradient-to-b from-[#F8F8FA] to-white lg:col-span-1 border-[#5B21B6]/20 shadow-md' 
                    : 'bg-[#F8F8FA] hover:bg-white border-black/5 hover:border-[#5B21B6]/30 hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#5B21B6] border border-black/5 flex items-center justify-center shadow-xs">
                      {iconMap[pillar.icon] || <Sparkles className="w-5 h-5" />}
                    </div>
                    {pillar.statBadge && (
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white text-[#111111] border border-black/5">
                        {pillar.statBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#111111] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#5B21B6] mb-3">
                    {pillar.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
                  PILLAR 0{index + 1}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
