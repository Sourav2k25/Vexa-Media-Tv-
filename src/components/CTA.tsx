import React from 'react';
import { ArrowRight, Sparkles, Film, Clock } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-[#FFFFFF] via-[#F5F2FF]/40 to-[#F8F8FA] border-t border-black/5 relative overflow-hidden">
      
      {/* Decorative ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#5B21B6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Ready When You Are</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.1] mb-6">
            Ready to Make Your Content Hit Different?
          </h2>

          <p className="text-lg sm:text-xl text-[#52525B] max-w-2xl mx-auto leading-relaxed mb-10">
            Let's turn your next video into something worth watching. Book a project discovery or request an introductory test edit.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all duration-200 shadow-lg shadow-indigo-500/20 group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#111111] border border-black/10 text-xs font-semibold uppercase tracking-wider hover:bg-[#F8F8FA] transition-colors shadow-xs"
            >
              <Film className="w-4 h-4 text-[#5B21B6]" />
              <span>View Our Work</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12 text-xs font-medium text-[#71717A]">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#5B21B6]" /> 24-hour reply time
            </span>
            <span>•</span>
            <span>Zero lock-in contracts</span>
            <span>•</span>
            <span>Enterprise NDAs respected</span>
          </div>

        </div>
      </div>
    </section>
  );
};
