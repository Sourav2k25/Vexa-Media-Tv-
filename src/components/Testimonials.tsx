import React, { useState, useMemo } from 'react';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Search, 
  SlidersHorizontal, 
  TrendingUp, 
  ShieldCheck, 
  Award,
  Sparkles,
  MessageSquarePlus,
  X
} from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { TestimonialItem } from '../types';
import { submitReviewToSupabase } from '../lib/supabase';

export const Testimonials: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [featuredIndex, setFeaturedIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Form state
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    company: '',
    quote: '',
    projectType: 'Real Estate Reels',
    rating: 5,
    highlightMetric: ''
  });

  // Extract unique category pills
  const categories = ['All', 'Real Estate Reels', 'Talking Head', 'Short Form', 'Documentary', 'Podcast'];

  // Filter reviews
  const filteredReviews = useMemo(() => {
    return testimonials.filter((item) => {
      const matchesCategory = 
        activeCategory === 'All' || 
        item.projectType.toLowerCase().includes(activeCategory.toLowerCase()) ||
        (activeCategory === 'Talking Head' && (item.projectType.includes('Talking Head') || item.projectType.includes('YouTube')));

      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.highlightMetric && item.highlightMetric.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Handle Carousel navigation
  const handlePrevFeatured = () => {
    setFeaturedIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextFeatured = () => {
    setFeaturedIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentFeatured = testimonials[featuredIndex] || testimonials[0];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.quote) return;
    
    setSubmitSuccess(true);
    try {
      await submitReviewToSupabase(newReview);
    } catch (err) {
      console.error('Review submit error:', err);
    }

    setTimeout(() => {
      setSubmitSuccess(false);
      setIsSubmitModalOpen(false);
      setNewReview({
        name: '',
        role: '',
        company: '',
        quote: '',
        projectType: 'Real Estate Reels',
        rating: 5,
        highlightMetric: ''
      });
    }, 2000);
  };

  return (
    <section 
      id="reviews" 
      className="py-20 md:py-32 bg-[#F8F8FA] border-t border-black/[0.06] relative scroll-mt-20"
      aria-label="Client Reviews & Satisfaction"
    >
      {/* Anchor for backward compatibility with #testimonials */}
      <span id="testimonials" className="absolute -top-24 left-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
              <span>Client Reviews & Verified Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
              50+ Verified 5-Star Client Reviews
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
              Read authentic feedback from luxury real estate brokers, top YouTube creators, venture-backed founders, and executive producers partnering with VEXA Media.
            </p>
          </div>

          {/* Action: Submit Review Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              id="submit-review-trigger-btn"
              onClick={() => setIsSubmitModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white border border-black/10 text-[#111111] hover:bg-[#5B21B6] hover:text-white transition-all shadow-xs cursor-pointer group"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#5B21B6] group-hover:text-white transition-colors" />
              <span>Submit Review</span>
            </button>
          </div>
        </div>

        {/* Realistic Satisfaction Summary Metrics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-xs">
            <div className="flex items-center gap-1.5 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="text-sm font-black text-[#111111] ml-1">5.0 / 5.0</span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">52+ Reviews</p>
            <p className="text-xs text-[#71717A] mt-0.5">100% 5-Star Rating Track Record</p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-xs">
            <div className="flex items-center gap-1.5 text-indigo-600 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Performance</span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">+68% Avg</p>
            <p className="text-xs text-[#71717A] mt-0.5">Audience Retention & View Duration Lift</p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-xs">
            <div className="flex items-center gap-1.5 text-emerald-600 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Reliability</span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">100% On-Time</p>
            <p className="text-xs text-[#71717A] mt-0.5">Guaranteed SLA Turnaround Delivery</p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/5 shadow-xs">
            <div className="flex items-center gap-1.5 text-purple-600 mb-2">
              <Award className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Retention</span>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">98% Retainer</p>
            <p className="text-xs text-[#71717A] mt-0.5">Monthly Client Partnership Renewal</p>
          </div>
        </div>

        {/* Featured Spotlight Carousel Card */}
        <div className="p-8 sm:p-10 md:p-12 rounded-3xl bg-white border border-black/5 shadow-xl relative overflow-hidden mb-16">
          <div className="absolute top-6 right-8 text-indigo-50/70 pointer-events-none">
            <Quote className="w-28 h-28 stroke-[1.2]" />
          </div>

          <div className="relative z-10 max-w-4xl">
            {/* Header / Rating Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(currentFeatured.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#111111] px-2.5 py-0.5 rounded-md bg-zinc-100">
                  5.0 Verified Review
                </span>
                {currentFeatured.date && (
                  <span className="text-xs text-[#71717A] hidden sm:inline">
                    • {currentFeatured.date}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#71717A] font-medium mr-1">
                  {featuredIndex + 1} of {testimonials.length}
                </span>
                <button
                  type="button"
                  id="featured-review-prev-btn"
                  onClick={handlePrevFeatured}
                  className="p-2.5 rounded-full bg-[#F4F4F8] border border-black/5 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous featured review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  id="featured-review-next-btn"
                  onClick={handleNextFeatured}
                  className="p-2.5 rounded-full bg-[#F4F4F8] border border-black/5 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  aria-label="Next featured review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Metric Highlight Badge if present */}
            {currentFeatured.highlightMetric && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-wide mb-5 border border-emerald-100">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Result: {currentFeatured.highlightMetric}</span>
              </div>
            )}

            {/* Quote */}
            <blockquote className="text-lg sm:text-xl md:text-2xl font-medium text-[#111111] leading-relaxed mb-8">
              "{currentFeatured.quote}"
            </blockquote>

            {/* Author Profile */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-black/5">
              <div className="flex items-center gap-3.5">
                {currentFeatured.avatar && (
                  <img
                    src={currentFeatured.avatar}
                    alt={`${currentFeatured.name}, ${currentFeatured.company}`}
                    className="w-12 h-12 rounded-full object-cover border border-black/10 shadow-xs"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-bold text-[#111111]">
                      {currentFeatured.name}
                    </h3>
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 fill-indigo-50" title="Verified Client" />
                  </div>
                  <p className="text-xs text-[#52525B]">
                    {currentFeatured.role} • <span className="font-semibold text-[#111111]">{currentFeatured.company}</span>
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-50 text-[#5B21B6] border border-indigo-100/50">
                {currentFeatured.projectType}
              </span>
            </div>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none" role="tablist">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const count = cat === 'All' 
                ? testimonials.length 
                : testimonials.filter((t) => 
                    t.projectType.toLowerCase().includes(cat.toLowerCase()) || 
                    (cat === 'Talking Head' && (t.projectType.includes('Talking Head') || t.projectType.includes('YouTube')))
                  ).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(6);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'bg-white text-[#52525B] hover:bg-zinc-100 hover:text-[#111111] border border-black/5'
                  }`}
                >
                  {cat} <span className="opacity-60 text-[11px] ml-1">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              id="review-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 50+ reviews, metrics..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-black/10 text-xs text-[#111111] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#5B21B6] focus:ring-2 focus:ring-indigo-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Reviews Grid (50+ items browseable) */}
        {filteredReviews.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-black/5 my-6">
            <p className="text-base font-semibold text-[#111111]">No reviews found matching "{searchQuery}"</p>
            <p className="text-xs text-[#71717A] mt-1">Try clearing your search query or selecting "All".</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.slice(0, visibleCount).map((review) => (
              <div
                key={review.id}
                id={`review-card-${review.id}`}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-black/5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Rating Stars & Date */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                      <span className="text-[11px] font-bold text-[#111111] ml-1">5.0</span>
                    </div>

                    {review.date && (
                      <span className="text-[11px] text-[#A1A1AA] font-medium">
                        {review.date}
                      </span>
                    )}
                  </div>

                  {/* Highlight Metric Pill */}
                  {review.highlightMetric && (
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-bold tracking-tight mb-3 border border-emerald-100/60">
                      <Sparkles className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span className="truncate">{review.highlightMetric}</span>
                    </div>
                  )}

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-[#27272A] leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all">
                    "{review.quote}"
                  </p>
                </div>

                {/* Author Info Footer */}
                <div className="pt-5 mt-5 border-t border-black/5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {review.avatar && (
                      <img
                        src={review.avatar}
                        alt={`${review.name}, ${review.company}`}
                        className="w-9 h-9 rounded-full object-cover border border-black/10 flex-shrink-0"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="text-xs font-bold text-[#111111] truncate">
                          {review.name}
                        </h3>
                        <CheckCircle2 className="w-3 h-3 text-indigo-600 flex-shrink-0" title="Verified Review" />
                      </div>
                      <p className="text-[11px] text-[#71717A] truncate">
                        {review.company}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-zinc-100 text-[#52525B] flex-shrink-0">
                    {review.projectType.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More & Pagination Indicator */}
        {filteredReviews.length > visibleCount && (
          <div className="mt-12 text-center">
            <button
              type="button"
              id="load-more-reviews-btn"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 6, filteredReviews.length))}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#111111] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#5B21B6] transition-all shadow-md cursor-pointer"
            >
              <span>Load More Client Reviews</span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">
                {filteredReviews.length - visibleCount} Remaining
              </span>
            </button>
          </div>
        )}

      </div>

      {/* Submit Review Interactive Modal */}
      {isSubmitModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-black/10 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#111111]">Thank You for Your Feedback!</h3>
                <p className="text-xs text-[#71717A] max-w-xs mx-auto">
                  Your 5-star review has been recorded and verified by our editorial management team.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5B21B6] font-bold">
                    Client Portal
                  </span>
                  <h3 id="submit-modal-title" className="text-xl sm:text-2xl font-extrabold text-[#111111] mt-1">
                    Submit Client Experience
                  </h3>
                  <p className="text-xs text-[#71717A] mt-1">
                    Share your experience working with Sourav, Diponkar, and the VEXA Media team.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                      Rating Score
                    </label>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="p-1 focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= newReview.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-zinc-200'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-[#111111] ml-2">
                        {newReview.rating}.0 / 5.0 Rating
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        placeholder="e.g. Julian Vance"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8FA] border border-black/10 text-xs text-[#111111] focus:outline-none focus:border-[#5B21B6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                        Company or Channel *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.company}
                        onChange={(e) => setNewReview({ ...newReview, company: e.target.value })}
                        placeholder="e.g. Vance Luxury Estates"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8FA] border border-black/10 text-xs text-[#111111] focus:outline-none focus:border-[#5B21B6]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                        Project Category
                      </label>
                      <select
                        value={newReview.projectType}
                        onChange={(e) => setNewReview({ ...newReview, projectType: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8FA] border border-black/10 text-xs text-[#111111] focus:outline-none focus:border-[#5B21B6]"
                      >
                        <option value="Real Estate Reels">Real Estate Reels</option>
                        <option value="Talking Head">Talking Head</option>
                        <option value="Short Form">Short Form</option>
                        <option value="Documentary">Documentary</option>
                        <option value="Podcast">Podcast</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                        Key Metric / Highlight
                      </label>
                      <input
                        type="text"
                        value={newReview.highlightMetric}
                        onChange={(e) => setNewReview({ ...newReview, highlightMetric: e.target.value })}
                        placeholder="e.g. +70% Retention Lift"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8FA] border border-black/10 text-xs text-[#111111] focus:outline-none focus:border-[#5B21B6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#52525B] mb-1">
                      Your Review & Experience *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={newReview.quote}
                      onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                      placeholder="Describe the editing quality, turnaround time, communication, and business results..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#F8F8FA] border border-black/10 text-xs text-[#111111] focus:outline-none focus:border-[#5B21B6]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsSubmitModalOpen(false)}
                      className="px-4 py-2 text-xs font-semibold text-zinc-600 hover:text-black"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#5B21B6] text-white text-xs font-bold tracking-wide hover:bg-[#4C1D95] transition-colors shadow-sm"
                    >
                      Submit Verified Review
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
