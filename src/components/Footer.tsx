import React from 'react';
import { ArrowUp, Sparkles, Youtube, Instagram, Linkedin, Facebook } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { socialLinks } from '../data/socialLinks';
import { servicePages } from '../data/servicePages';
import vexaLogo from '../assets/images/vexa_brand_logo_1787381962573.jpg';
import { navigateTo } from '../utils/navigation';

interface FooterProps {
  onOpenShowreelModal?: () => void;
}

const socialIconMap: Record<string, React.ReactNode> = {
  YouTube: <Youtube className="w-4 h-4" />,
  Instagram: <Instagram className="w-4 h-4" />,
  LinkedIn: <Linkedin className="w-4 h-4" />,
  Facebook: <Facebook className="w-4 h-4" />
};

export const Footer: React.FC<FooterProps> = ({ onOpenShowreelModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <footer className="bg-[#111111] text-white py-16 md:py-24 border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand & Positioning */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-black flex items-center justify-center border border-white/10 flex-shrink-0">
                <img
                  src={vexaLogo}
                  alt="Vexa Media logo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Vexa Media
              </span>
            </a>

            <p className="text-base font-semibold text-white/90">
              Video Editing. Creative Direction. Content That Performs.
            </p>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Helping creators, YouTubers, podcasters, and businesses across the USA, UK, Canada, Australia, and Europe turn raw footage into high-retention stories.
            </p>

            <div className="pt-2 flex items-center gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-[#5B21B6] text-zinc-400 hover:text-white transition-colors"
                  title={item.label}
                  aria-label={item.label}
                >
                  {socialIconMap[item.platform] || <Sparkles className="w-4 h-4" />}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 font-bold">
              Services
            </p>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              {servicePages.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    onClick={(e) => handleLink(e, service.path)}
                    className="hover:text-white transition-colors"
                  >
                    {service.seoTitle.replace(' | Vexa Media', '')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 font-bold">
              Studio
            </p>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
                  About Vexa Media
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleLink(e, '/blog')} className="hover:text-white transition-colors">
                  Blog & Guides
                </a>
              </li>
              <li>
                <a href="/#work" onClick={(e) => handleLink(e, '/#work')} className="hover:text-white transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="/#team" onClick={(e) => handleLink(e, '/#team')} className="hover:text-white transition-colors">
                  Creative Team
                </a>
              </li>
              <li>
                <a href="/#process" onClick={(e) => handleLink(e, '/#process')} className="hover:text-white transition-colors">
                  5-Step Process
                </a>
              </li>
              <li>
                <a href="/#reviews" onClick={(e) => handleLink(e, '/#reviews')} className="hover:text-white transition-colors">
                  Client Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Inquiry & Availability */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 font-bold">
              Agency Status
            </p>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-white">Q2 / Q3 2026 Client Intake</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Accepting new monthly editing partnerships and commercial post-production contracts.
              </p>
              <div className="pt-2">
                <a
                  href="/#contact"
                  onClick={(e) => handleLink(e, '/#contact')}
                  className="inline-block text-xs font-bold text-indigo-300 hover:text-white transition-colors"
                >
                  Book Discovery Call →
                </a>
              </div>
            </div>

            {onOpenShowreelModal && (
              <button
                type="button"
                onClick={onOpenShowreelModal}
                className="text-xs text-zinc-400 hover:text-white transition-colors block pt-1 cursor-pointer"
              >
                Watch 2026 Agency Showreel (1:20)
              </button>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Back-to-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Vexa Media. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="text-zinc-500">Editorial Post-Production Studio</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
