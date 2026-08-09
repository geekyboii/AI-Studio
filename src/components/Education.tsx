import React from 'react';
import { GraduationCap, Languages, Globe, BookOpen } from 'lucide-react';
import { educationList, personalInfo } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 relative bg-[#110c17]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-gradient">Background</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            A strong analytical foundation in Physics combined with specialized post-graduate training in Digital Marketing.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Academic List */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-[#f94caf]" />
              <span>Academic Background</span>
            </h3>

            <div className="space-y-4">
              {educationList.map((edu, index) => (
                <div
                  key={index}
                  className="card-glow rounded-2xl p-6 relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 border-l-4 border-l-[#f94caf]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#f94caf]">
                        {edu.degree}
                      </span>
                      <h4 className="text-xl font-bold text-white">
                        {edu.institution}
                      </h4>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#110c17] text-[#dad1e6]/80 text-xs font-medium border border-[#5c4e69]/40 w-fit">
                      <BookOpen className="w-3 h-3 text-[#f94caf]" />
                      {edu.period}
                    </span>
                  </div>

                  <p className="text-base text-white font-medium">
                    {edu.field}
                  </p>

                  {index === 0 && (
                    <p className="text-xs text-[#dad1e6]/80 mt-2 pt-2 border-t border-[#5c4e69]/20">
                      Advanced coursework in digital campaign strategy, consumer behavior, social media analytics, and multi-channel promotion.
                    </p>
                  )}
                  {index > 0 && (
                    <p className="text-xs text-[#dad1e6]/80 mt-2 pt-2 border-t border-[#5c4e69]/20">
                      Strong mathematical and analytical problem-solving foundation developed through rigorous physical science studies.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Languages & Quick Summary Column */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <Languages className="w-5 h-5 text-[#cd42d7]" />
              <span>Languages & Skills</span>
            </h3>

            <div className="card-glow rounded-2xl p-6 border-l-4 border-l-[#cd42d7]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-[#cd42d7]/20 text-[#cd42d7]">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#dad1e6]/60 uppercase tracking-wider">Proficiency</h4>
                  <p className="text-base font-bold text-white">Languages</p>
                </div>
              </div>

              <div className="space-y-3">
                {personalInfo.languages.map((lang) => (
                  <div key={lang} className="p-3 rounded-xl bg-[#110c17]/80 border border-[#5c4e69]/30 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{lang.split(' ')[0]}</span>
                    <span className="text-[#f94caf] font-mono">{lang.substring(lang.indexOf('('))}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-glow rounded-2xl p-6 border-l-4 border-l-[#ff6680] text-xs text-[#dad1e6]/80 space-y-2">
              <h4 className="font-bold text-white text-sm">Academic Advantage</h4>
              <p className="leading-relaxed">
                Transitioning from Physics to an MBA in Digital Marketing brings a unique analytical rigor: hypothesis testing, quantitative reasoning, and structured data analysis applied to modern marketing campaigns.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
