import React, { useState } from 'react';
import { Mail, Linkedin, Send, Copy, Check, Sparkles, Download, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: 'Opportunity / Inquiries',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger mailto link with pre-filled details
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: 'Opportunity / Inquiries', message: '' });
    }, 4000);
  };

  const handleDownloadProfileSummary = () => {
    const summaryText = `JINAL SOLANKI - PORTFOLIO SUMMARY
Role: Customer Engagement Professional | Aspiring Digital Marketer | Social Media & Brand Promotion
Location: ${personalInfo.location}
Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin}

ACADEMIC QUALIFICATIONS:
- MBA, Digital Marketing — University of Hertfordshire (Jan 2024 – Jan 2025)
- M.Sc Physics — Gujarat University (2018 – 2020)
- B.Sc Physics — Gujarat University (2015 – 2018)

PROFESSIONAL EXPERIENCE:
1. Administrator — Greyline (London Area, UK | Apr 2026 – Present)
2. Sales Assistant — JD Sports Fashion (UK | Dec 2024 – Present)
3. Sales Executive — Doctor Detox Wellness (Ahmedabad | Feb 2023 – Jul 2023)
4. Sales Executive — Dev International (Ahmedabad | Feb 2021 – Jan 2023)

CERTIFICATIONS:
1. Small Business Marketing Using Facebook
2. Certified Data Scientist
3. Introduction to CRM with HubSpot

KEY HIGHLIGHT:
- Successfully implemented retail strategies that grew repeat customers by 20%.
`;

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Jinal_Solanki_Profile_Summary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#f94caf]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Let's Connect Accent Card (Matching Reference HTML's vibrant pink block) */}
        <div className="card-accent-pink rounded-3xl p-8 sm:p-12 mb-12 shadow-2xl shadow-[#f94caf]/20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/10 text-black text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Career Opportunities</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
              Let's Connect
            </h2>

            <p className="text-lg sm:text-xl font-medium text-black/90 max-w-2xl mx-auto leading-relaxed">
              I am actively seeking opportunities in digital marketing, social media management, and brand promotion.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                id="contact-email-btn"
                href={`mailto:${personalInfo.email}`}
                className="px-8 py-3.5 rounded-xl bg-black text-white font-bold text-sm flex items-center gap-2 hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <Mail className="w-4 h-4 text-[#f94caf]" />
                <span>Email Me</span>
              </a>

              <a
                id="contact-linkedin-btn"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl bg-white text-black font-bold text-sm border-2 border-black hover:bg-neutral-100 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-md"
              >
                <Linkedin className="w-4 h-4 text-[#0a66c2]" />
                <span>LinkedIn</span>
              </a>

              <button
                id="contact-download-btn"
                onClick={handleDownloadProfileSummary}
                className="px-6 py-3.5 rounded-xl bg-black/10 border-2 border-black/30 text-black font-bold text-sm flex items-center gap-2 hover:bg-black/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Summary</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Message Form & Quick Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Message Form */}
          <div className="lg:col-span-7 card-glow rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Send className="w-5 h-5 text-[#f94caf]" />
              <span>Send a Direct Message</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#dad1e6]/80 mb-6">
              Fill in your message below to send an instant pre-filled inquiry.
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-2 animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Opening Email Client...</h4>
                <p className="text-xs text-[#dad1e6]/90">
                  Your mail application will launch with your message pre-filled for {personalInfo.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#dad1e6]/80 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#110c17] text-white border border-[#5c4e69]/50 focus:border-[#f94caf] focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#dad1e6]/80 uppercase tracking-wider mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#110c17] text-white border border-[#5c4e69]/50 focus:border-[#f94caf] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#dad1e6]/80 uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#110c17] text-white border border-[#5c4e69]/50 focus:border-[#f94caf] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#dad1e6]/80 uppercase tracking-wider mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your role inquiry or collaboration idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#110c17] text-white border border-[#5c4e69]/50 focus:border-[#f94caf] focus:outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-btn text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#f94caf]/20 hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Mail</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Contact Info Side Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-glow rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#f94caf]">
                Direct Contact Details
              </h4>

              <div className="p-4 rounded-xl bg-[#110c17]/80 border border-[#5c4e69]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#f94caf]/20 text-[#f94caf]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#dad1e6]/60">Primary Email</p>
                    <p className="text-sm font-semibold text-white font-mono">{personalInfo.email}</p>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-[#241631] text-[#f94caf] border border-[#5c4e69]/40 hover:bg-[#f94caf] hover:text-black transition-colors"
                  title="Copy Email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#110c17]/80 border border-[#5c4e69]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#0a66c2]/20 text-[#0a66c2]">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#dad1e6]/60">Professional Profile</p>
                    <p className="text-sm font-semibold text-white">LinkedIn / Jinal Solanki</p>
                  </div>
                </div>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#241631] text-[#0a66c2] border border-[#5c4e69]/40 hover:bg-[#0a66c2] hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <div className="p-4 rounded-xl bg-[#110c17]/60 border border-[#5c4e69]/20 text-xs text-[#dad1e6]/80 leading-relaxed">
                <p className="font-semibold text-white mb-1">Availability Notice:</p>
                Currently based in the UK, open for full-time & high-impact roles in Digital Marketing, Social Media Management, CRM & Brand Promotion.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
