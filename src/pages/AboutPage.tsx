import React from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Globe2, Film, Layers } from 'lucide-react';
import { Team } from '../components/Team';
import { whyVexaPillars } from '../data/whyVexa';
import { agencyStats } from '../data/siteConfig';
import { servicePages } from '../data/servicePages';
import { socialLinks } from '../data/socialLinks';
import { navigateTo } from '../utils/navigation';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-24 bg-[#F8F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#71717A]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-[#5B21B6] transition-colors font-medium"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-semibold">About Vexa Media</span>
        </nav>

        {/* Hero Statement */}
        <div className="max-w-4xl mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-3">
            About Vexa Media · Creative Post-Production Studio
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.08] mb-6">
            A Dedicated Video Editing Agency Built for Creators and Modern Brands
          </h1>
          <p className="text-base sm:text-xl text-[#52525B] leading-relaxed">
            Vexa Media helps content creators, YouTubers, podcasters, entrepreneurs, and businesses across the USA, UK, Canada, Australia, and Europe transform raw footage into engaging, high-retention visual stories.
          </p>
        </div>

        {/* Who We Are / Who We Help / Creative Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          <article className="p-8 rounded-3xl bg-white border border-black/5 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#5B21B6] flex items-center justify-center">
              <Film className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111111]">Who Vexa Media Is</h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Founded by Sourav Barua and co-managed with Diponkar, Vexa Media brings together specialized narrative editors, short-form pacing specialists, and 2D/3D motion designers under one cohesive studio workflow.
            </p>
          </article>

          <article className="p-8 rounded-3xl bg-white border border-black/5 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#5B21B6] flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111111]">Who We Help Worldwide</h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              We partner with international YouTube educators, video podcasters, real estate brands, SaaS founders, and media agencies who need dependable, remote-first post-production across global time zones.
            </p>
          </article>

          <article className="p-8 rounded-3xl bg-white border border-black/5 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#5B21B6] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111111]">Our Editing Philosophy</h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Every cut serves the story. Instead of relying on noisy templates, we combine deliberate pacing, broadcast-clean vocal audio, custom motion graphics, and platform-native framing to protect viewer attention.
            </p>
          </article>
        </div>

        {/* Verified Studio Experience */}
        <section aria-labelledby="about-metrics-heading" className="mb-16">
          <h2 id="about-metrics-heading" className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight mb-6">
            Experience & Production Scope
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {agencyStats.map((stat) => (
              <div key={stat.id} className="p-6 rounded-2xl bg-white border border-black/5 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#111111] mb-1">
                  {stat.value}
                </div>
                <h3 className="text-sm font-bold text-[#111111]">{stat.label}</h3>
                {stat.description && (
                  <p className="text-xs text-[#52525B] mt-1 leading-relaxed">{stat.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Core Services Links */}
        <section aria-labelledby="about-services-heading" className="mb-16 p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="about-services-heading" className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                What Vexa Media Provides
              </h2>
              <p className="text-sm text-[#52525B] mt-2">
                Explore our specialized post-production services built for organic growth and brand clarity.
              </p>
            </div>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#work');
              }}
              className="text-xs font-bold text-[#5B21B6] hover:underline inline-flex items-center gap-1"
            >
              <span>Inspect Real Portfolio Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicePages.map((service) => (
              <a
                key={service.slug}
                href={service.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(service.path);
                }}
                className="p-5 rounded-2xl bg-[#F8F8FA] hover:bg-indigo-50/40 border border-black/5 hover:border-[#5B21B6]/30 transition-all"
              >
                <h3 className="text-base font-bold text-[#111111] mb-1.5">
                  {service.seoTitle.replace(' | Vexa Media', '')}
                </h3>
                <p className="text-xs text-[#52525B] leading-relaxed">{service.seoDescription}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Five Pillars of Our Craft */}
        <section aria-labelledby="about-pillars-heading" className="mb-12">
          <h2 id="about-pillars-heading" className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight mb-6">
            Five Pillars Behind Every Edit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyVexaPillars.map((pillar) => (
              <div key={pillar.id} className="p-6 rounded-2xl bg-white border border-black/5 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5B21B6]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{pillar.tagline}</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Existing Team Section Preserved */}
      <Team />

      {/* Verified Brand Profiles & CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
              Connect With Vexa Media
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              Follow our verified studio channels or reach out to discuss your next video project.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#5B21B6] hover:underline"
                >
                  {social.platform} ({social.handle})
                </a>
              ))}
            </div>
          </div>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/#contact');
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-colors flex-shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
