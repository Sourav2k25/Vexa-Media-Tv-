import React from 'react';
import { 
  Tv, 
  UserCheck, 
  GraduationCap, 
  Briefcase, 
  Zap, 
  Home, 
  HeartPulse, 
  Mic, 
  ShoppingBag, 
  Building2,
  CheckCircle2
} from 'lucide-react';
import { industries } from '../data/industries';

const iconMap: Record<string, React.ReactNode> = {
  Tv: <Tv className="w-5 h-5" />,
  UserCheck: <UserCheck className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  HeartPulse: <HeartPulse className="w-5 h-5" />,
  Mic: <Mic className="w-5 h-5" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />
};

export const Industries: React.FC = () => {
  return (
    <section id="industries" className="py-20 md:py-32 bg-[#FFFFFF] border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Target Verticals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            Built For Brands That Take Content Seriously.
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            We adapt our pacing, visual language, and narrative tone to match the high standards of your specific industry.
          </p>
        </div>

        {/* 10 Industries Interactive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.id}
              id={`industry-${ind.id}`}
              className="p-5 rounded-2xl bg-[#F8F8FA] border border-black/5 hover:border-[#5B21B6]/30 hover:bg-white hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-white text-[#111111] group-hover:text-[#5B21B6] group-hover:bg-indigo-50 border border-black/5 flex items-center justify-center mb-4 transition-colors">
                {iconMap[ind.icon] || <Zap className="w-5 h-5" />}
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#5B21B6] transition-colors">
                  {ind.name}
                </h3>
                <p className="text-[11px] text-[#52525B] mt-1 line-clamp-2">
                  {ind.focus}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
