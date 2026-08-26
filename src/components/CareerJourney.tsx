import React, { useState } from 'react';
import { Briefcase, MapPin, Calendar, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Building2 } from 'lucide-react';
import { careerJourney } from '../data/portfolioData';

export const CareerJourney: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('greyline');
  const [filterType, setFilterType] = useState<string>('All');

  const types = ['All', 'Corporate', 'Retail', 'Sales', 'Wellness'];

  const filteredJourney = filterType === 'All'
    ? careerJourney
    : careerJourney.filter(item => item.type === filterType);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="journey" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            From sales executive in India to administrator in London — a trajectory of growth, adaptability, and expanding expertise across retail and business operations.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterType === type
                  ? 'bg-[#f94caf] text-black font-bold shadow-md'
                  : 'bg-[#241631] text-[#dad1e6]/80 border border-[#5c4e69]/40 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#ff6680] via-[#f94caf] to-[#cd42d7] -translate-x-1/2 opacity-40" />

          <div className="space-y-8">
            {filteredJourney.map((item, index) => {
              const isExpanded = expandedId === item.id;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Number Circle */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 w-9 h-9 rounded-full bg-gradient-btn text-black font-extrabold flex items-center justify-center text-sm shadow-lg shadow-[#f94caf]/20 border-2 border-[#110c17]">
                    {index + 1}
                  </div>

                  {/* Content Card */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] ml-12 sm:ml-0 ${
                    isEven ? 'sm:mr-auto sm:pr-4' : 'sm:ml-auto sm:pl-4'
                  }`}>
                    <div
                      onClick={() => toggleExpand(item.id)}
                      className={`card-glow rounded-2xl p-6 transition-all duration-300 cursor-pointer border-l-4 ${
                        item.isCurrent ? 'border-l-[#f94caf]' : 'border-l-[#5c4e69]'
                      } ${isExpanded ? 'ring-1 ring-[#f94caf]/40 bg-[#2b183b]' : 'hover:scale-[1.01]'}`}
                    >
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#f94caf]/20 text-[#f94caf] border border-[#f94caf]/30">
                              {item.type}
                            </span>
                            {item.isCurrent && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                PRESENT
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-white leading-snug">
                            {item.company}
                          </h3>
                        </div>

                        <button className="p-1 rounded bg-[#31233e] text-[#dad1e6] hover:text-[#f94caf]">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Role Title */}
                      <h4 className="text-base font-semibold text-[#f94caf] mb-3">
                        {item.role}
                      </h4>

                      {/* Period & Location */}
                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#dad1e6]/70 mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#ff6680]" />
                          {item.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#cd42d7]" />
                          {item.location}
                        </span>
                      </div>

                      {/* Brief description */}
                      <p className="text-sm text-[#dad1e6]/80 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Expandable Highlights */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-[#5c4e69]/30 space-y-2 animate-in fade-in duration-200">
                          <h5 className="text-xs font-bold uppercase tracking-wider text-[#dad1e6]/60">
                            Key Responsibilities & Achievements:
                          </h5>
                          <ul className="space-y-1.5">
                            {item.highlights.map((hl, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2 text-xs text-[#dad1e6]/90 leading-relaxed">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#f94caf] shrink-0 mt-0.5" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
