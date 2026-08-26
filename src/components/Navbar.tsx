import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#summary' },
    { name: 'Skills', href: '#skills' },
    { name: 'Impact', href: '#achievements' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Journey', href: '#journey' },
    { name: 'Roles', href: '#roles' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#110c17]/90 backdrop-blur-md border-b border-[#3c2a4f]/50 py-3 shadow-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#hero"
            id="nav-logo"
            className="group flex items-center gap-2 text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-btn flex items-center justify-center text-white font-extrabold shadow-md shadow-[#f94caf]/20">
              JS
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight group-hover:text-[#f94caf] transition-colors">
                {personalInfo.name}
              </span>
              <span className="text-[10px] tracking-wider uppercase text-[#dad1e6]/60">
                Digital Marketer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 bg-[#241631]/80 p-1.5 rounded-full border border-[#5c4e69]/40 backdrop-blur-sm">
            {navLinks.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  id={`nav-link-${sectionId}`}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#f94caf] text-black font-semibold shadow-sm'
                      : 'text-[#dad1e6]/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Quick CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="nav-linkedin-btn"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#241631] text-[#dad1e6] border border-[#5c4e69]/50 hover:border-[#f94caf] hover:text-[#f94caf] transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              id="nav-contact-btn"
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-btn text-black font-semibold text-xs transition-all hover:scale-105 active:scale-95 shadow-md shadow-[#f94caf]/20"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="sm:hidden p-2 rounded-lg bg-gradient-btn text-black font-medium text-xs flex items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#241631] text-white border border-[#5c4e69]/50 hover:border-[#f94caf] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-[#110c17]/95 border-b border-[#3c2a4f] backdrop-blur-xl px-4 pt-3 pb-6 mt-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#dad1e6] hover:bg-[#241631] hover:text-[#f94caf] transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-40" />
              </a>
            ))}
            <div className="pt-3 border-t border-[#3c2a4f]/60 flex flex-col gap-2.5 mt-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#241631] text-white text-sm font-medium border border-[#5c4e69]/60 hover:border-[#f94caf]"
              >
                <Linkedin className="w-4 h-4 text-[#f94caf]" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-btn text-black text-sm font-bold shadow-md shadow-[#f94caf]/20"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me Directly</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
