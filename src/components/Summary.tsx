import React from 'react';
import { UserCheck, Target, TrendingUp, Sparkles, Award } from 'lucide-react';
import { summaryParagraphs } from '../data/portfolioData';

export const Summary: React.FC = () => {
  return (
    <section id="summary" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient">Summary</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        {/* Card Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Paragraphs Card */}
          <div className="lg:col-span-8 card-glow rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#f94caf]/10 rounded-bl-full pointer-events-none" />
            
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#dad1e6]/90">
              <p>
                {summaryParagraphs[0]}
              </p>
              
              <div className="p-4 sm:p-5 rounded-xl bg-[#110c17]/70 border-l-4 border-[#f94caf] my-4 shadow-inner">
                <p className="text-white font-medium">
                  Through my retail experience, I have developed expertise in customer relationship management, social media promotion, visual merchandising, and data-driven decision-making—skills that seamlessly transfer to the digital marketing field. I have successfully implemented strategies that increased repeat customers by{' '}
                  <span className="inline-block px-2 py-0.5 rounded bg-[#f94caf] text-black font-extrabold shadow-sm">
                    20%
                  </span>{' '}
                  and contributed to measurable revenue growth.
                </p>
              </div>

              <p>
                {summaryParagraphs[2]}
              </p>

              <p>
                {summaryParagraphs[3]}
              </p>
            </div>

            {/* Core Focus Tags */}
            <div className="mt-8 pt-6 border-t border-[#5c4e69]/30 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#dad1e6]/60 font-semibold uppercase tracking-wider mr-2">Core Drivers:</span>
              <span className="px-3 py-1 rounded-md bg-[#31233e] text-[#f94caf] font-medium border border-[#5c4e69]/40">
                Customer Engagement
              </span>
              <span className="px-3 py-1 rounded-md bg-[#31233e] text-[#f94caf] font-medium border border-[#5c4e69]/40">
                Digital Strategy
              </span>
              <span className="px-3 py-1 rounded-md bg-[#31233e] text-[#f94caf] font-medium border border-[#5c4e69]/40">
                Retention & Loyalty
              </span>
              <span className="px-3 py-1 rounded-md bg-[#31233e] text-[#f94caf] font-medium border border-[#5c4e69]/40">
                Brand Promotion
              </span>
            </div>
          </div>

          {/* Side Highlights Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="card-glow rounded-2xl p-6 flex-1 flex flex-col justify-center border-l-4 border-l-[#ff6680]">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[#ff6680]/20 text-[#ff6680]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase text-[#dad1e6]/60 tracking-wider">Mission</h3>
                  <p className="text-base font-bold text-white">Driving Measurable Growth</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#dad1e6]/80 leading-relaxed">
                Combining retail customer psychology with digital analytics to craft campaigns that convert single buyers into lifelong advocates.
              </p>
            </div>

            <div className="card-glow rounded-2xl p-6 flex-1 flex flex-col justify-center border-l-4 border-l-[#f94caf]">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[#f94caf]/20 text-[#f94caf]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase text-[#dad1e6]/60 tracking-wider">Retention Focus</h3>
                  <p className="text-base font-bold text-white">+20% Repeat Business</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#dad1e6]/80 leading-relaxed">
                Proven ability to design loyalty-boosting customer journeys and personalized promotional strategies.
              </p>
            </div>

            <div className="card-glow rounded-2xl p-6 flex-1 flex flex-col justify-center border-l-4 border-l-[#cd42d7]">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[#cd42d7]/20 text-[#cd42d7]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase text-[#dad1e6]/60 tracking-wider">Continuous Learning</h3>
                  <p className="text-base font-bold text-white">MBA & Certifications</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#dad1e6]/80 leading-relaxed">
                MBA in Digital Marketing (Hertfordshire) paired with HubSpot CRM, Data Science, and Facebook Ads qualifications.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
