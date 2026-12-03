import React, { useState } from 'react';
import { HeroVideoBanner } from './HeroVideoBanner';
import { Backdrop } from './Backdrop';
import { GlobalDeliveryMap } from './GlobalDeliveryMap';
import { FramerCardDeck, type DeckCardItem } from './FramerCardDeck';
import { FocusReasonsDeck, type ReasonItem } from './FocusReasonsDeck';
import { ScrollReveal } from './ScrollReveal';
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

interface HomeSectionProps {
  onOpenEnquire: () => void;
  onNavigateTab: (tab: string) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  onOpenEnquire,
  onNavigateTab
}) => {
  // Form State for Inline Enquiry
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    scope: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', scope: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/3axial-Elements.jpg';
    link.download = '3Axial-Steel-Detailing-Brochure.jpg';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const serviceDeckItems: DeckCardItem[] = [
    {
      id: '01',
      num: '01',
      title: 'Pre-Bid Estimations & ABM',
      desc: '3D tender models in Tekla Structures extracting Advance Bill of Materials (ABM) with preliminary marks, phases, and lot sequences for winning competitive global bids.',
      tag: 'Tekla 3D',
      accentColor: '#1270F9', // Logo Blue
      standards: 'AISC · CISC · ASTM',
      detailedScope: [
        'Preliminary 3D tender framing models in Tekla Structures',
        'Accurate structural tonnage extraction & material take-offs',
        'Advance Bill of Materials (ABM) for early steel mill orders',
        'Preliminary marks, phases & lot sequences for winning bids'
      ],
      deliverables: [
        'Advance Bill of Materials (ABM)',
        '3D Tender Model (.ifc / .tekla)',
        'Comprehensive Material Take-Off Summary',
        'Bid Phase Sequence Erection Logic'
      ],
      software: 'Tekla Structures · Advanced Estimation Data-Link'
    },
    {
      id: '02',
      num: '02',
      title: 'Structural Steel Detailing',
      desc: 'Complete shop fabrication drawings and general arrangement (GA) erection drawings formatted for both imperial and metric fabrication shops under rigorous AISC and CISC standards.',
      tag: 'Shop & GA',
      accentColor: '#F47106', // Logo Orange
      standards: 'AISC 303 / 360 · CISC',
      detailedScope: [
        'Complete shop fabrication assembly drawings with full bill of materials',
        'General arrangement (GA) erection plans, sections & 3D anchor bolt layouts',
        'Formatted for both imperial and metric fabrication shops worldwide',
        'Automated CNC export files (.NC1, DXF, KISS, FabTrol, FabSuite)'
      ],
      deliverables: [
        'Fabrication Shop Assembly Drawings',
        'GA Erection Drawings & Anchor Bolt Plans',
        'Advance Bill of Materials & Bolt Lists',
        'CNC Data (.NC1 / DXF / DSTV)'
      ],
      software: 'Tekla Structures · SDS2 · AutoCAD'
    },
    {
      id: '03',
      num: '03',
      title: 'Miscellaneous Steel Detailing',
      desc: 'Specialized detailing for complex architectural metals, monumental stairs, industrial cage ladders, roof access hatches, handrails, dumpster gates, and mechanical screens.',
      tag: 'Architectural Metals',
      accentColor: '#28A44A', // Logo Green
      standards: 'NAAMM · ADA · OSHA · IBC',
      detailedScope: [
        'Monumental pan stairs, curved stringers & industrial egress stairs',
        'ADA compliant multi-line handrails, guardrails & glass balustrades',
        'Industrial cage ladders, ships ladders & roof access hatches',
        'Dumpster gates, mechanical rooftop screens, canopies & dunnage'
      ],
      deliverables: [
        'Stair & Railing Shop Drawings',
        'Field Verification Erection Layouts',
        'Architectural Metal Part Drawings',
        'Connection & Anchor Details'
      ],
      software: 'Tekla Structures · Advance Steel'
    },
    {
      id: '04',
      num: '04',
      title: 'Connection Design & Stamping',
      desc: 'Verified structural connection calculations and engineering verification using Advance Design Steel Connections (ADSC) and IDEA StatiCa, complete with PE/SE stamped calculation books.',
      tag: 'PE / SE Stamped',
      accentColor: '#1270F9', // Logo Blue
      standards: 'AISC 360 / 341 · Eurocode 3',
      detailedScope: [
        'Verified structural connection calculations & joint design',
        'Engineering verification using ADSC & IDEA StatiCa finite element analysis',
        'Economical connection design balancing fabrication speed and erection safety',
        'Licensed Professional Engineer (PE/SE) stamped calculation books'
      ],
      deliverables: [
        'PE/SE Stamped Calculation Books',
        'IDEA StatiCa 3D Joint Stress Reports',
        'ADSC Verification Calculation Summaries',
        'Optimized Weld & Bolt Schedules'
      ],
      software: 'ADSC · IDEA StatiCa · RAM Connection'
    },
    {
      id: '05',
      num: '05',
      title: 'Research & Development (R&D)',
      desc: 'Dedicated in-house software division writing custom Tekla C# Open API plugins, automated modeling macros, and parametric component libraries that eliminate drafting human error.',
      tag: 'Tekla Open API',
      accentColor: '#F47106', // Logo Orange
      standards: 'Tekla Open API · C# .NET',
      detailedScope: [
        'Dedicated in-house software division writing custom Tekla C# Open API plugins',
        'Automated modeling macros and drawing validation tools',
        'Parametric component libraries tailored to client fabrication preferences',
        'Automated clash detection eliminating drafting human error'
      ],
      deliverables: [
        'Custom C# Tekla Plugins',
        'Parametric Component (.uel) Libraries',
        'Automated Quality Checking Scripts',
        'ERP/BIM Direct Integration Tools'
      ],
      software: 'C# .NET · Tekla Structures Open API · Visual Studio'
    },
  ];

  const whyReasons: ReasonItem[] = [
    {
      num: '01',
      title: 'Connection Design & Global Codes',
      desc: 'AISC 360-16, AISC 341 Seismic Provisions, CISC S16, and Eurocode 3 verified joint engineering with PE/SE stamped calculation books.',
      metric: 'PE / SE Stamped',
      accentColor: '#1270F9', // Logo Blue
      tag: 'Licensed Stamping',
      iconName: 'shield',
      points: [
        'AISC 360 & 341 seismic connection design',
        'IDEA StatiCa FEA stress-strain joint checks',
        'Sealed calculation books for city permit approval'
      ],
    },
    {
      num: '02',
      title: 'On-time delivery',
      desc: 'Disciplined milestone tracking and dual-shift execution keep fabrication and field erection schedules on track.',
      metric: 'Zero Production Delays',
      accentColor: '#F47106', // Logo Orange
      tag: 'Fast-Track',
      iconName: 'clock',
      points: [
        'Multi-stage phased lot deliveries',
        'Real-time model progression tracking',
        'Fabrication milestone adherence'
      ],
    },
    {
      num: '03',
      title: 'Transparent collaboration',
      desc: 'Direct, regular communication with senior detailing project leads — engineering questions answered, not deferred.',
      metric: 'Direct Lead Access',
      accentColor: '#28A44A', // Logo Green
      tag: 'Direct Sync',
      iconName: 'network',
      points: [
        'Single point of contact project lead',
        'Rapid RFI resolution within 24 hours',
        'Direct 3D web model viewer reviews'
      ],
    },
    {
      num: '04',
      title: 'Zero-Rework 3-Tier QA/QC',
      desc: 'Multi-stage internal auditing from automated Tekla C# clash scripts to senior fabrication checker review ensures 0% shop floor rework.',
      metric: '0% Shop Rework',
      accentColor: '#1270F9', // Logo Blue
      tag: 'Certified Quality',
      iconName: 'trending',
      points: [
        'Automated Tekla C# clash detection scripts',
        'Independent senior checker peer review',
        'Direct CNC (DSTV/NC1) machine file verification'
      ],
    },
    {
      num: '05',
      title: 'Round-the-clock support',
      desc: 'Dual-shift engineering teams provide overlapping coverage with client working days across North America and Europe.',
      metric: '24/7 Global Overlap',
      accentColor: '#F47106', // Logo Orange
      tag: 'Dual-Shift',
      iconName: 'headset',
      points: [
        'EST, CST & PST overlapping hours',
        'Overnight turnaround on urgent revisions',
        'Continuous 24-hour engineering cycle'
      ],
    },
    {
      num: '06',
      title: 'Scalable team structure',
      desc: 'Flexible resourcing that adapts quickly to complex project phases, revision rounds, and aggressive milestones.',
      metric: 'Dynamic Pods',
      accentColor: '#28A44A', // Logo Green
      tag: 'Agile Scale',
      iconName: 'users',
      points: [
        'Dedicated senior Tekla modelers pod',
        'Instant ramp-up for large tonnages',
        'Strict 3-tier internal QA/QC checking'
      ],
    },
  ];

  const testimonials = [
    {
      quote: "I've had the pleasure of working with 3 Axial Steel Structures, and I can confidently say they are among the best in the detailing industry. Their management is highly professional and truly values their clients. With a strong commitment to quality and integrity, they are fully equipped to handle even the largest steel detailing projects.",
      author: "Marissa James",
      role: "Verified Client"
    },
    {
      quote: "3 Axial Steel Detailers are one of the best detailing companies I've had the opportunity to work with. Their management is highly professional and genuinely values their clients. With a strong focus on quality and integrity, 3 Axial is well-equipped to handle even the most complex steel detailing projects.",
      author: "Srinath",
      role: "Verified Client"
    }
  ];

  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.22} className="space-y-0">
      {/* 1. Full-Screen Hero Video Banner */}
      <HeroVideoBanner
        onOpenEnquire={onOpenEnquire}
        onExploreProjects={() => onNavigateTab('projects')}
      />

      {/* 2. About 3 Axial Overview */}
      <section className="pt-8 sm:pt-12 pb-0 bg-[#fdfdfe]/40 backdrop-blur-[1px]">
        <div className="shell">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <ScrollReveal delay={0}>
              <p className="eyebrow">
                About 3 Axial
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <h2 className="display-lg text-slate-900">
                A detailing partner built on shop-floor experience<span className="text-[#0099ff]">.</span>
              </h2>
            </ScrollReveal>

            <div className="space-y-6 max-w-4xl mx-auto text-slate-700 text-base sm:text-lg md:text-xl leading-relaxed text-left sm:text-center font-normal">
              <ScrollReveal delay={0.1}>
                <p>
                  <strong className="text-slate-950 font-bold">3Axial Steel Detailing Services Pvt Ltd</strong> is a premier steel detailing firm headquartered in Bengaluru, with engineering branch operations in Coimbatore and Austin, Texas (USA), delivering code-compliant steel detailing across North America, Europe and Australia. Across more than 1200 projects, we have worked in every construction segment — industrial, commercial, residential, infrastructure, stadia and power plants.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <p>
                  Founded in 2018 by professionals with hands-on experience in structural and mechanical steel design and fabrication, many of our core team began their careers on the shop floor and in the field. That practical background, combined with strong engineering acumen, lets us bridge the gap between design and execution.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.2} className="pt-4">
              <button
                onClick={() => onNavigateTab('about')}
                className="btn btn-secondary shadow-md px-8 py-4 text-base font-bold"
              >
                <span>More about the company</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>
        </div>

        {/* Edge-to-Edge Continuous Scrolling Ticker (Designed Exactly Like Image 2) */}
        <ScrollReveal className="w-full mt-8 sm:mt-10 bg-slate-950/95 backdrop-blur-md border-y border-[#929da7]/30 py-4 overflow-hidden marquee-wrap">
          <div className="animate-marquee-ltr flex items-center gap-12 pr-12 whitespace-nowrap">
            {[
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
            ].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-3.5 text-base sm:text-lg font-mono font-semibold text-slate-200 tracking-wider uppercase whitespace-nowrap shrink-0"
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Strategic Vision & Mission (Right below About 3 Axial & above Stats/Highlights) */}
      <section className="section border-b border-[#929da7]/30 bg-[#fdfdfe]/30">
        <div className="shell">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {/* Our Vision Card */}
            <ScrollReveal delay={0} className="rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#0099ff] shadow-sm overflow-hidden flex flex-col hover:border-[#0099ff] transition-all">
              <div className="relative w-full h-56 sm:h-68 overflow-hidden bg-[#fdfdfe]">
                <img
                  src="/vision.jpg"
                  alt="Precision steel bridge framing, gears, and pocket watch representing timely vision"
                  loading="lazy"
                  decoding="async"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fdfdfe] via-[#fdfdfe]/70 to-transparent" />
              </div>

              <div className="relative z-10 -mt-10 sm:-mt-12 px-7 pb-8 sm:px-10 sm:pb-10 space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                    Our Vision<span className="text-[#0099ff]">.</span>
                  </h3>
                  <p className="font-sans text-lg sm:text-xl text-slate-800 leading-relaxed font-normal">
                    “To be the most trusted and reliable engineering partner, known for precision, commitment and timely delivery — built on strong client relationships and continuous innovation.”
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Our Mission Card */}
            <ScrollReveal delay={0.12} className="rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] shadow-sm overflow-hidden flex flex-col hover:border-[#f47106] transition-all">
              <div className="relative w-full h-56 sm:h-68 overflow-hidden bg-[#fdfdfe]">
                <img
                  src="/mission.jpg"
                  alt="Structural engineering blueprints, brass dividers, and 3D truss model"
                  loading="lazy"
                  decoding="async"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fdfdfe] via-[#fdfdfe]/70 to-transparent" />
              </div>

              <div className="relative z-10 -mt-10 sm:-mt-12 px-7 pb-8 sm:px-10 sm:pb-10 space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                    Our Mission<span className="text-[#f47106]">.</span>
                  </h3>
                  <p className="font-sans text-lg sm:text-xl text-slate-800 leading-relaxed font-normal">
                    “To deliver unparalleled professional service and exceptional quality. 3 Axial stands for trust and precision, empowering clients through reliable 3D detailing solutions.”
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Key Stats & Engineering Integrity Highlights */}
      <section className="section border-b border-[#929da7]/30 bg-[#fdfdfe]/40 backdrop-blur-[1px]">
        <div className="shell">
          {/* 4 Key Numerical Stats with Generous Size */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8 max-w-6xl mx-auto text-center">
            <ScrollReveal delay={0} className="p-4 sm:p-7 lg:p-9 rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#0099ff] shadow-sm hover:border-[#0099ff] transition-all">
              <span className="display-md block text-[#0099ff] font-bold text-3xl sm:text-5xl">9+</span>
              <span className="label block mt-2 sm:mt-3 text-slate-800 font-bold text-xs sm:text-base">Years of experience</span>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="p-4 sm:p-7 lg:p-9 rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] shadow-sm hover:border-[#f47106] transition-all">
              <span className="display-md block text-[#f47106] font-bold text-3xl sm:text-5xl">1200+</span>
              <span className="label block mt-2 sm:mt-3 text-slate-800 font-bold text-xs sm:text-base">Projects delivered</span>
            </ScrollReveal>

            <ScrollReveal delay={0.24} className="p-4 sm:p-7 lg:p-9 rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#0099ff] shadow-sm hover:border-[#0099ff] transition-all">
              <span className="display-md block text-[#0099ff] font-bold text-3xl sm:text-5xl">5+</span>
              <span className="label block mt-2 sm:mt-3 text-slate-800 font-bold text-xs sm:text-base">Countries served</span>
            </ScrollReveal>

            <ScrollReveal delay={0.36} className="p-4 sm:p-7 lg:p-9 rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] shadow-sm hover:border-[#f47106] transition-all">
              <span className="display-md block text-[#f47106] font-bold text-3xl sm:text-5xl">30+</span>
              <span className="label block mt-2 sm:mt-3 text-slate-800 font-bold text-xs sm:text-base">Long-term clients</span>
            </ScrollReveal>
          </div>

          {/* Engineering Integrity & Certified Quality Assurance Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto mt-8 sm:mt-10">
            {/* Pillar 1: Licensed Connection Design & PE/SE Stamping */}
            <ScrollReveal delay={0} className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-white border border-[#929da7]/35 border-t-4 border-t-[#1270F9] shadow-sm hover:border-[#1270F9] transition-all flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-[#1270F9]/10 text-[#1270F9] border border-[#1270F9]/20">
                    ENGINEERED CONNECTIONS
                  </span>
                  <span className="chip text-[#1270F9] border-[#1270F9]/30 text-xs font-bold">AISC 360 &amp; 341</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-tight">
                  Licensed Connection Design &amp; PE/SE Stamping<span className="text-[#1270F9]">.</span>
                </h3>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  Structural safety begins at the joints. Our licensed structural engineering team performs rigorous finite element analysis (FEA) and limit-state verification using <strong className="text-slate-900 font-semibold">IDEA StatiCa</strong> and <strong className="text-slate-900 font-semibold">ADSC</strong>, delivering complete sealed calculation packages approved across 50 US States and Canadian Provinces.
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-800">
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1270F9] shrink-0" />
                    <span>Moment, shear, vertical chevron bracing &amp; truss node design</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1270F9] shrink-0" />
                    <span>AISC 341 high-seismic moment frames &amp; heavy industrial base plates</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1270F9] shrink-0" />
                    <span>Stamped calculation books ready for direct city authority permit filing</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-slate-600">Verification Engines</span>
                <span className="font-mono text-xs font-bold text-[#1270F9]">IDEA StatiCa · ADSC · RAM</span>
              </div>
            </ScrollReveal>

            {/* Pillar 2: 3-Tier Zero-Rework Quality Assurance (QA/QC) */}
            <ScrollReveal delay={0.12} className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-white border border-[#929da7]/35 border-t-4 border-t-[#28A44A] shadow-sm hover:border-[#28A44A] transition-all flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-[#28A44A]/10 text-[#28A44A] border border-[#28A44A]/20">
                    CERTIFIED ACCURACY
                  </span>
                  <span className="chip text-[#28A44A] border-[#28A44A]/30 text-xs font-bold">Zero Shop Rework</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-tight">
                  3-Tier Zero-Rework Quality Assurance (QA/QC)<span className="text-[#28A44A]">.</span>
                </h3>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  We believe no steel drawing should ever leave our office without passing through triple-layer verification. Combining custom automated Tekla Open API checking macros with seasoned peer reviews, our protocol guarantees flawless shop assembly and field fit-up.
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-800">
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28A44A] shrink-0" />
                    <span><strong>Tier 1: Automated Model Audit</strong> — C# clash detection &amp; clearance verification</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28A44A] shrink-0" />
                    <span><strong>Tier 2: Senior Peer Review</strong> — Shop fit-up, edge distances &amp; weld sizes</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28A44A] shrink-0" />
                    <span><strong>Tier 3: PE &amp; PM Final Sign-Off</strong> — Contract adherence &amp; CNC DSTV validation</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-slate-600">Quality Track Record</span>
                <span className="font-mono text-xs font-bold text-[#28A44A]">0% Shop Floor Rework</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. What We Detail (5 Services) - Single-Line Interactive Hover-Flip Cards */}
      <section className="pt-8 pb-10 sm:pt-10 sm:pb-12 border-b border-[#929da7]/30 bg-transparent scroll-mt-28">
        <div className="mx-auto w-full max-w-[104rem] px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 max-w-[100rem] mx-auto">
            <div>
              <ScrollReveal delay={0}>
                <p className="eyebrow mb-2">
                  What We Detail
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.06}>
                <h2 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl md:text-[34px] leading-tight">
                  Structural and miscellaneous steel, across every sector<span className="text-[#0099ff]">.</span>
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.1}>
              <button
                onClick={() => onNavigateTab('services')}
                className="btn btn-accent px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-md hover:scale-105 transition-all whitespace-nowrap self-start sm:self-auto inline-flex items-center gap-2.5"
              >
                <span>All Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>

          {/* Single-Line Evenly Distributed 3D Hover-Flip Cards with Single Centered Action Button Below */}
          <FramerCardDeck
            items={serviceDeckItems}
            onAction={() => onOpenEnquire()}
          />
        </div>
      </section>

      {/* 5. Why 3 Axial? (6 Core Commitments) - Interactive 3D Depth Focus Carousel */}
      <section className="scroll-mt-32 py-8 sm:py-12 border-b border-[#929da7]/30 bg-transparent overflow-hidden">
        <div className="shell space-y-4 sm:space-y-6">
          <ScrollReveal className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl md:text-[40px] leading-tight">
              Why 3 Axial<span className="text-[#f47106]">.</span>
            </h2>
          </ScrollReveal>

          {/* Interactive Depth-Focus Carousel with Center Full-Sharp Focus & Progressive Blur */}
          <ScrollReveal delay={0.08}>
            <FocusReasonsDeck items={whyReasons} />
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Licensed Software Section */}
      <section className="py-10 sm:py-12 border-b border-[#929da7]/30 bg-[#fdfdfe]/40">
        <div className="shell">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-14">
            {/* Left Title & Eyebrow */}
            <div className="lg:max-w-md w-full space-y-4">
              <ScrollReveal delay={0} className="flex items-center gap-3">
                <span className="w-8 h-[3px] bg-[#f47106]" />
                <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-bold text-emerald-800">
                  LICENSED SOFTWARE
                </span>
              </ScrollReveal>
              <ScrollReveal delay={0.07}>
                <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                  Working natively in the platforms your team{' '}
                  <span className="italic font-serif text-emerald-800">already uses.</span>
                </h3>
              </ScrollReveal>
            </div>

            {/* Right Software Logos Box with Dividers */}
            <div className="w-full lg:flex-1 bg-white border border-[#929da7]/40 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/25 items-center">
                {/* Tekla */}
                <ScrollReveal delay={0} className="flex items-center justify-center p-4 sm:p-5 h-28 sm:h-32 hover:opacity-90 transition-opacity">
                  <img
                    src="/software-tekla.png"
                    alt="Tekla Structures"
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 max-w-full w-auto object-contain"
                  />
                </ScrollReveal>

                {/* SDS2 */}
                <ScrollReveal delay={0.06} className="flex items-center justify-center p-4 sm:p-5 h-28 sm:h-32 hover:opacity-90 transition-opacity">
                  <img
                    src="/software-sds2.png"
                    alt="SDS2 by ALLPLAN"
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 max-w-full w-auto object-contain"
                  />
                </ScrollReveal>

                {/* Bluebeam */}
                <ScrollReveal delay={0.12} className="flex items-center justify-center p-4 sm:p-5 h-28 sm:h-32 hover:opacity-90 transition-opacity">
                  <img
                    src="/software-bluebeam.png"
                    alt="Bluebeam Revu"
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 max-w-full w-auto object-contain"
                  />
                </ScrollReveal>

                {/* AutoCAD */}
                <ScrollReveal delay={0.18} className="flex items-center justify-center p-4 sm:p-5 h-28 sm:h-32 hover:opacity-90 transition-opacity">
                  <img
                    src="/software-autocad.png"
                    alt="Autodesk AutoCAD"
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 max-w-full w-auto object-contain"
                  />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Global Delivery */}
      <GlobalDeliveryMap />

      {/* 8. Client Perspectives (Testimonials) */}
      <section className="section border-b border-[#929da7]/30 bg-[#fdfdfe]/35 scroll-mt-28">
        <div className="shell space-y-6">
          <div className="text-center space-y-2.5">
            <ScrollReveal delay={0}>
              <p className="eyebrow">
                Client Perspectives
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <h2 className="display-lg text-slate-900">
                What our clients say about partnering with 3 Axial<span className="text-[#0099ff]">.</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto pt-2">
            {testimonials.map((t, idx) => (
              <ScrollReveal
                key={idx}
                delay={idx * 0.12}
                className="rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 p-6 sm:p-8 lg:p-11 flex flex-col justify-between shadow-sm hover:border-[#0099ff] transition-all border-t-4 border-t-[#0099ff]"
              >
                <p className="font-sans text-lg sm:text-xl text-slate-800 leading-relaxed font-normal mb-8">
                  “{t.quote}”
                </p>

                <div className="flex items-center gap-5 pt-6 border-t border-[#929da7]/25">
                  <div className="w-13 h-13 rounded-2xl text-white font-mono font-bold text-lg flex items-center justify-center shadow-md bg-[#0099ff]">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-950 text-lg sm:text-xl">{t.author}</h4>
                    <p className="label text-xs sm:text-sm text-amber-700 font-mono tracking-wider uppercase font-bold mt-1">
                      {t.role}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Enquire Section */}
      <section className="section bg-[#fdfdfe]/45 relative border-b border-[#929da7]/30 overflow-hidden">
        <div className="shell relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Info & Brochure Download */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <ScrollReveal delay={0}>
                <p className="eyebrow">
                  Enquire
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.05}>
                <h2 className="display-lg text-slate-900">
                  Tell us about your project<span className="text-[#0099ff]">.</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className="text-slate-700 text-base sm:text-lg md:text-xl leading-relaxed">
                  Submit an inquiry to speak directly with an engineering lead about scope, timelines and estimation.
                </p>
              </ScrollReveal>

              <div className="space-y-3 pt-2">
                <ScrollReveal delay={0.04}>
                  <a
                    href="tel:+16506956923"
                    className="inline-flex items-center gap-3 text-base sm:text-lg font-mono font-bold text-slate-900 hover:text-[#0099ff] transition-colors"
                  >
                    <span className="text-xs uppercase tracking-widest text-[#f47106] font-extrabold">TEL</span>
                    <span>+1 (650) 695-6923</span>
                  </a>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <a
                    href="mailto:info@3axialsteeldetail.com"
                    className="inline-flex items-center gap-3 text-base sm:text-lg font-mono font-bold text-slate-900 hover:text-[#0099ff] transition-colors"
                  >
                    <span className="text-xs uppercase tracking-widest text-[#0099ff] font-extrabold">EMAIL</span>
                    <span>info@3axialsteeldetail.com</span>
                  </a>
                </ScrollReveal>
              </div>

              {/* Global HQ and Branch Offices */}
              <div className="space-y-3 pt-2">
                {/* Global HQ (Bengaluru) (Clickable Map Link) */}
                <ScrollReveal delay={0}>
                  <a
                    href="https://maps.app.goo.gl/iiVEUYgx1TT73sG36"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-3.5 rounded-2xl bg-white border border-[#929da7]/35 hover:border-[#0099ff] transition-all shadow-xs border-l-4 border-l-[#0099ff]"
                    title="Open Bengaluru HQ in Google Maps"
                  >
                    <div className="text-xs sm:text-sm text-slate-700">
                      <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900 group-hover:text-[#0099ff] transition-colors">
                        <span>Global HQ (Bengaluru)</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#0099ff]" />
                      </div>
                      <p className="text-slate-600 text-xs mt-0.5 leading-relaxed font-normal">
                        17B, 3rd floor, Tech Mahindra Road, Opp. Tata Power Gate No. 01, Electronic City Phase 2, Bengaluru, Karnataka - 560100
                      </p>
                    </div>
                  </a>
                </ScrollReveal>

                {/* Coimbatore Branch (Clickable Map Link) */}
                <ScrollReveal delay={0.06}>
                  <a
                    href="https://maps.app.goo.gl/gKHvPtPitJQvQEdZ9?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-3.5 rounded-2xl bg-white border border-[#929da7]/35 hover:border-emerald-600 transition-all shadow-xs border-l-4 border-l-emerald-600"
                    title="Open Coimbatore Branch in Google Maps"
                  >
                    <div className="text-xs sm:text-sm text-slate-700">
                      <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                        <span>Branch Office (Coimbatore)</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <p className="text-slate-600 text-xs mt-0.5 leading-relaxed font-normal">
                        Door No 438 A, 1st Floor, Kamarajar Rd, Peelamedu, Lakshmipuram, Coimbatore, Tamil Nadu - 641004
                      </p>
                    </div>
                  </a>
                </ScrollReveal>

                {/* USA Branch (Clickable Map Link) */}
                <ScrollReveal delay={0.12}>
                  <a
                    href="https://maps.app.goo.gl/QZQ683EXPvxZHiecA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-3.5 rounded-2xl bg-white border border-[#929da7]/35 hover:border-[#f47106] transition-all shadow-xs border-l-4 border-l-[#f47106]"
                    title="Open Austin USA Branch in Google Maps"
                  >
                    <div className="text-xs sm:text-sm text-slate-700">
                      <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900 group-hover:text-[#f47106] transition-colors">
                        <span>USA Branch (Austin, Texas)</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#f47106]" />
                      </div>
                      <p className="text-slate-600 text-xs mt-0.5 leading-relaxed font-normal">
                        5900 BALCONES DR STE 100, AUSTIN, TX 78731
                      </p>
                    </div>
                  </a>
                </ScrollReveal>
              </div>

              <ScrollReveal delay={0.12} className="pt-2">
                <button
                  onClick={handleDownloadBrochure}
                  className="btn btn-ghost px-7 py-4 text-base font-bold"
                >
                  <span>Download Company Brochure</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0099ff]" />
                </button>
              </ScrollReveal>
            </div>

            {/* Right Interactive Form */}
            <ScrollReveal delay={0.12} className="lg:col-span-6">
              <div className="bg-[#fdfdfe] border border-[#929da7]/45 rounded-3xl p-6 sm:p-8 lg:p-11 shadow-sm">
                {formSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center space-y-3">
                    <h4 className="font-display font-bold text-xl text-slate-900">Enquiry Received</h4>
                    <p className="text-sm">Thank you. An engineering lead will review your project details shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Work Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="Work email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Phone</label>
                        <input
                          type="tel"
                          placeholder="Phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Project Scope</label>
                      <textarea
                        rows={3}
                        placeholder="Project scope (tonnage, standards, schedule...)"
                        value={formData.scope}
                        onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-full justify-center py-4 text-base font-bold shadow-md mt-2"
                    >
                      <span>Send Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 10. Start a Project / Scope Banner */}
      <section className="py-12 sm:py-16 border-b border-[#929da7]/30 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
        <div 
          aria-hidden="true" 
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(0,153,255,0.22),transparent_70%)] pointer-events-none" 
        />
        <div className="shell relative z-10 text-center max-w-4xl mx-auto space-y-5">
          <ScrollReveal delay={0}>
            <p className="inline-flex items-center px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-bold tracking-widest text-[#0099ff] bg-[#0099ff]/15 border border-[#0099ff]/40 shadow-xs">
              Have drawings ready for estimation?
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <h2 className="display-lg text-white">
              Let’s talk scope<span className="text-[#0099ff]">.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-slate-200 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
              Share your general arrangements or structural drawings and we’ll provide a scope breakdown and estimation within 24 hours.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button
              onClick={onOpenEnquire}
              className="btn btn-accent px-8 py-4 text-base font-bold shadow-2xl"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:info@3axialsteeldetail.com"
              className="btn btn-secondary px-8 py-4 text-base font-bold shadow-xl"
            >
              <span>Email Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </ScrollReveal>
        </div>
      </section>
    </Backdrop>
  );
};
