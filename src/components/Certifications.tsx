import React, { useState } from 'react';
import { Award, ExternalLink, CheckCircle2, ChevronRight, BookOpen, Layers } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<string | null>(null);

  return (
    <section id="certifications" className="py-16 md:py-24 relative bg-[#110c17]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            Continuously expanding my expertise through industry-recognised qualifications that bridge retail experience with digital marketing capabilities.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert) => {
            const isSelected = activeCert === cert.id;
            return (
              <div
                key={cert.id}
                onClick={() => setActiveCert(isSelected ? null : cert.id)}
                className={`card-glow rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer group ${
                  isSelected ? 'border-[#f94caf] ring-2 ring-[#f94caf]/30 scale-[1.02]' : 'hover:border-[#f94caf]/60'
                }`}
              >
                {/* Header Number Box (Matching reference HTML's numbered card header) */}
                <div className="bg-[#31233e] p-4 flex items-center justify-between border-b border-[#5c4e69]/40">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-btn text-black font-extrabold flex items-center justify-center text-lg shadow-sm">
                      {cert.number}
                    </div>
                    <span className="text-xs font-semibold text-[#dad1e6]/70 uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-[#f94caf] transition-transform duration-200 ${isSelected ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#f94caf] transition-colors leading-snug">
                      {cert.title}
                    </h3>

                    <p className="text-sm text-[#dad1e6]/80 leading-relaxed mb-6">
                      {cert.description}
                    </p>
                  </div>

                  {/* Skills badges */}
                  <div>
                    <h4 className="text-[11px] font-semibold text-[#dad1e6]/60 uppercase tracking-wider mb-2.5">
                      Acquired Competencies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md bg-[#110c17] text-[#f94caf] text-xs font-medium border border-[#5c4e69]/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer status */}
                <div className="bg-[#110c17]/60 px-6 py-3 border-t border-[#5c4e69]/20 flex items-center justify-between text-xs text-[#dad1e6]/70">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Completion
                  </span>
                  <span className="text-[#f94caf] font-medium group-hover:underline">
                    {isSelected ? 'Collapse' : 'Details'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
