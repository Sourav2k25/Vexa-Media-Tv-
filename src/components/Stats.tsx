import React, { useEffect, useState, useRef } from 'react';
import { agencyStats } from '../data/siteConfig';

export const Stats: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="stats"
      className="py-16 md:py-24 bg-[#F8F8FA] border-y border-black/[0.06] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Vexa Media Production Statistics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {agencyStats.map((stat, idx) => (
            <div
              key={stat.id}
              id={`stat-block-${stat.id}`}
              className="p-6 md:p-8 rounded-3xl bg-white border border-black/5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight font-display mb-2 flex items-baseline">
                  <span>{stat.value}</span>
                </div>
                <h3 className="text-sm md:text-base font-bold text-[#111111] mb-1">
                  {stat.label}
                </h3>
                {stat.description && (
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    {stat.description}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-black/5 text-[10px] uppercase font-mono font-semibold tracking-widest text-[#71717A]">
                METRIC 0{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
