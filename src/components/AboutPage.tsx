import React from 'react';
import { PageHeader } from './PageHeader';
import { StatsSection } from './StatsSection';
import { Backdrop } from './Backdrop';
import { SectorCarousel, type SectorItem } from './SectorCarousel';
import { ScrollReveal } from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface AboutPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHome,
  onOpenEnquire
}) => {
  const { config } = useSiteConfig();
  const { about } = config;
  const coreValues = about.highlights;
  const scrollingBadges = [
    { label: 'AISC Licensed Partner', color: '#1270F9' },
    { label: 'PE/SE Stamped Connections', color: '#28A44A' },
    { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
    { label: 'Tekla Certified', color: '#F47106' },
    { label: '1200+ Delivered Projects', color: '#1270F9' },
  ];
  const sectors: SectorItem[] = about.sectors;

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      {/* 
        Sticky Wrapper: Encompasses from the top of About Us down to the end of the 3D Sector Showcase.
        The continuous scrolling ticker sticks to the bottom of the screen throughout this entire range,
        then naturally rests/stays at the end of the Sector Showcase as the user scrolls further down.
      */}
      <div className="relative">
        {/* Page Header Banner */}
      <div
        data-edit-section="about"
        data-edit-group="about-narrative"
        data-edit-label="About Page Header Banner"
        data-edit-field="Header Badge, Header Title, Header Subtitle"
      >
        <PageHeader
          title={about.header.title}
          subtitle={about.header.subtitle}
          badge={about.header.badge}
          currentTab="About Us"
          onNavigateHome={onNavigateHome}
        />
      </div>

        {/* Main Content Area: Editorial Narrative, Core Statement & 3D Sector Showcase */}
        <div className="section pb-6 pt-6 sm:pt-8">
          <div className="shell space-y-8 sm:space-y-10">

            {/* ============================================================== */}
            {/* 1. EDITORIAL STORY: WHO WE ARE & WHAT WE DELIVER (NO CARDS) */}
            {/* ============================================================== */}
            <div className="space-y-8 sm:space-y-10">
              {/* Header Eyebrow & Bold Heading */}
              <div className="max-w-4xl space-y-3">
                <ScrollReveal delay={0} className="flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-[#f47106]" />
                  <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-extrabold text-[#f47106]">
                    {about.missionEyebrow}
                  </span>
                </ScrollReveal>
                <ScrollReveal delay={0.06}>
                  <h2 className="display-lg text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.1] tracking-tight">
                    {about.missionHeading}<span className="text-[#0099ff]">.</span>
                  </h2>
                </ScrollReveal>
              </div>

              {/* Two-Column Editorial Spread - Seamlessly Filled Without Gaps */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2 border-t border-[#929da7]/25">
                {/* Left Column: Lead Narrative & Full Value Proposition */}
                <div
                data-edit-section="about"
                data-edit-group="about-narrative"
                data-edit-label="About Story & Narrative"
                data-edit-field="Story Eyebrow, Main Narrative Heading & Narrative Paragraphs"
                className="lg:col-span-6 flex flex-col justify-between space-y-5"
              >
                  {about.missionParagraphs.map((para, i) => (
                    <ScrollReveal key={i} delay={i * 0.06}>
                      <p
                        className={
                          i === 0
                            ? 'font-display text-lg sm:text-xl md:text-[22px] text-slate-900 font-semibold leading-relaxed tracking-tight'
                            : 'text-slate-700 text-base leading-relaxed font-normal'
                        }
                      >
                        {para}
                      </p>
                    </ScrollReveal>
                  ))}
                </div>

                {/* Right Column: Scope of Detailing in Premium Box */}
                <ScrollReveal
                  delay={0.1}
                  data-edit-section="about"
                  data-edit-group="about-scope"
                  data-edit-label="Scope of Detailing Card"
                  data-edit-field="Edit Scope Label, Paragraph Body & Tags"
                  className="lg:col-span-6 flex flex-col justify-between"
                >
                  <div className="p-7 sm:p-9 bg-slate-900 text-white rounded-3xl shadow-xl relative overflow-hidden flex flex-col justify-between h-full border border-slate-800">
                    <div className="absolute top-0 right-0 w-36 h-36 bg-[#1270F9]/20 rounded-full blur-3xl pointer-events-none" />
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#f47106] font-bold block mb-3">
                        {about.scopeLabel}
                      </span>
                      <p className="text-slate-200 text-base sm:text-[17px] leading-relaxed">
                        {about.scopeText}
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="uppercase tracking-wider">{about.scopeLeftTag}</span>
                      <span className="text-[#28A44A] font-bold uppercase tracking-wider">{about.scopeRightTag}</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* ============================================================== */}
            {/* 2. CORE STATEMENT: ARCHITECTURAL TYPOGRAPHY HERO */}
            {/* ============================================================== */}
            <div
              data-edit-section="about"
              data-edit-group="about-scope"
              data-edit-label="Core Statement Quote"
              data-edit-field="Edit Statement Quote & Subtext"
              className="relative py-7 sm:py-9 border-y border-[#929da7]/30 text-center"
            >
              {/* Ambient Cartesian Crosshairs */}
              <div className="absolute top-0 left-1 -translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute top-0 right-1 -translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute bottom-0 left-1 translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute bottom-0 right-1 translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>

              <div className="max-w-4xl mx-auto space-y-4 px-2">
                <ScrollReveal delay={0}>
                  <blockquote className="font-display text-xl sm:text-3xl md:text-[36px] text-slate-900 font-bold leading-[1.24] tracking-tight">
                    {about.statementQuote}
                  </blockquote>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <p className="font-sans text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
                    {about.statementSubtext}
                  </p>
                </ScrollReveal>
              </div>
            </div>

            {/* ============================================================== */}
            {/* 3. BROAD SECTOR CAPABILITIES: 3D COVERFLOW SHOWCASE */}
            {/* ============================================================== */}
            <div
              data-edit-section="about"
              data-edit-group="about-sectors"
              data-edit-label="Construction Sectors 3D Showcase"
              data-edit-field="Add / Edit / Delete Sector Cards & Images"
              className="space-y-6 sm:space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-7xl mx-auto">
                <div className="max-w-3xl space-y-3">
                  <ScrollReveal delay={0} className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#1270F9]" />
                    <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-extrabold text-[#1270F9]">
                      {about.sectorsEyebrow}
                    </span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.06}>
                    <h3 className="display-md text-slate-900 text-2xl sm:text-4xl font-display font-bold">
                      {about.sectorsHeading}<span className="text-[#1270F9]">.</span>
                    </h3>
                  </ScrollReveal>
                </div>
                <ScrollReveal delay={0.1}>
                  <p className="text-slate-600 text-sm max-w-md leading-relaxed">
                    {about.sectorsSubtitle}
                  </p>
                </ScrollReveal>
              </div>

              {/* 3D Auto-Scrolling Sector Showcase with Real Images */}
              <ScrollReveal delay={0.08}>
                <SectorCarousel items={sectors} />
              </ScrollReveal>
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* 4. EDGE-TO-EDGE CONTINUOUS SCROLLING TICKER (DOCKED) */}
        {/* Placed cleanly below Sector Showcase without overlapping carousel controls */}
        {/* ============================================================== */}
        <div className="relative z-20 w-full bg-slate-950/95 backdrop-blur-md border-y border-[#929da7]/30 py-4 overflow-hidden marquee-wrap shadow-lg">
          <div className="animate-marquee-ltr flex items-center gap-12 pr-12 whitespace-nowrap">
            {[...scrollingBadges, ...scrollingBadges, ...scrollingBadges, ...scrollingBadges].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-3.5 text-base sm:text-lg font-mono font-semibold text-slate-200 tracking-wider uppercase whitespace-nowrap shrink-0"
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0 animate-pulse" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 5. STATS, PILLARS & CONVERSION CTA (OUTSIDE STICKY WRAPPER) */}
      {/* ============================================================== */}
      <div className="section py-8 sm:py-12">
        <div className="shell space-y-8 sm:space-y-10">
          {/* Stats Bar */}
          <StatsSection flush />

          {/* Core Pillars / Technology Benchmark */}
          <div
            data-edit-section="about"
            data-edit-group="about-highlights"
            data-edit-label="Technology Benchmark Pillars"
            data-edit-field="Add / Edit / Delete Benchmark Highlight Cards"
            className="bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] rounded-3xl p-7 sm:p-10 shadow-sm space-y-8"
          >
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <ScrollReveal delay={0}>
                <p className="label text-xs sm:text-sm text-[#f47106] font-bold">Our Technology &amp; Standards</p>
              </ScrollReveal>
              <ScrollReveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 leading-tight tracking-tight">
                  Why Builders Choose <span className="text-[#0099ff]">3 Axial</span><span className="dot">.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  Our modern 3D software and triple-checked workflows keep your steel drawings clear and accurate.
                </p>
              </ScrollReveal>
            </div>

            <div className="ag-grid ag-gap-md md:ag-cols-2">
              {coreValues.map((v, idx) => (
                <ScrollReveal
                  key={v.id}
                  delay={idx * 0.08}
                  data-drag-list="about.highlights"
                  data-drag-index={idx}
                  data-drag-label={v.value}
                  className={`cms-card p-6 sm:p-8 bg-slate-50/70 border border-[#929da7]/30 rounded-3xl flex items-start gap-4 sm:gap-5 hover:bg-white hover:border-[#0099ff] transition-all border-l-4 ${idx % 2 === 0 ? 'border-l-[#0099ff]' : 'border-l-[#f47106]'
                    }`}
                >
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">{v.value} — {v.label}</h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{v.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Bottom Action CTA */}
          <ScrollReveal className="bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#0099ff] rounded-3xl p-7 sm:p-10 shadow-sm text-center space-y-4">
            <h3 className="display-sm text-slate-900">Need Precision Steel Detailing for Your Project?</h3>
            <p className="lede max-w-xl mx-auto text-sm">
              Our estimation team provides thorough pre-bid tonnage reviews and preliminary Tekla models within 24 to 48 hours.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenEnquire}
                className="btn btn-primary"
              >
                <span>Request Project Proposal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </Backdrop>
  );
};

