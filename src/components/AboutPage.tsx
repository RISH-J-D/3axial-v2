import React from 'react';
import { PageHeader } from './PageHeader';
import { StatsSection } from './StatsSection';
import { Backdrop } from './Backdrop';
import { SectorCarousel, type SectorItem } from './SectorCarousel';
import { ScrollReveal } from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

interface AboutPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHome,
  onOpenEnquire
}) => {
  const coreValues = [
    {
      title: 'PE/SE Stamped Connection Design',
      desc: 'Licensed structural connection calculations and FEA verification using IDEA StatiCa and ADSC, providing sealed calculation books across 50 US States and Canada.'
    },
    {
      title: 'Zero-Rework 3-Tier QA/QC Protocol',
      desc: 'Rigorous multi-stage independent checking — automated Tekla C# model audits, senior checker peer review, and PE sign-off — guaranteeing 0% shop floor rework.'
    },
    {
      title: 'Tekla Structures 3D BIM Mastery',
      desc: 'Zero-clash 3D model environment generating automated DSTV, NC1, and DXF machine data with extreme tolerance precision.'
    },
    {
      title: 'Dual-Shift Global Turnaround',
      desc: 'Continuous 24-hour engineering cycle providing overlapping coverage with North American (EST, CST, PST) and European working hours.'
    }
  ];

  const scrollingBadges = [
    { label: 'AISC Licensed Partner', color: '#1270F9' },
    { label: 'PE/SE Stamped Connections', color: '#28A44A' },
    { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
    { label: 'Tekla Certified', color: '#F47106' },
    { label: '1200+ Delivered Projects', color: '#1270F9' },
  ];

  const sectors: SectorItem[] = [
    {
      num: '01',
      name: 'Industrial Structures',
      desc: 'Heavy mill framing, pipe racks, furnace & refinery supports with zero shop-floor clash.',
      image: '/about us/industiral structures.png',
      tag: 'Heavy Industrial'
    },
    {
      num: '02',
      name: 'Commercial Buildings',
      desc: 'Multi-story office towers, corporate headquarters & complex mixed-use commercial steel.',
      image: '/about us/commercial buildings.png',
      tag: 'Corporate & Mixed-Use'
    },
    {
      num: '03',
      name: 'Conveyor Systems',
      desc: 'Transfer towers, conveyor galleries, bents, gravity take-ups & material handling steel.',
      image: '/about us/conveyor systems.png',
      tag: 'Bulk Handling'
    },
    {
      num: '04',
      name: 'Schools & Colleges',
      desc: 'University campus complexes, academic facilities, auditoriums & multi-purpose sports arenas.',
      image: '/about us/school&colleges.png',
      tag: 'Education & Institutional'
    },
    {
      num: '05',
      name: 'Shopping Malls & Convention Centres',
      desc: 'Long-span structural trusses, atrium skylights, expo halls & grand canopy steel.',
      image: '/about us/Shopping Malls & Convention Centres.png',
      tag: 'Long-Span Atriums'
    },
    {
      num: '06',
      name: 'Hospitals and Churches',
      desc: 'High-seismic clinical patient wings, monumental vaulted arches & sacred sanctuary frames.',
      image: '/about us/Hospitals and Churches.png',
      tag: 'High-Seismic & Sacred'
    },
    {
      num: '07',
      name: 'Plate Work & Duct Work',
      desc: 'Heavy industrial ductwork, cyclonic hoppers, bins, silos, transition pieces & chute liners.',
      image: '/about us/Plate Work & Duct Work.png',
      tag: 'Precision Plate Work'
    },
    {
      num: '08',
      name: 'Pre-Engineered Metal Building(PEMB)',
      desc: 'Rigid frame clear-span systems, cold-formed purlins, girts, crane runway beams & canopies.',
      image: '/about us/Pre-Engineered Metal Building(PEMB).png',
      tag: 'Clear-Span Systems'
    },
  ];

  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      {/* 
        Sticky Wrapper: Encompasses from the top of About Us down to the end of the 3D Sector Showcase.
        The continuous scrolling ticker sticks to the bottom of the screen throughout this entire range,
        then naturally rests/stays at the end of the Sector Showcase as the user scrolls further down.
      */}
      <div className="relative">
        {/* Page Header Banner */}
        <PageHeader
          title="Engineering Precision in Every Detail"
          subtitle="Global steel drafting, detailing, and estimation services tailored for diverse construction needs across international markets."
          badge="About 3 Axial"
          currentTab="About Us"
          onNavigateHome={onNavigateHome}
        />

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
                    Specialised Detailing &amp; Estimation
                  </span>
                </ScrollReveal>
                <ScrollReveal delay={0.06}>
                  <h2 className="display-lg text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.1] tracking-tight">
                    High-quality steel drafting, detailing, and estimation services<span className="text-[#0099ff]">.</span>
                  </h2>
                </ScrollReveal>
              </div>

              {/* Two-Column Editorial Spread - Seamlessly Filled Without Gaps */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2 border-t border-[#929da7]/25">
                {/* Left Column: Lead Narrative & Full Value Proposition */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                  <ScrollReveal delay={0}>
                    <p className="font-display text-lg sm:text-xl md:text-[22px] text-slate-900 font-semibold leading-relaxed tracking-tight">
                      “At 3 Axial Steel, we specialise in delivering high-quality steel drafting, detailing, and estimation services tailored for diverse construction needs across global markets.”
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.06}>
                    <p className="text-slate-700 text-base leading-relaxed font-normal">
                      Backed by years of experience and a team of dedicated professionals, we provide solutions that enhance structural integrity, reduce fabrication errors, and optimize project timelines.
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.12}>
                    <p className="text-slate-700 text-base leading-relaxed font-normal">
                      With every structure we detail, we bring unmatched precision, commitment, and craftsmanship. Our team thrives on delivering architectural and structural steel detailing solutions that are not only technically sound but also on time and quality-assured. We pride ourselves on being a <strong className="text-slate-950 font-bold">one-stop solution</strong> for the construction industry’s steel detailing needs — from concept to construction-ready outputs.
                    </p>
                  </ScrollReveal>
                </div>

                {/* Right Column: Scope of Detailing in Premium Box */}
                <ScrollReveal delay={0.1} className="lg:col-span-6 flex flex-col justify-between">
                  <div className="p-7 sm:p-9 bg-slate-900 text-white rounded-3xl shadow-xl relative overflow-hidden flex flex-col justify-between h-full border border-slate-800">
                    <div className="absolute top-0 right-0 w-36 h-36 bg-[#1270F9]/20 rounded-full blur-3xl pointer-events-none" />
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#f47106] font-bold block mb-3">
                        Scope of Detailing
                      </span>
                      <p className="text-slate-200 text-base sm:text-[17px] leading-relaxed">
                        From 3D tender modeling using <strong className="text-white">Tekla Structures (X-steel)</strong> to detailed shop and erection drawings, our work reflects precision and compliance with international standards — both imperial and metric. Whether it’s miscellaneous steel detailing, joist and deck drawings, or steel connection design, we ensure every project is executed with clarity, accuracy, and engineering excellence.
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="uppercase tracking-wider">Zero Shop-Floor Clash</span>
                      <span className="text-[#28A44A] font-bold uppercase tracking-wider">100% Code Verified</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* ============================================================== */}
            {/* 2. CORE STATEMENT: ARCHITECTURAL TYPOGRAPHY HERO */}
            {/* ============================================================== */}
            <div className="relative py-7 sm:py-9 border-y border-[#929da7]/30 text-center">
              {/* Ambient Cartesian Crosshairs */}
              <div className="absolute top-0 left-1 -translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute top-0 right-1 -translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute bottom-0 left-1 translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>
              <div className="absolute bottom-0 right-1 translate-y-1/2 font-mono text-xs text-slate-300 pointer-events-none">+</div>

              <div className="max-w-4xl mx-auto space-y-4 px-2">
                <ScrollReveal delay={0}>
                  <blockquote className="font-display text-xl sm:text-3xl md:text-[36px] text-slate-900 font-bold leading-[1.24] tracking-tight">
                    “Experience our work firsthand and witness our efficiency in action — we believe every first-time customer is a customer for life.”
                  </blockquote>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <p className="font-sans text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
                    We are shaping the future of business by building strong foundations through smart structural design and precise steel detailing.
                  </p>
                </ScrollReveal>
              </div>
            </div>

            {/* ============================================================== */}
            {/* 3. BROAD SECTOR CAPABILITIES: 3D COVERFLOW SHOWCASE */}
            {/* ============================================================== */}
            <div className="space-y-6 sm:space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-7xl mx-auto">
                <div className="max-w-3xl space-y-3">
                  <ScrollReveal delay={0} className="flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[#1270F9]" />
                    <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-extrabold text-[#1270F9]">
                      Proven Sector Capabilities
                    </span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.06}>
                    <h3 className="display-md text-slate-900 text-2xl sm:text-4xl font-display font-bold">
                      Specialized detailing solutions across construction sectors<span className="text-[#1270F9]">.</span>
                    </h3>
                  </ScrollReveal>
                </div>
                <ScrollReveal delay={0.1}>
                  <p className="text-slate-600 text-sm max-w-md leading-relaxed">
                    With proven expertise at 3 Axial, our detailing capabilities span industrial plants, commercial buildings, and infrastructure projects across 8 specialized construction sectors.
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
          <div className="bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] rounded-3xl p-7 sm:p-10 shadow-sm space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <ScrollReveal delay={0}>
                <p className="label text-xs sm:text-sm text-[#f47106] font-bold">Technology Benchmark</p>
              </ScrollReveal>
              <ScrollReveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 leading-tight tracking-tight">
                  Why Fabricators Partner with <span className="text-[#0099ff]">3 Axial</span><span className="dot">.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  Our technology stack and quality protocols set the standard for modern structural steel detailing.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {coreValues.map((v, idx) => (
                <ScrollReveal
                  key={idx}
                  delay={idx * 0.08}
                  className={`p-6 sm:p-8 bg-slate-50/70 border border-[#929da7]/30 rounded-3xl flex items-start gap-4 sm:gap-5 hover:bg-white hover:border-[#0099ff] transition-all border-l-4 ${idx % 2 === 0 ? 'border-l-[#0099ff]' : 'border-l-[#f47106]'
                    }`}
                >
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">{v.title}</h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{v.desc}</p>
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

