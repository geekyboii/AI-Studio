import React from 'react';
import { ArrowUp, Heart, Mail, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#0b0810] border-t border-[#3c2a4f]/50 py-12 text-[#dad1e6]/70 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-gradient-btn flex items-center justify-center text-black font-extrabold text-xs shadow-md">
              JS
            </div>
            <div>
              <p className="font-bold text-white text-sm">{personalInfo.name}</p>
              <p className="text-[11px] text-[#dad1e6]/60">Digital Marketing & Customer Engagement Professional</p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
            <a href="#summary" className="hover:text-[#f94caf] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#f94caf] transition-colors">Skills</a>
            <a href="#achievements" className="hover:text-[#f94caf] transition-colors">Impact</a>
            <a href="#certifications" className="hover:text-[#f94caf] transition-colors">Certifications</a>
            <a href="#journey" className="hover:text-[#f94caf] transition-colors">Journey</a>
            <a href="#roles" className="hover:text-[#f94caf] transition-colors">Roles</a>
            <a href="#education" className="hover:text-[#f94caf] transition-colors">Education</a>
            <a href="#contact" className="hover:text-[#f94caf] transition-colors">Contact</a>
          </div>

          {/* Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-lg bg-[#241631] text-[#dad1e6] hover:text-[#f94caf] border border-[#5c4e69]/40 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#241631] text-[#dad1e6] hover:text-[#f94caf] border border-[#5c4e69]/40 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-lg bg-gradient-btn text-black font-bold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-sm"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-wider">Top</span>
            </button>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-[#3c2a4f]/30 flex flex-col sm:flex-row items-center justify-between text-center gap-2 text-[11px] text-[#dad1e6]/50">
          <p>© {new Date().getFullYear()} Jinal Solanki. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted for digital marketing excellence & UK engagement</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
