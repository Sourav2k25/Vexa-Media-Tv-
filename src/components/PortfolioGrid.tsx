import React, { useState, useMemo } from 'react';
import { Sparkles, Filter, Film } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { projects, projectCategories } from '../data/projects';
import { VideoCard } from './VideoCard';

interface PortfolioGridProps {
  onSelectProject: (project: Project) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="py-20 md:py-32 bg-[#F8F8FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
              <span>Selected Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
              Selected Work
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] mt-3 max-w-xl leading-relaxed">
              A look at the stories we've helped bring to life across YouTube, talking head masterclasses, podcasts, documentaries, and short-form platforms.
            </p>
          </div>

          <div className="text-[11px] uppercase tracking-wider font-semibold text-[#71717A] flex items-center gap-2">
            <span>Showing {filteredProjects.length} of {projects.length} curated projects</span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-black/5 shadow-xs">
            {projectCategories.map((category) => {
              const count = category === 'All' 
                ? projects.length 
                : projects.filter(p => p.category === category).length;
              
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#111111] hover:bg-[#F4F4F8]'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-black/5 text-[#71717A]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <VideoCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border border-black/5 text-[#52525B]">
            <p className="font-semibold">No projects found in this category.</p>
          </div>
        )}

        {/* Bottom Portfolio Note */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-black/5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-50 text-[#5B21B6] flex items-center justify-center font-bold flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#111111]">Need a custom editing sample for your brand?</h4>
              <p className="text-xs text-[#52525B] mt-0.5">We provide test edit turnarounds for qualifying enterprise creators and brands.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3.5 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all shadow-lg shadow-indigo-500/10 whitespace-nowrap"
          >
            Request Sample Edit →
          </a>
        </div>

      </div>
    </section>
  );
};
