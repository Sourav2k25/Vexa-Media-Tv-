import React from 'react';
import { Film, Smartphone, Tv, Mic, Layers, RefreshCw, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { servicePages } from '../data/servicePages';
import { navigateTo } from '../utils/navigation';

const iconMap: Record<string, React.ReactNode> = {
  Film: <Film className="w-5 h-5" />,
  Smartphone: <Smartphone className="w-5 h-5" />,
  Tv: <Tv className="w-5 h-5" />,
  Mic: <Mic className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  RefreshCw: <RefreshCw className="w-5 h-5" />
};

const servicePageLinkMap: Record<string, string> = {
  'long-form': '/services/corporate-video-editing',
  'short-form': '/services/short-form-video-editing',
  'youtube-editing': '/services/youtube-video-editing',
  'podcast-editing': '/services/podcast-video-editing',
  'motion-graphics': '/services/corporate-video-editing',
  'content-repurposing': '/services/social-media-video-editing'
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-[#FFFFFF] border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Our Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            Professional Video Editing Services
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            Complete end-to-end post-production tailored for content creators, YouTubers, podcasters, high-growth startups, and global brands.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => {
            const detailPath = servicePageLinkMap[service.id];
            return (
              <div
                key={service.id}
                id={`service-block-${service.id}`}
                className="group relative p-7 rounded-3xl bg-[#F8F8FA] hover:bg-white border border-black/5 hover:border-[#5B21B6]/30 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#5B21B6] text-[#111111] group-hover:text-white border border-black/5 flex items-center justify-center transition-all duration-300 shadow-xs">
                      {iconMap[service.iconName] || <Film className="w-5 h-5" />}
                    </div>
                    <span className="px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold bg-white text-[#71717A] border border-black/5 group-hover:border-[#5B21B6]/20">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-xl font-bold text-[#111111] mb-2 group-hover:text-[#5B21B6] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#111111]/80 mb-3">
                    {service.shortDesc}
                  </p>
                  <p className="text-xs text-[#52525B] leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 pt-4 border-t border-black/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#71717A] mb-2">Key Highlights</p>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#52525B]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5B21B6] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Links */}
                <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#5B21B6] transition-colors"
                  >
                    <span>Inquire for {service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  {detailPath && (
                    <a
                      href={detailPath}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(detailPath);
                      }}
                      className="text-[11px] font-semibold text-[#5B21B6] hover:underline whitespace-nowrap"
                    >
                      Details →
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Service Landing Pages Directory */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#F8F8FA] border border-black/5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111]">
                Explore Dedicated Service Guides
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B]">
                Review detailed deliverables, workflows, FAQs, and portfolio examples by editing format.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {servicePages.map((sp) => (
              <a
                key={sp.slug}
                href={sp.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(sp.path);
                }}
                className="p-3.5 rounded-2xl bg-white border border-black/5 hover:border-[#5B21B6]/30 hover:text-[#5B21B6] transition-all flex items-center justify-between text-xs font-semibold text-[#111111]"
              >
                <span className="truncate">{sp.seoTitle.replace(' Services | Vexa Media', '').replace(' | Vexa Media', '')}</span>
                <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 text-[#5B21B6]" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
