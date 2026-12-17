import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import { BlogPost, blogPosts } from '../data/blogPosts';
import { navigateTo } from '../utils/navigation';

interface BlogPostPageProps {
  post: BlogPost;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post }) => {
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F8F8FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/blog');
            }}
            className="hover:text-[#5B21B6] transition-colors font-medium"
          >
            Blog
          </a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-semibold truncate">{post.title}</span>
        </nav>

        {/* Article Container */}
        <article className="p-7 sm:p-12 rounded-3xl bg-white border border-black/5 shadow-xs">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#71717A] mb-4">
            <span className="font-mono font-bold uppercase tracking-wider text-[#5B21B6]">
              {post.category}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>·</span>
            <time dateTime={post.publishedDate}>{post.publishedDate}</time>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-[1.12] mb-6">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#52525B] leading-relaxed pb-8 border-b border-black/5">
            {post.intro}
          </p>

          <div className="py-8 space-y-8">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                        <CheckCircle2 className="w-4 h-4 text-[#5B21B6] flex-shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaway Callout */}
          <div className="p-6 rounded-2xl bg-[#F8F8FA] border border-[#5B21B6]/20 mb-8">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-1.5">
              Key Takeaway
            </p>
            <p className="text-sm sm:text-base font-medium text-[#111111] leading-relaxed">
              {post.keyTakeaway}
            </p>
          </div>

          {/* Service Link & Contact CTA */}
          <div className="pt-6 border-t border-black/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <a
              href={`/services/${post.relatedServiceSlug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/services/${post.relatedServiceSlug}`);
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#5B21B6] hover:underline"
            >
              <span>{post.relatedServiceLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-colors"
            >
              <span>Work With Vexa Media</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </article>

        {/* More Articles */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#111111]">More From Vexa Media</h2>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B21B6] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Articles</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedPosts.map((rel) => (
              <a
                key={rel.slug}
                href={rel.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(rel.path);
                }}
                className="p-5 rounded-2xl bg-white border border-black/5 hover:border-[#5B21B6]/30 transition-all shadow-xs"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B21B6] mb-1">
                  {rel.category}
                </p>
                <h3 className="text-sm font-bold text-[#111111] leading-snug">{rel.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
