import React, { useState } from 'react';
import { Mail, Linkedin, MapPin, Check, Copy, Sparkles, GraduationCap, ArrowRight, Briefcase } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#ff6680]/15 via-[#f94caf]/20 to-[#cd42d7]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#f94caf]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Badge Group */}
          <div id="hero-badges" className="inline-flex flex-wrap items-center justify-center gap-2 mb-6 p-1.5 rounded-full bg-[#241631]/80 border border-[#5c4e69]/40 backdrop-blur-md">
            {personalInfo.badges.map((badge, idx) => (
              <span
                key={badge}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                  idx === 0
                    ? 'bg-[#f94caf] text-black shadow-sm'
                    : 'bg-[#31233e] text-[#dad1e6] border border-[#5c4e69]/60'
                }`}
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Main Title */}
          <h1 id="hero-title" className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Hello, I'm <span className="text-gradient">Jinal Solanki</span>
          </h1>

          {/* Headline / Role description */}
          <p id="hero-tagline" className="text-lg sm:text-2xl font-normal text-[#dad1e6]/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Customer Engagement Professional <span className="text-[#f94caf] font-bold">|</span> Aspiring Digital Marketer <span className="text-[#f94caf] font-bold">|</span> Social Media & Brand Promotion <span className="text-[#f94caf] font-bold">|</span> Driving Sales & Marketing Growth <span className="text-[#f94caf] font-bold">|</span> Digital Marketing Graduate (MBA)
          </p>

          {/* Location Badge */}
          <div id="hero-location" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#241631] border border-[#5c4e69]/50 text-sm text-[#dad1e6] mb-10 shadow-inner">
            <MapPin className="w-4 h-4 text-[#f94caf]" />
            <span>United Kingdom 🇬🇧</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" />
            <span className="text-xs text-emerald-300 font-medium">Open to Marketing Roles</span>
          </div>

          {/* Action CTAs */}
          <div id="hero-actions" className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a
              id="hero-get-in-touch-btn"
              href={`mailto:${personalInfo.email}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-btn text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#f94caf]/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </a>

            <a
              id="hero-linkedin-btn"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#241631] text-white font-bold text-sm border border-[#5c4e69] hover:border-[#f94caf] hover:text-[#f94caf] flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <Linkedin className="w-4 h-4 text-[#0a66c2]" />
              <span>LinkedIn Profile</span>
            </a>
          </div>

          {/* Email Quick Copy Row */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#dad1e6]/70">
            <span>Direct Email:</span>
            <button
              id="hero-copy-email-btn"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#241631]/80 border border-[#5c4e69]/40 hover:border-[#f94caf] text-[#dad1e6] hover:text-white transition-colors"
            >
              <span className="font-mono">{personalInfo.email}</span>
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#f94caf]" />}
            </button>
            {copied && <span className="text-emerald-400 font-medium text-xs animate-in fade-in">Copied!</span>}
          </div>

          {/* Quick Highlight Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-14 pt-8 border-t border-[#3c2a4f]/50 text-left">
            <div className="p-4 rounded-xl bg-[#241631]/60 border border-[#5c4e69]/30 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#f94caf]/10 text-[#f94caf]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#dad1e6]/60 font-semibold">Education</h4>
                <p className="text-sm font-semibold text-white">MBA Digital Marketing</p>
                <p className="text-xs text-[#dad1e6]/80">Univ. of Hertfordshire</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#241631]/60 border border-[#5c4e69]/30 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#f94caf]/10 text-[#f94caf]">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#dad1e6]/60 font-semibold">Current Focus</h4>
                <p className="text-sm font-semibold text-white">Admin & Retail Operations</p>
                <p className="text-xs text-[#dad1e6]/80">London / UK Market</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#241631]/60 border border-[#5c4e69]/30 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#f94caf]/10 text-[#f94caf]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#dad1e6]/60 font-semibold">Key Growth Impact</h4>
                <p className="text-sm font-semibold text-white">+20% Repeat Customers</p>
                <p className="text-xs text-[#dad1e6]/80">Data-Driven Retention</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
