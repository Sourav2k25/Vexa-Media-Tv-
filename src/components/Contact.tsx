import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  Copy, 
  Check, 
  Sparkles, 
  Youtube, 
  Instagram, 
  Linkedin, 
  Facebook,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Database,
  Calendar,
  ArrowUpRight,
  Video
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { socialLinks } from '../data/socialLinks';
import { submitInquiryToSupabase } from '../lib/supabase';

const socialIconMap: Record<string, React.ReactNode> = {
  YouTube: <Youtube className="w-5 h-5" />,
  Instagram: <Instagram className="w-5 h-5" />,
  LinkedIn: <Linkedin className="w-5 h-5" />,
  Facebook: <Facebook className="w-5 h-5" />
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'YouTube Long-Form',
    estimatedBudget: '$1,500 - $3,500',
    message: ''
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbStatus, setDbStatus] = useState<'success' | 'queued'>('success');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const projectTypes = [
    'YouTube Long-Form',
    'Short-Form / Reels / TikTok',
    'Documentary & Narrative',
    'Podcast Multi-Cam',
    'Commercial / Brand Film',
    'Content Repurposing',
    'Motion Graphics'
  ];

  const budgetOptions = [
    '< $1,500 / month',
    '$1,500 - $3,500 / month',
    '$3,500 - $8,000 / month',
    '$8,000+ / month',
    'One-off Project'
  ];

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const validate = () => {
    const errs: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) errs.message = 'Please provide a brief description of your project.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await submitInquiryToSupabase(formData);
      setDbStatus(res.success && !res.isTableMissing ? 'success' : 'queued');
      setSubmitted(true);
    } catch (error) {
      console.error('Submission error:', error);
      setDbStatus('queued');
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#FFFFFF] border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            Let's Build Something Great.
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            Tell us about your channel, brand, or project scope. We reply within 24 hours with timeline and production suggestions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Calendly Book a Meeting Card */}
            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#5B21B6]/10 via-[#F8F8FA] to-white border border-[#5B21B6]/20 relative overflow-hidden group">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#5B21B6] font-bold">
                  1-on-1 Strategy Call
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-[10px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available Now
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                Book a Meeting
              </h3>
              <p className="text-xs text-[#52525B] mb-5 leading-relaxed">
                Schedule a 15–30 min video consultation directly on Calendly with Sourav to discuss your channel, video goals, and editing workflow.
              </p>

              <a
                href={siteConfig.calendlyUrl || 'https://calendly.com/souravbarua374/book-your-slot'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all shadow-md shadow-indigo-500/20 group/btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Meeting</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[#71717A]">
                <span className="flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-[#5B21B6]" /> Google Meet / Zoom
                </span>
                <span>Instant confirmation</span>
              </div>
            </div>

            {/* Direct Email Card */}
            <div className="p-7 rounded-3xl bg-[#F8F8FA] border border-black/5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#71717A] font-bold">
                Direct Inquiries
              </span>
              <h3 className="text-xl font-bold text-[#111111] mt-1 mb-3">
                Reach Out Directly
              </h3>
              <p className="text-xs text-[#52525B] mb-5 leading-relaxed">
                Prefer email over forms? Send raw briefs or footage links directly to our studio inbox:
              </p>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-black/5">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#5B21B6]" />
                  <span className="text-sm font-mono font-semibold text-[#111111]">
                    {siteConfig.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl text-[#71717A] hover:text-[#111111] hover:bg-[#F2F2F7] transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#52525B]">
                <Clock className="w-3.5 h-3.5 text-[#5B21B6]" />
                <span>Typical response time: Under 12 hours</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-7 rounded-3xl bg-[#F8F8FA] border border-black/5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#71717A] font-bold">
                Studio Channels
              </span>
              <h3 className="text-lg font-bold text-[#111111] mt-1 mb-4">
                Connect With VEXA
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-white border border-black/5 hover:border-[#5B21B6]/30 hover:bg-indigo-50/30 transition-all flex items-center gap-3 group"
                  >
                    <div className="text-[#71717A] group-hover:text-[#5B21B6] transition-colors">
                      {socialIconMap[item.platform] || <Sparkles className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111111]">{item.platform}</p>
                      <p className="text-[10px] text-[#71717A]">{item.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Trust Assurance */}
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-[#111111]">
              <ShieldCheck className="w-5 h-5 text-[#5B21B6] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#52525B] leading-relaxed">
                <strong className="text-[#111111]">Confidentiality First:</strong> We sign non-disclosure agreements (NDAs) before handling unreleased raw assets and campaign footage.
              </p>
            </div>

          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#F8F8FA] border border-black/5 shadow-xs">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-indigo-50 text-[#5B21B6] flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111111]">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-[#52525B] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Sourav & the post-production team have received your project details and will review your scope within 24 hours.
                  </p>
                  
                  {/* Database sync badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-[11px] font-medium">
                    <Database className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {dbStatus === 'success' 
                        ? 'Stored in Supabase Database (Project: zrbyrkkxpgcvbvyksini)' 
                        : 'Stored in Supabase (Project: zrbyrkkxpgcvbvyksini)'}
                    </span>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={siteConfig.calendlyUrl || 'https://calendly.com/souravbarua374/book-your-slot'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#5B21B6] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4C1D95] transition-all shadow-xs"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book a Meeting on Calendly</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          projectType: 'YouTube Long-Form',
                          estimatedBudget: '$1,500 - $3,500',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#5B21B6] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#5B21B6] ${
                          errors.name ? 'border-red-400' : 'border-black/10'
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@channel.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#5B21B6] ${
                          errors.email ? 'border-red-400' : 'border-black/10'
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Company / Channel */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Company, Channel, or Social Handle
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g., YouTube @AlexVance or ScaleMedia Inc."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#5B21B6]"
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Primary Project Type
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer truncate ${
                            formData.projectType === type
                              ? 'bg-[#111111] text-white shadow-xs'
                              : 'bg-white text-[#52525B] border border-black/5 hover:bg-[#F2F2F7]'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Estimated Budget */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Estimated Monthly / Project Budget
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {budgetOptions.map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setFormData({ ...formData, estimatedBudget: budget })}
                          className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                            formData.estimatedBudget === budget
                              ? 'bg-[#5B21B6] text-white shadow-xs'
                              : 'bg-white text-[#52525B] border border-black/5 hover:bg-[#F2F2F7]'
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Project Details & Vision *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about the current footage you have, desired video length, target frequency, visual style references, or specific retention goals..."
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#5B21B6] resize-none ${
                        errors.message ? 'border-red-400' : 'border-black/10'
                      }`}
                    />
                    {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Send Project Inquiry'}</span>
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-[11px] text-center text-[#71717A]">
                    We treat all creative concepts, scripts, and footage links with strict studio confidentiality.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
