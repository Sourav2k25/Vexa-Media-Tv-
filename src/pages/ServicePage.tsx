import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Film,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { ServicePageData, servicePages } from '../data/servicePages';
import { projects } from '../data/projects';
import { blogPosts } from '../data/blogPosts';
import { Project } from '../types';
import { VideoCard } from '../components/VideoCard';
import { navigateTo } from '../utils/navigation';

interface ServicePageProps {
  service: ServicePageData;
  onSelectProject: (project: Project) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ service, onSelectProject }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const portfolioExamples = projects.filter((p) =>
    service.portfolioProjectIds.includes(String(p.id))
  );

  const relatedServices = servicePages.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  const relatedPosts = blogPosts.filter((post) =>
    service.relatedBlogSlugs.includes(post.slug)
  );

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F8F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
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
          <a
            href="/#services"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/#services');
            }}
            className="hover:text-[#5B21B6] transition-colors font-medium"
          >
            Services
          </a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-semibold truncate">
            {service.seoTitle.replace(' | Vexa Media', '')}
          </span>
        </nav>

        {/* Hero Block */}
        <div className="max-w-4xl mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-3">
            {service.eyebrow} · Vexa Media
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.08] mb-6">
            {service.h1}
          </h1>
          <p className="text-base sm:text-xl text-[#52525B] leading-relaxed mb-8">
            {service.heroSummary}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all shadow-lg shadow-indigo-500/20"
            >
              <span>Start a Project With Vexa Media</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#work');
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#111111] border border-black/10 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-all"
            >
              <Film className="w-4 h-4 text-[#5B21B6]" />
              <span>View Full Portfolio</span>
            </a>
          </div>
        </div>

        {/* Service Overview & Who It Helps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-xs space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              How Vexa Media Approaches {service.seoTitle.replace(' | Vexa Media', '')}
            </h2>
            {service.overviewParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-4 border-t border-black/5 flex items-start gap-3 text-xs sm:text-sm text-[#52525B]">
              <Clock className="w-4 h-4 text-[#5B21B6] flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#111111]">Workflow & Turnaround:</strong> {service.workflowNote}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-xs flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight mb-5">
                Who This Service Is Built For
              </h2>
              <ul className="space-y-3.5">
                {service.whoItIsFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#52525B] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#5B21B6] flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-black/5">
              <p className="text-xs text-[#71717A] mb-2">
                Serving creators and teams in the USA, UK, Canada, Australia, and Europe.
              </p>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/about');
                }}
                className="text-xs font-bold text-[#5B21B6] hover:underline inline-flex items-center gap-1"
              >
                <span>Learn about the Vexa Media studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Benefits & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight mb-6">
              Key Editing Benefits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {service.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-black/5 shadow-xs space-y-2"
                >
                  <h3 className="text-base font-bold text-[#111111]">{benefit.title}</h3>
                  <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#111111] text-white flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-indigo-300 font-bold mb-2">
                Included Deliverables
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight mb-6">
                What You Receive
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/#contact');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all"
              >
                <span>Request Quote & Sample Timeline</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Relevant Portfolio Examples */}
        {portfolioExamples.length > 0 && (
          <section aria-labelledby="service-portfolio-heading" className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-2">
                  Verified Work
                </p>
                <h2
                  id="service-portfolio-heading"
                  className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight"
                >
                  Selected Portfolio Examples
                </h2>
              </div>
              <a
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/#work');
                }}
                className="text-xs font-bold text-[#5B21B6] hover:underline inline-flex items-center gap-1"
              >
                <span>Browse all {projects.length} portfolio projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioExamples.map((project) => (
                <VideoCard key={project.id} project={project} onSelect={onSelectProject} />
              ))}
            </div>
          </section>
        )}

        {/* FAQs Section */}
        <section aria-labelledby="service-faq-heading" className="mb-20">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-2">
              Common Questions
            </p>
            <h2
              id="service-faq-heading"
              className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3 max-w-4xl">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-black/5 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5B21B6] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-xs sm:text-sm text-[#52525B] leading-relaxed border-t border-black/5">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Internal Links: Related Services & Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-white border border-black/5 shadow-xs">
            <h2 className="text-lg font-bold text-[#111111] mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#5B21B6]" />
              <span>Related Video Editing Services</span>
            </h2>
            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={rel.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(rel.path);
                  }}
                  className="block p-4 rounded-2xl bg-[#F8F8FA] hover:bg-indigo-50/50 border border-black/5 transition-colors"
                >
                  <div className="text-sm font-bold text-[#111111]">
                    {rel.seoTitle.replace(' | Vexa Media', '')}
                  </div>
                  <p className="text-xs text-[#52525B] mt-1 line-clamp-2">{rel.seoDescription}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-black/5 shadow-xs">
            <h2 className="text-lg font-bold text-[#111111] mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5B21B6]" />
              <span>Recommended Reading From Vexa Media</span>
            </h2>
            <div className="space-y-3">
              {relatedPosts.map((post) => (
                <a
                  key={post.slug}
                  href={post.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(post.path);
                  }}
                  className="block p-4 rounded-2xl bg-[#F8F8FA] hover:bg-indigo-50/50 border border-black/5 transition-colors"
                >
                  <div className="text-sm font-bold text-[#111111]">{post.title}</div>
                  <p className="text-xs text-[#52525B] mt-1">
                    {post.category} · {post.readTime}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#5B21B6] to-[#4C1D95] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Ready to Upgrade Your Video Post-Production?
            </h2>
            <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Share your channel link or raw footage brief with Vexa Media and receive a clear timeline within 24 hours.
            </p>
          </div>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/#contact');
            }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#111111] text-xs font-bold uppercase tracking-wider hover:bg-zinc-100 transition-colors flex-shrink-0"
          >
            <span>Book Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
