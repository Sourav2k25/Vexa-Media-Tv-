import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import vexaLogo from '../assets/images/vexa_brand_logo_1787381962573.jpg';

interface NavbarProps {
  onOpenShowreelModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenShowreelModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Raw → Final', href: '#transformation' },
    { label: 'Why VEXA', href: '#why-vexa' },
    { label: 'Client Reviews', href: '#reviews' },
    { label: 'Team', href: '#team' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.03)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          id="brand-logo-link"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-black flex items-center justify-center shadow-xs border border-black/10 group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
            <img
              src={vexaLogo}
              alt="VEXA Media"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-[#111111]">
            VEXA <span className="font-light text-[#71717A]">MEDIA</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-widest text-[#52525B] hover:text-[#5B21B6] transition-colors relative py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {onOpenShowreelModal && (
            <button
              type="button"
              id="nav-showreel-btn"
              onClick={onOpenShowreelModal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#111111] hover:text-[#5B21B6] rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#5B21B6]" />
              <span>Showreel</span>
            </button>
          )}

          <a
            href="#contact"
            id="nav-cta-btn"
            className="bg-[#5B21B6] text-white px-6 py-3 rounded-full text-[13px] font-semibold flex items-center gap-2 hover:bg-[#4C1D95] transition-all shadow-lg shadow-indigo-500/10 group"
          >
            <span>LET'S WORK TOGETHER</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href="#contact"
            className="text-xs font-semibold px-4 py-2 rounded-full bg-[#5B21B6] text-white shadow-sm"
          >
            Start
          </a>
          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#111111] hover:bg-black/5 transition-colors focus:outline-none"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="sm:hidden bg-white/95 backdrop-blur-md border-b border-black/5 px-6 py-6 shadow-xl animate-fade-in"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="text-sm font-semibold uppercase tracking-wider text-[#111111] py-1 hover:text-[#5B21B6] transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-black/5 flex flex-col gap-3">
              {onOpenShowreelModal && (
                <button
                  type="button"
                  onClick={() => {
                    handleLinkClick();
                    onOpenShowreelModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold bg-[#F4F4F8] text-[#111111]"
                >
                  <Play className="w-4 h-4 fill-current text-[#5B21B6]" />
                  <span>WATCH 2026 SHOWREEL</span>
                </button>
              )}

              <a
                href="#contact"
                onClick={handleLinkClick}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-semibold bg-[#5B21B6] text-white shadow-lg shadow-indigo-500/15 uppercase tracking-wider"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
