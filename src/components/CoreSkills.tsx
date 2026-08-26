import React, { useState } from 'react';
import { Users, Megaphone, Share2, HeartHandshake, BarChart3, Store, Sparkles, CheckCircle2 } from 'lucide-react';
import { coreSkills } from '../data/portfolioData';

export const CoreSkills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Marketing', 'Customer Engagement', 'Analytics', 'Retail & Ops'];

  const filteredSkills = selectedCategory === 'All'
    ? coreSkills
    : coreSkills.filter(s => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6 text-[#f94caf]" />;
      case 'Megaphone':
        return <Megaphone className="w-6 h-6 text-[#ff6680]" />;
      case 'Share2':
        return <Share2 className="w-6 h-6 text-[#cd42d7]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#f94caf]" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-[#ff726d]" />;
      case 'Store':
        return <Store className="w-6 h-6 text-[#cd42d7]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#f94caf]" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative bg-[#110c17]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Professional Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Core Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            A unique blend of retail experience and digital marketing education forms the foundation of my professional toolkit.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-btn text-black font-bold shadow-md shadow-[#f94caf]/20 scale-105'
                  : 'bg-[#241631] text-[#dad1e6]/80 border border-[#5c4e69]/40 hover:border-[#f94caf]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.title}
              className="card-glow rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative group overflow-hidden"
            >
              {/* Corner gradient accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#f94caf]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div>
                {/* Header: Icon + Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-[#31233e] border border-[#5c4e69]/40 shadow-inner group-hover:scale-110 transition-transform">
                    {getIcon(skill.icon)}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#31233e] text-[#dad1e6]/70 border border-[#5c4e69]/30">
                    {skill.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#f94caf] transition-colors">
                  {skill.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#dad1e6]/80 leading-relaxed mb-6">
                  {skill.description}
                </p>
              </div>

              {/* Skill Tags */}
              <div className="pt-4 border-t border-[#5c4e69]/30 flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#110c17]/60 text-[#dad1e6]/90 border border-[#5c4e69]/20"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#f94caf]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
