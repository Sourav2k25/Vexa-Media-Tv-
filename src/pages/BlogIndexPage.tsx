import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronRight, Clock } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import { navigateTo } from '../utils/navigation';

export const BlogIndexPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))];

  const visiblePosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F8F8FA]">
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
          <span className="text-[#111111] font-semibold">Blog & Insights</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#5B21B6] mb-3">
            Vexa Media Editorial Journal
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight mb-4">
            Video Editing Insights, Retention Strategy & Production Guides
          </h1>
          <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
            Practical frameworks from the Vexa Media editing team on YouTube pacing, podcast post-production, short-form storytelling, and hiring the right editor.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-white shadow-xs'
                  : 'bg-white text-[#52525B] border border-black/5 hover:border-black/20 hover:text-[#111111]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visiblePosts.map((post) => (
            <article
              key={post.slug}
              className="p-7 rounded-3xl bg-white border border-black/5 shadow-xs hover:shadow-xl hover:border-[#5B21B6]/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#71717A] font-medium mb-4">
                  <span className="text-[#5B21B6] font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#111111] group-hover:text-[#5B21B6] transition-colors leading-snug mb-3">
                  <a
                    href={post.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(post.path);
                    }}
                  >
                    {post.title}
                  </a>
                </h2>

                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                <span className="text-[11px] text-[#71717A]">{post.publishedDate}</span>
                <a
                  href={post.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(post.path);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#5B21B6] transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
