import React from 'react';
import { TrendingUp, Clock, Award, CheckCircle, Zap } from 'lucide-react';
import { keyMetrics } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp className="w-8 h-8 text-black" />;
      case 'Clock':
        return <Clock className="w-8 h-8 text-black" />;
      case 'Award':
        return <Award className="w-8 h-8 text-black" />;
      default:
        return <Zap className="w-8 h-8 text-black" />;
    }
  };

  return (
    <section id="achievements" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Accent Mesh */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff6680]/5 via-[#f94caf]/10 to-[#cd42d7]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Measurable Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            Strategies that delivered real, measurable business impact across retail and customer engagement.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Accent Box (matching reference HTML's vibrant pink highlight block) */}
          <div className="lg:col-span-4 bg-[#f94caf] rounded-3xl p-8 text-black flex flex-col justify-between shadow-2xl shadow-[#f94caf]/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform" />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 text-black text-xs font-bold uppercase tracking-wider mb-6">
                <CheckCircle className="w-4 h-4" />
                <span>Proven Record</span>
              </div>

              <h3 className="text-3xl font-black mb-4 leading-tight">
                Proven Track Record
              </h3>

              <p className="text-black/80 font-medium text-base leading-relaxed mb-6">
                Strategies that delivered real, measurable business impact through customer retention, visual merchandising, and multi-channel campaign execution.
              </p>
            </div>

            <div className="pt-6 border-t border-black/15 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-black/70">MBA-Driven Approach</span>
              <span className="text-xl font-extrabold">2026</span>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {keyMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className="card-glow rounded-2xl p-6 flex flex-col justify-between border-t-4 border-t-[#f94caf] hover:scale-105 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl sm:text-5xl font-black text-gradient">
                      {metric.value}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gradient-btn flex items-center justify-center shadow-md">
                      {getMetricIcon(metric.icon)}
                    </div>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2">
                    {metric.label}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#dad1e6]/80 leading-relaxed">
                    {metric.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#5c4e69]/30 text-[11px] font-semibold text-[#f94caf] uppercase tracking-wider flex items-center gap-1">
                  <span>Verified Result</span>
                  <span className="text-white">#{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
