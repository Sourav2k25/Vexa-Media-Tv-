import React, { useState } from 'react';
import { Linkedin, Instagram, ExternalLink } from 'lucide-react';
import { teamMembers } from '../data/team';
import { navigateTo } from '../utils/navigation';

export const Team: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');

  const departments = ['All', 'Leadership', 'Operations', 'Creative', 'Editorial'];

  const filteredMembers = selectedDepartment === 'All'
    ? teamMembers
    : teamMembers.filter((m) => m.department === selectedDepartment);

  return (
    <section id="team" className="py-20 md:py-32 bg-[#F8F8FA] border-t border-black/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Core Team & Creative Direction</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            The People Behind VEXA
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            A dedicated collective of directors, editors, motion artists, and post-production managers.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {departments.map((dept) => {
            const count = dept === 'All' 
              ? teamMembers.length 
              : teamMembers.filter((m) => m.department === dept).length;
            
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  selectedDepartment === dept
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'bg-white text-[#52525B] border border-black/5 hover:border-black/20 hover:text-[#111111]'
                }`}
              >
                <span>{dept}</span>
                <span className={`ml-1.5 text-[10px] ${selectedDepartment === dept ? 'text-indigo-300' : 'text-[#71717A]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {filteredMembers.map((member, idx) => {
            const originalIndex = teamMembers.findIndex((m) => m.id === member.id);
            const memberNum = originalIndex >= 0 ? originalIndex + 1 : idx + 1;

            return (
              <div
                key={member.id}
                id={`team-member-${member.id}`}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-black/5 shadow-xs hover:shadow-xl hover:border-[#5B21B6]/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Portrait & Member Identifier */}
                  <div className="flex items-center gap-5 mb-5">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#EAEAEE] border-2 border-white shadow-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role} at Vexa Media`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#5B21B6] font-bold mb-1">
                        MEMBER {memberNum < 10 ? `0${memberNum}` : memberNum}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#5B21B6] mt-0.5">
                        {member.role}
                      </p>
                      {member.specialty && (
                        <span className="inline-block mt-2 px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold bg-[#F8F8FA] text-[#71717A] border border-black/5 truncate max-w-full">
                          {member.specialty}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                {/* Social Links & Action */}
                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-[#71717A] hover:text-[#5B21B6] hover:bg-indigo-50 transition-colors"
                        title={`${member.name} on LinkedIn`}
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.instagram && (
                      <a
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-[#71717A] hover:text-[#5B21B6] hover:bg-indigo-50 transition-colors"
                        title={`${member.name} on Instagram`}
                        aria-label="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#contact');
                    }}
                    className="text-xs font-bold text-[#111111] hover:text-[#5B21B6] flex items-center gap-1 transition-colors group-hover:translate-x-0.5 duration-200"
                  >
                    <span>Book with {member.name.split(' ')[0]}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
