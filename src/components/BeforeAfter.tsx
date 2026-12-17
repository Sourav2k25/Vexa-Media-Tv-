import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  SlidersHorizontal, 
  CheckCircle, 
  Palette, 
  TrendingUp, 
  Volume2, 
  Film,
  Radio,
  Video
} from 'lucide-react';

export const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [comparisonPreset, setComparisonPreset] = useState<'realestate' | 'talkinghead' | 'documentary'>('realestate');
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updateWidth);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const presets = {
    realestate: {
      name: 'Real Estate Reel',
      icon: Video,
      // Natural clean flat RAW footage (clean architectural photo without overlays or heavy grade)
      rawImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80',
      finalImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=95',
      rawLabel: 'RAW 10-BIT FLAT FOOTAGE',
      rawSub: 'Unprocessed flat sensor • No motion callouts • Zero color grade',
      finalBadge: '3D SPEC CALLOUTS & TWILIGHT GRADE',
      badgeTitle: 'BEL AIR LUXURY VILLA • $28,500,000',
      specs: ['6 BEDS', '8 BATHS', '10,400 SQ FT', 'ZERO-EDGE POOL'],
      statHighlight: '+74% Average Watch Duration',
      motionGraphicType: '3D Spatial Spec Callouts & Sky Replacement',
      lutName: 'Twilight Gold Rec.709 LUT',
      sfxTag: 'Ambient Wind Foley + House SFX',
      filterStyle: 'contrast-125 saturate-140 brightness-105 hue-rotate-[-5deg]',
      details: [
        'Cinematic Twilight LUT & Color Grading',
        'Kinetic Text & 3D Spec Callout Animations',
        'Dynamic Motion Tracking & Speed Ramping',
        'Spatial Sound Design & Acoustic Foley'
      ]
    },
    talkinghead: {
      name: 'Talking Head / YouTube',
      icon: Radio,
      // Raw studio camera setup
      rawImage: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=80',
      finalImage: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=95',
      rawLabel: 'RAW MULTI-CAM CAMERA FEED',
      rawSub: 'Uncut raw take • No animated lower-thirds • Unmastered voice',
      finalBadge: 'KINETIC TYPOGRAPHY & DATA GRAPHS',
      badgeTitle: 'SCALE TO $10M: THE EXECUTIVE BLUEPRINT',
      specs: ['RETENTION +68%', 'CHAPTER 03: CONVERSION', '1080x1920 4K'],
      statHighlight: '68% 10-Min Viewer Retention Lift',
      motionGraphicType: 'Dynamic Kinetic Typography & Lower Thirds',
      lutName: 'Studio Warm Skin Tone LUT',
      sfxTag: 'Punchy Whoosh SFX + Bass Drops',
      filterStyle: 'contrast-120 saturate-130 brightness-110',
      details: [
        'Vocal Equalization & Studio Audio Master',
        'Animated Kinetic Captions & Emphasis Pops',
        'Lower-Third Citations & Graph Overlays',
        'Frame-Accurate Pattern Interrupts'
      ]
    },
    documentary: {
      name: 'Cinematic Documentary',
      icon: Film,
      // Flat log landscape shot
      rawImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80',
      finalImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=95',
      rawLabel: 'FLAT LOG RAW SENSOR TAKE',
      rawSub: 'Desaturated Log gamma • No 3D map graphics • Flat audio track',
      finalBadge: '3D ARCHIVAL MAP & ANAMORPHIC GRADE',
      badgeTitle: 'THE SILICON RENAISSANCE • CHAPTER IV',
      specs: ['35MM FILM GRAIN', 'ANAMORPHIC 2.39:1', 'HYDROPHONE SCORE'],
      statHighlight: '1.4M Views • 68% 20-Min Retention',
      motionGraphicType: '3D Topographic Maps & Archival VFX',
      lutName: 'Kodak 5207 35mm Film Print LUT',
      sfxTag: 'Custom Orchestral Tension Mix',
      filterStyle: 'contrast-130 saturate-125 brightness-100',
      details: [
        'DaVinci Resolve Anamorphic Color Grading',
        '3D Motion Graphics & Topographic Callouts',
        'Sub-Bass Tension Drops & Foley Soundscapes',
        'Archival Film Grain & Optical Flare Overlays'
      ]
    }
  };

  const activePreset = presets[comparisonPreset];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min((x / rect.width) * 100, 95));
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="transformation" className="py-20 md:py-32 bg-[#F8F8FA] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Raw vs. Final Production Value</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            Raw Footage → Motion Graphics & Master Grade
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            Drag the interactive slider across Real Estate, Talking Head, and Documentary edits to see how clean raw takes become viral, high-retention cinematic assets.
          </p>

          {/* Preset Selector Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {(['realestate', 'talkinghead', 'documentary'] as const).map((key) => {
              const item = presets[key];
              const Icon = item.icon;
              const isActive = comparisonPreset === key;
              return (
                <button
                  key={key}
                  type="button"
                  id={`preset-btn-${key}`}
                  onClick={() => setComparisonPreset(key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-md'
                      : 'bg-white text-[#52525B] hover:text-[#111111] hover:bg-zinc-100 border border-black/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-[#71717A]'}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Before/After Frame */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            id="before-after-slider-container"
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 select-none cursor-ew-resize bg-zinc-950"
          >
            {/* RIGHT SIDE: FINAL AFTER VERSION (With Motion Graphics, Color Grading, Kinetic Text) */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
              {/* Graded & Enhanced Frame */}
              <img
                src={activePreset.finalImage}
                alt={`${activePreset.name} final color-graded edit with motion graphics by Vexa Media`}
                className={`absolute inset-0 w-full h-full object-cover filter ${activePreset.filterStyle}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />

              {/* Cinematic Vignette & Dynamic Atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />
              <div className="absolute inset-0 bg-indigo-950/15 mix-blend-overlay pointer-events-none" />

              {/* OVERLAY: Motion Graphics, Animated Lower-Thirds & Kinetic Typography */}
              <div className="absolute inset-0 p-4 sm:p-7 md:p-8 flex flex-col justify-between z-10">
                
                {/* Top Right Header: LUT Grade & Master Badge */}
                <div className="flex items-center justify-end gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 shadow-md">
                    <Palette className="w-3 h-3 text-emerald-400" />
                    <span>{activePreset.lutName}</span>
                  </span>
                  <span className="px-3.5 py-1.5 rounded-md text-xs font-extrabold uppercase tracking-wider bg-[#5B21B6] text-white shadow-lg flex items-center gap-1.5 border border-indigo-400/30">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-300" />
                    <span>VEXA MASTER EDIT</span>
                  </span>
                </div>

                {/* Center / Lower Center: 3D Motion Graphics & Kinetic Typography Overlay Card */}
                <div className="max-w-md bg-black/80 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/20 shadow-2xl space-y-2.5 transform translate-y-0 transition-transform">
                  
                  {/* Category Motion Type */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-indigo-300 uppercase truncate">
                        {activePreset.motionGraphicType}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 flex-shrink-0">PRORES 422 HQ</span>
                  </div>

                  {/* Kinetic Animated Headline */}
                  <h3 className="text-sm sm:text-base font-black text-white tracking-wide uppercase leading-tight drop-shadow-md">
                    {activePreset.badgeTitle}
                  </h3>

                  {/* 3D Spec / Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activePreset.specs.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider bg-white/15 text-white border border-white/25 shadow-xs"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Key Retention / Performance Metric */}
                  <div className="flex items-center justify-between pt-1 text-[11px] text-emerald-400 font-bold">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{activePreset.statHighlight}</span>
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">{activePreset.finalBadge.split(' ')[0]}</span>
                  </div>
                </div>

                {/* Bottom Bar: Sound Design, Foley & Pacing Tracker */}
                <div className="flex items-center justify-between text-xs text-white/90 font-mono bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                    <span className="text-[10px] sm:text-[11px] truncate">{activePreset.sfxTag}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>MASTER PACED</span>
                  </div>
                </div>

              </div>
            </div>

            {/* LEFT SIDE: RAW FOOTAGE ONLY (Clean natural flat footage photo with zero graphics/overlays) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              {/* Inner wrapper matching exact container width for 1:1 pixel registration */}
              <div 
                className="absolute inset-0 h-full"
                style={{ width: containerWidth > 0 ? `${containerWidth}px` : '100%' }}
              >
                {/* Clean flat unedited camera frame with flat log gamma */}
                <img
                  src={activePreset.rawImage}
                  alt={`${activePreset.name} unedited raw camera footage before Vexa Media post-production`}
                  className="w-full h-full object-cover filter contrast-85 saturate-70 brightness-95"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />

                {/* RAW Badge (Clean Photo Take) */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider bg-black/85 text-zinc-200 backdrop-blur-md shadow-md border border-white/10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>{activePreset.rawLabel}</span>
                  </span>
                </div>

                {/* Raw Subtitle Info Pill */}
                <div className="absolute bottom-4 left-4 z-20 max-w-xs sm:max-w-sm">
                  <span className="inline-block px-3 py-1 rounded-md text-[10px] font-mono font-medium uppercase tracking-wider bg-black/75 text-zinc-300 backdrop-blur-md border border-white/10 leading-snug">
                    {activePreset.rawSub}
                  </span>
                </div>
              </div>
            </div>

            {/* Vertical Divider Slider Line */}
            <div
              className="absolute top-0 bottom-0 z-30 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-[3px] h-full bg-white shadow-[0_0_14px_rgba(0,0,0,0.9)]" />
              
              {/* Circular Slider Thumb */}
              <div className="absolute w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-[#111111] shadow-2xl flex items-center justify-center border-2 border-[#5B21B6] transform -translate-x-1/2 cursor-ew-resize">
                <SlidersHorizontal className="w-4 h-4 md:w-5 md:h-5 text-[#5B21B6]" />
              </div>
            </div>

            {/* Helper drag instruction tooltip */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-white text-[11px] font-semibold border border-white/10 shadow-lg hidden sm:flex items-center gap-2">
              <span className="text-zinc-400">← RAW CLEAN</span>
              <span className="w-1 h-1 bg-white/40 rounded-full" />
              <span className="text-indigo-300 font-bold">DRAG SLIDER</span>
              <span className="w-1 h-1 bg-white/40 rounded-full" />
              <span className="text-indigo-400">MOTION & GRADE →</span>
            </div>
          </div>

          {/* Breakdown cards beneath comparison */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {activePreset.details.map((detail, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white border border-black/5 flex items-center gap-2.5 shadow-xs">
                <CheckCircle className="w-4 h-4 text-[#5B21B6] flex-shrink-0" />
                <span className="text-xs font-semibold text-[#111111]">{detail}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
