import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { smoothScrollTo } from './SmoothScrollController';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { sanitizeHref } from '../cms/sanitize';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenEnquire: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenEnquire }) => {
  const { config } = useSiteConfig();
  const { chrome, contact } = config;
  const telHref = `tel:${chrome.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer
      data-edit-section="chrome"
      data-edit-group="chrome-footer"
      data-edit-label="Corporate Footer, CTA & Bio"
      data-edit-field="Footer CTA Headline, Company Bio, Certification Chips & Copyright"
      className="relative bg-slate-950 text-white border-t-4 border-[#0099ff] pt-12 pb-8 transition-all z-20 overflow-hidden"
    >
      {/* Industrial Steel Construction Backdrop */}
      <img
        src="/steel-construction-bg.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-15 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/95 to-slate-950 pointer-events-none" />

      <div className="shell relative z-10">

        {/* Closing Call to Action */}
        <div className="pb-8 pt-1 border-b border-white/[0.12] mb-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8 space-y-3">
              <ScrollReveal delay={0}>
                <p className="eyebrow text-[#0099ff]">
                  {chrome.footerCtaEyebrow}
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.06}>
                <h3 className="display-md text-white">
                  {chrome.footerCtaTitle}<span className="text-[#0099ff]">?</span>
                </h3>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-serif italic text-white/80 text-xl sm:text-2xl mt-2">
                  {chrome.footerCtaQuote}
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.12} className="md:col-span-4 md:text-right">
              <button
                onClick={onOpenEnquire}
                className="btn btn-accent px-8 py-4 text-base font-bold shadow-2xl"
              >
                <span>{chrome.footerCtaButton}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>
        </div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/[0.12]">

          {/* Col 1 & 2: Brand & Credentials (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <ScrollReveal delay={0} className="flex flex-wrap items-center gap-4 sm:gap-5">
              <img
                src={chrome.footerLogo}
                alt="3Axial Logo"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
              />
              <img
                src="/footer-aisc.webp"
                alt="AISC Member"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
              />
              <img
                src="/footer-nisd.webp"
                alt="NISD Member"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
              />
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md font-normal">
                {chrome.footerBio}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex flex-wrap items-center gap-2 pt-2">
              {chrome.footerChips.map((chip, idx) => (
                <span key={idx} className="chip bg-white/[0.08] border-white/15 text-white/95 font-medium text-xs">
                  {chip}
                </span>
              ))}
            </ScrollReveal>
          </div>

          {/* Col 3: Navigation Links (lg:col-span-2) */}
          <ScrollReveal delay={0.06} className="lg:col-span-2">
            <p className="label mb-5 text-[#0099ff] font-bold">Explore</p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-300">
              {chrome.navItems.filter(n => n.visible).map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => {
                      setActiveTab(tab.id);
                      smoothScrollTo(0);
                    }}
                    className="hover:text-white transition-colors flex items-center gap-2 group font-medium"
                  >
                    <span className="text-[#0099ff] transition-colors">/</span>
                    <span>{tab.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Col 4: Detailing Capabilities (lg:col-span-2) */}
          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <p className="label mb-5 text-[#0099ff] font-bold">Capabilities</p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-300">
              <li>Commercial Steel Detailing</li>
              <li>Industrial Framing &amp; Piperacks</li>
              <li>Stairs, Rails &amp; Misc Steel</li>
              <li>AISC / CISC Connection Design</li>
              <li>Advance Bill of Materials (ABM)</li>
              <li>Tekla Zero-Clash BIM Models</li>
            </ul>
          </ScrollReveal>

          {/* Col 5: Global Offices & Clickable Google Maps Locations (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <ScrollReveal delay={0}>
              <p className="label mb-5 text-[#0099ff] font-bold">Global Offices &amp; Inquiries</p>

              {/* Direct Phone & Email */}
              <div className="space-y-3 text-sm sm:text-base text-slate-300">
                <div>
                  <a href={telHref} className="hover:text-white transition-colors font-mono font-medium">
                    {chrome.phone}
                  </a>
                </div>
                <div>
                  <a href={`mailto:${chrome.email}`} className="hover:text-white transition-colors font-mono font-medium">
                    {chrome.email}
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {contact.offices.map((office, idx) => (
              <ScrollReveal key={office.id} delay={0.05 + idx * 0.04}>
                <a
                  href={sanitizeHref(office.mapUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#0099ff] transition-all"
                  title={`Open ${office.title} in Google Maps`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span style={{ color: office.accentColor }} className="text-xs font-mono font-bold uppercase">
                        {office.title}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0099ff] transition-colors" />
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {office.address}
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

        </div>

        {/* Bottom Legal / Timezone Bar */}
        <ScrollReveal delay={0.08} className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-8 text-xs sm:text-sm font-mono text-slate-400 border-t border-white/[0.08] text-center sm:text-left">
          <p>© {new Date().getFullYear()} {chrome.footerCopyright}</p>
          <p className="tracking-widest uppercase text-slate-400">Bengaluru (HQ) · Coimbatore · Austin, TX · Global</p>
        </ScrollReveal>

      </div>
    </footer>
  );
};
