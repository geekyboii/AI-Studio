import React from 'react';
import { Building2, ShoppingBag, Landmark, ArrowRight, CheckCircle2 } from 'lucide-react';

export const RoleSpotlights: React.FC = () => {
  return (
    <section id="roles" className="py-16 md:py-24 relative bg-[#110c17]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f94caf]/10 border border-[#f94caf]/30 text-[#f94caf] text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>In-Depth Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Role <span className="text-gradient">Spotlights</span>
          </h2>
          <p className="text-[#dad1e6]/80 text-base sm:text-lg mt-3">
            Examining the specific contributions and transferable capabilities developed across corporate administration, UK retail, and international trade.
          </p>
          <div className="w-16 h-1 bg-gradient-btn mx-auto mt-4 rounded-full" />
        </div>

        {/* Spotlight 1: Greyline Administrator */}
        <div className="card-glow rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#31233e] text-[#f94caf] border border-[#5c4e69]/40">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#f94caf] uppercase tracking-wider">Corporate Administration</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    Current Role: Administrator at Greyline
                  </h3>
                  <p className="text-xs text-[#dad1e6]/70">Apr 2026 – Present | London Area, UK</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                Since April 2026, I have been serving as an Administrator at Greyline in the London area. In this role, I apply my organisational skills and attention to detail to support business operations and ensure smooth administrative workflows.
              </p>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                This position complements my retail and sales background, allowing me to further develop my professional capabilities in a corporate environment whilst completing my MBA studies in Digital Marketing.
              </p>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                The role has provided valuable exposure to business processes and cross-functional collaboration, strengthening the transferable skills I bring to digital marketing roles.
              </p>

              <div className="pt-4 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Workflow Optimization</span>
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Cross-Functional Liaison</span>
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Business Operations</span>
              </div>
            </div>

            {/* Visual Callout Card */}
            <div className="lg:col-span-5 bg-[#31233e]/80 rounded-2xl p-6 border border-[#5c4e69]/50 flex flex-col justify-between h-full">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#f94caf] mb-4">
                Key Professional Takeaways
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#f94caf] shrink-0 mt-0.5" />
                  <span>Precision in managing complex corporate workflows and documentation.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#f94caf] shrink-0 mt-0.5" />
                  <span>Integrating academic MBA frameworks directly into daily administration.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#f94caf] shrink-0 mt-0.5" />
                  <span>Strengthening client communication in high-expectation London corporate settings.</span>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-[#5c4e69]/40 flex items-center justify-between text-xs text-[#dad1e6]/60">
                <span>London Business Hub</span>
                <span className="text-[#f94caf] font-semibold">UK Experience</span>
              </div>
            </div>

          </div>
        </div>

        {/* Spotlight 2: JD Sports Fashion */}
        <div className="card-glow rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 order-2 lg:order-1 bg-[#31233e]/80 rounded-2xl p-6 border border-[#5c4e69]/50 flex flex-col justify-between h-full">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#ff6680] mb-4">
                Retail to Marketing Bridge
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#ff6680] shrink-0 mt-0.5" />
                  <span>Direct understanding of consumer shopping psychology and impulse decision triggers.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#ff6680] shrink-0 mt-0.5" />
                  <span>Visual merchandising strategies that drive high floor traffic and conversions.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dad1e6]">
                  <CheckCircle2 className="w-4 h-4 text-[#ff6680] shrink-0 mt-0.5" />
                  <span>Proven record in building repeat store visits that fuel overall brand growth.</span>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-[#5c4e69]/40 flex items-center justify-between text-xs text-[#dad1e6]/60">
                <span>Fashion & Sportswear</span>
                <span className="text-[#ff6680] font-semibold">UK Retail Leader</span>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#31233e] text-[#ff6680] border border-[#5c4e69]/40">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#ff6680] uppercase tracking-wider">UK Retail Excellence</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    Retail Experience: JD Sports Fashion
                  </h3>
                  <p className="text-xs text-[#dad1e6]/70">Dec 2024 – Present | United Kingdom</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                As a Sales Assistant at JD Sports Fashion since December 2024, I have been immersed in a fast-paced retail environment that demands exceptional customer engagement and product knowledge. This role has sharpened my ability to connect with diverse customers, understand their needs, and deliver personalised shopping experiences.
              </p>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                Working in one of the UK's leading sports fashion retailers has deepened my expertise in visual merchandising, inventory management, and sales-driven customer interactions. I have consistently contributed to store performance through proactive engagement and relationship-building.
              </p>

              <p className="text-sm sm:text-base text-[#dad1e6]/90 leading-relaxed">
                This experience directly informs my digital marketing approach — the principles of understanding customer behaviour and driving loyalty translate seamlessly from the shop floor to online campaigns.
              </p>

              <div className="pt-4 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Visual Merchandising</span>
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Inventory Control</span>
                <span className="px-3 py-1 rounded-md bg-[#110c17] text-[#dad1e6] border border-[#5c4e69]/30">Customer Engagement</span>
              </div>
            </div>

          </div>
        </div>

        {/* Spotlight 3: Earlier Sales Roles in India */}
        <div className="card-glow rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold text-[#cd42d7] uppercase tracking-wider">International Sales Experience</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Earlier Sales Roles in India
            </h3>
            <p className="text-sm sm:text-base text-[#dad1e6]/80 mt-2">
              My professional foundation was built in India, where I developed core sales and customer relationship skills across two distinct industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="p-6 rounded-2xl bg-[#110c17]/80 border-l-4 border-l-[#f94caf] border border-[#5c4e69]/40 space-y-3">
              <h4 className="text-lg font-bold text-white">
                Doctor Detox Wellness Private Limited
              </h4>
              <p className="text-xs font-semibold text-[#f94caf]">
                Sales Executive | Feb 2023 – Jul 2023 (6 months) | Ahmedabad
              </p>
              <p className="text-sm text-[#dad1e6]/80 leading-relaxed">
                Six months driving sales in the wellness sector, honing consultative selling techniques and building trust-based customer relationships in a competitive market.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#110c17]/80 border-l-4 border-l-[#cd42d7] border border-[#5c4e69]/40 space-y-3">
              <h4 className="text-lg font-bold text-white">
                Dev International
              </h4>
              <p className="text-xs font-semibold text-[#cd42d7]">
                Sales Executive | Feb 2021 – Jan 2023 (2 years) | Ahmedabad, India
              </p>
              <p className="text-sm text-[#dad1e6]/80 leading-relaxed">
                Two years of sustained sales performance, developing deep expertise in client communication, negotiation, and revenue growth strategies within an international trade context.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
