import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Maximize2, X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenEnquire: () => void;
}

interface ServiceDetail {
  num: string;
  title: string;
  tag: string;
  headline: string;
  paragraphs: string[];
  compliance: string;
  deliverables: string[];
  image: string;
  color: string;
  badge: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenEnquire }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const services: ServiceDetail[] = [
    {
      num: '01',
      title: 'Estimations',
      tag: 'Bidding & Quantities',
      headline: 'Pre-Bid Estimations & Advance Bill of Materials (ABM)',
      paragraphs: [
        'We prepare 3D tender models in Tekla Structure (X-steel) for steel structures estimation. Through these models we extract different kind of advance Bill Of Material (ABM) reports with useful information of preliminary marks, phases and lot sequences.',
        'Through Pre-bid Estimation service we provide, steel quantities, detailing time estimate, price estimate with great accuracy in desired format. Our accurate estimation services help our domestic & international clients to bid the project and get it awarded.'
      ],
      compliance: 'AISC 360-16 / CISC S16 Pre-Bid Protocol',
      deliverables: [
        'Precise structural steel tonnage takeoffs',
        'Advanced preliminary mark & phase list generation',
        'Accelerated turnaround for tight bid deadlines',
        '3D tender models in Tekla Structures (X-steel)'
      ],
      image: '/serve/Estimation.png',
      color: '#1270F9',
      badge: 'Tender Takeoffs'
    },
    {
      num: '02',
      title: 'Structural Steel Detailing',
      tag: 'Core Fabrication',
      headline: 'Complete Shop Fabrication & General Arrangement Drawings',
      paragraphs: [
        'We provide structural steel detailing services for all kind of structures in imperial and metric in accordance with AISC, CISC & BS stipulations. 3 Axial offers a complete line of detailing services using Tekla.',
        'We understand and visualize the complexity of projects, specific real time fabrication issues and adapt in detailing of shop & GA drawings to enhance the efficacy of the project managers/fabricators to complete the projects successfully within the schedule.',
        'With 3 Axial, you get more than drawings — you get expert insight, tailored solutions, and detailing that elevates your project’s success.'
      ],
      compliance: 'AISC 360-16 / NISD Quality Standard Level 1',
      deliverables: [
        'Zero-clash verified Tekla 3D structural models',
        'Erection diagrams, column schedules, and anchor bolt plans',
        'CNC machine files (NC1, DXF, DSTV, KSS) for automated beam lines',
        'Formatted for both imperial and metric fabrication shops'
      ],
      image: '/serve/Structural Steel Detailing.png',
      color: '#F47106',
      badge: 'Fabrication Ready'
    },
    {
      num: '03',
      title: 'Miscellaneous Steel Detailing',
      tag: 'Architectural & Access Metals',
      headline: 'Specialized Metalwork, Egress Stairs & Railing Systems',
      paragraphs: [
        'We are providing shop drawings and erection drawings for all kind of Miscellaneous steel. Stair Erection Plan & Elevations with all shop drawings for stairs, Rails, Landing Frames & Its supports. Ladder layout with shop drawings for Elevator pit ladder, Roof access ladder & Cage ladders. Handrails and Guardrails Layouts with shop drawings. Gratings and Floor Plates Layouts with shop drawings.',
        'Bollard shop drawings and Erection drawings. Pergola & Trellis Shop drawings and Erection drawing. Signage board drawings, Eco mesh panel shop drawings and Layout. Screen wall roof plan. Mechanical roof screen support. Shop and erection drawings for Dumpster gate, Sliding gate & Fence. Gate Barrier at stair, Elevator sill angle, Trench drains Layout with shop drawings, and Loose lintels Layout with shop drawings.'
      ],
      compliance: 'AISC / OSHA 1910.28 Fall Protection Standards',
      deliverables: [
        'Egress & monumental stair layouts with pan/stringer drawings',
        'OSHA compliant cage ladders & roof walkways',
        'Architectural railings, canopy frames & trench drain embeds',
        'Dumpster gates, sliding gates, mechanical screens & loose lintels'
      ],
      image: '/serve/Miscellaneous Steel Detailing.png',
      color: '#28A44A',
      badge: 'OSHA Compliant'
    },
    {
      num: '04',
      title: 'Joist & Deck Detailing',
      tag: 'Specialty Deck & Joist',
      headline: 'Vulcraft, Canam & New Millenium Lists & Erection Packages',
      paragraphs: [
        'Our Joist and Deck Detailing Services consist of preparing complete and accurate lists and bills for Vulcraft, Canam & New Millenium products as specified in the Structural Design Drawings. These products typically include joist girders, open web joist, bridging, deck, and accessories. Also included are all the erection plans, elevations, sections and details for the proper and safe installation of the joist and deck.',
        'We typically provide these services in coordination with the structural steel detailing as an effective option on time sensitive projects when the supplier’s detailing schedule can not meet the project’s schedule. However, 3 Axial will detail joist and deck under an independent contract. We have also detailed joist and deck direct for both Vulcraft and New Millenium.'
      ],
      compliance: 'SJI (Steel Joist Institute) & SDI (Steel Deck Institute)',
      deliverables: [
        'Complete accurate lists & bills for Vulcraft, Canam & New Millenium',
        'Erection plans, elevations, sections & installation details',
        'Bridging, deck accessories & joist girder shop drawings',
        'Coordinated fast-track delivery for time-sensitive projects'
      ],
      image: '/serve/Joist & Deck Detailing.png',
      color: '#8B5CF6',
      badge: 'SJI / SDI Standard'
    },
    {
      num: '05',
      title: 'Connection Design & Stamping',
      tag: 'Engineering & PE Stamp',
      headline: 'ADSC & IDEA StatiCa Calculations with Licensed PE/SE Seal',
      paragraphs: [
        'Steel connection design is one of the most intricate and time-intensive stages in structural steel engineering. This critical phase demands a high level of precision and efficiency, as even minor miscalculations can lead to significant issues in fabrication and construction.',
        'Advance Design Steel Connections (ADSC) is a powerful, user-friendly module that streamlines this process by enabling accurate design and verification of a wide range of steel connections. Widely adopted in the United States and Canada, ADSC ensures compliance with regional standards while significantly reducing the risk of errors and project delays. Its intelligent automation capabilities allow engineers to deliver reliable, code-compliant connections with greater speed and confidence.'
      ],
      compliance: 'AISC 360-16 · AISC 341 Seismic · CISC S16 · IDEA StatiCa FEA',
      deliverables: [
        'Moment, shear, vertical chevron bracing, truss node & seismic connections (AISC 341)',
        'PE / SE licensed engineer stamping across 50 US States and Canadian provinces',
        'Complete calculation packages with limit-state checks: bolt shear, bearing, block shear & welds',
        'Economical connection design balancing shop labor and field erection safety'
      ],
      image: '/serve/Connection Design & Stamping.png',
      color: '#1270F9',
      badge: 'PE/SE Sealed'
    },
    {
      num: '06',
      title: 'Research & Development',
      tag: 'Tekla Open API Automation',
      headline: 'In-House Software, Custom C# Plugins & Parametric Macros',
      paragraphs: [
        'The Research & Development team plays a pivotal role in driving innovation within the steel detailing domain. Focused on enhancing accuracy, speed, and efficiency, the R&D division is dedicated to developing advanced tools, automating repetitive tasks, and refining detailing standards.',
        'By integrating the latest technologies and customizing solutions tailored to project-specific requirements, the team ensures a leading edge in detailing excellence. Whether it’s optimizing Tekla Structures environments, creating smart components, or streamlining BIM workflows, the commitment to continuous improvement delivers tangible value to every project.'
      ],
      compliance: 'Tekla Structures Open API / Custom Automation Suite',
      deliverables: [
        'Proprietary automated joint & connection placement macros',
        'BIM clash audit scripts integrated with Tekla Open API',
        'Automated bill-of-materials and report generation pipelines',
        'Continuous optimization of smart components & detailing standards'
      ],
      image: '/serve/Research & Development.png',
      color: '#F47106',
      badge: 'Tekla Open API'
    }
  ];

  // Auto-advance cards smoothly every 6 seconds, pausing on hover so user can read comfortably
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, services.length]);

  return (
    <>
      <section
        ref={sectionRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="section pt-3 pb-8 bg-transparent relative select-none"
      >
        <div className="shell space-y-5 sm:space-y-6">
          
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto space-y-1.5 px-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#f47106]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] font-extrabold text-[#f47106]">
                Engineering Capabilities
              </span>
              <span className="w-6 h-[2px] bg-[#f47106]" />
            </div>

            <h2 className="text-slate-900 text-2xl sm:text-3xl font-display font-bold leading-tight tracking-tight">
              Comprehensive Steel Detailing<span className="text-[#0099ff]">.</span>
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              From 3D pre-bid tender estimations and Advance Bill of Materials (ABM) to PE stamped connection designs and fabrication shop packages.
            </p>
          </div>

          {/* Stacking Cards Stage with Architectural Blueprint Styling */}
          <div className="relative w-full max-w-[1160px] mx-auto h-[510px] sm:h-[530px] flex items-center justify-center">
            {services.map((srv, idx) => {
              const isPast = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              const depth = idx - activeIndex;

              return (
                <motion.div
                  key={srv.num}
                  initial={false}
                  animate={{
                    // When past: lifts UP with subtle rotation
                    // When current: in focus at center
                    // When future: resting underneath in deck
                    y: isPast ? -640 : isCurrent ? 0 : Math.min(32, depth * 12),
                    scale: isPast ? 0.98 : isCurrent ? 1 : Math.max(0.88, 1 - depth * 0.03),
                    rotate: isPast ? (idx % 2 === 0 ? -3 : 3) : 0,
                    opacity: isPast ? 0 : isCurrent ? 1 : Math.max(0.3, 1 - depth * 0.22),
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: isPast ? 0 : services.length - idx,
                    pointerEvents: isCurrent ? 'auto' : depth > 0 && depth <= 3 ? 'auto' : 'none',
                    cursor: depth > 0 && depth <= 3 ? 'pointer' : 'default',
                  }}
                  onClick={depth > 0 && depth <= 3 ? () => setActiveIndex(idx) : undefined}
                  className="absolute inset-0 w-full h-full flex items-center justify-center"
                >
                  {/* Creative Card Shell with Ambient Color Glow and Technical Crosshairs */}
                  <div
                    style={{
                      borderTopColor: srv.color,
                      boxShadow: isCurrent
                        ? `0 -8px 30px -6px ${srv.color}20, 0 25px 60px -12px rgba(15,23,42,0.18)`
                        : '0 10px 30px -10px rgba(15,23,42,0.10)',
                    }}
                    className="relative w-full max-w-[1160px] h-full rounded-[28px] sm:rounded-[36px] bg-white border border-slate-200/90 border-t-[5px] p-5 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden"
                  >
                    {/* Architectural Blueprint Grid Pattern Watermark */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Corner Technical Registration Crosshairs */}
                    <span className="absolute top-3 left-3 text-[10px] font-mono text-slate-300 select-none">┌</span>
                    <span className="absolute top-3 right-3 text-[10px] font-mono text-slate-300 select-none">┐</span>
                    <span className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-300 select-none">└</span>
                    <span className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-300 select-none">┘</span>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch h-full relative z-10">
                      
                      {/* 
                        LEFT COLUMN: 100% Uncropped Drawing Image (5 cols)
                        MORPH ANIMATION: Exits with a soft scale + blur dissipation AFTER the content
                      */}
                      <div className="lg:col-span-5 flex flex-col justify-center h-full">
                        <motion.div
                          animate={{
                            opacity: isPast ? 0 : isCurrent ? 1 : 0.6,
                            scale: isPast ? 0.92 : isCurrent ? 1 : 0.96,
                            y: isPast ? -45 : isCurrent ? 0 : 15,
                            filter: isPast ? 'blur(10px)' : isCurrent ? 'blur(0px)' : 'blur(2px)',
                          }}
                          transition={{
                            duration: 0.65,
                            delay: isPast ? 0.08 : 0.12,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewImage({ src: srv.image, title: srv.title });
                          }}
                          className="relative w-full h-full max-h-[435px] rounded-2xl bg-gradient-to-br from-slate-50 via-slate-50/80 to-slate-100/90 border border-slate-200/90 flex items-center justify-center p-3 overflow-hidden group cursor-pointer shadow-xs hover:border-[#1270F9] transition-all"
                        >
                          {/* Inner Technical Frame Corners */}
                          <div className="absolute top-2 left-2 flex items-center gap-1.5 z-10">
                            <span
                              style={{ backgroundColor: srv.color }}
                              className="w-1.5 h-1.5 rounded-full animate-ping"
                            />
                            <span className="font-mono text-[9.5px] uppercase tracking-widest font-bold text-slate-600 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded border border-slate-200/80 shadow-xs">
                              Tekla 3D Drawing
                            </span>
                          </div>

                          {/* Drawing Image: 100% Uncropped */}
                          <img
                            src={srv.image}
                            alt={srv.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
                          />

                          {/* Hover Inspect Pill */}
                          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                            <span className="font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-md bg-slate-900/90 text-white backdrop-blur-md shadow-lg inline-flex items-center gap-1.5">
                              <Maximize2 className="w-3 h-3 text-[#0099ff]" />
                              <span>Inspect Drawing</span>
                            </span>
                          </div>
                        </motion.div>
                      </div>

                      {/* 
                        RIGHT COLUMN: Content, Standards, Deliverables & Scope CTA (7 cols)
                        CONTENT ANIMATION: Exits immediately so image softly morphs out right after
                      */}
                      <motion.div
                        animate={{
                          opacity: isPast ? 0 : isCurrent ? 1 : 0.65,
                          y: isPast ? -30 : isCurrent ? 0 : 10,
                        }}
                        transition={{
                          duration: 0.4,
                          ease: 'easeOut',
                        }}
                        className="lg:col-span-7 flex flex-col justify-between h-full space-y-2.5"
                      >
                        {/* Top Meta Bar */}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              style={{
                                color: srv.color,
                                backgroundColor: `${srv.color}14`,
                                borderColor: `${srv.color}35`,
                              }}
                              className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md border flex items-center gap-1.5"
                            >
                              <span>{srv.num}</span>
                              <span className="opacity-40">// 06</span>
                            </span>

                            <span
                              style={{ color: srv.color }}
                              className="font-mono text-xs uppercase tracking-widest font-extrabold px-2.5 py-0.5 rounded-md bg-slate-100/90 border border-slate-200"
                            >
                              {srv.tag}
                            </span>

                            <span className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1.5 ml-auto">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>Zero-Clash Tolerance</span>
                            </span>
                          </div>

                          {/* Title & Subtitle */}
                          <div>
                            <h3 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl leading-tight tracking-tight flex items-center gap-2">
                              <span>{srv.title}</span>
                              <span style={{ color: srv.color }} className="text-xl">.</span>
                            </h3>
                            <p className="font-mono text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
                              {srv.headline}
                            </p>
                          </div>
                        </div>

                        {/* Paragraphs */}
                        <div className="space-y-1.5 text-slate-700 text-xs sm:text-[13px] leading-relaxed">
                          {srv.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>
                              {p}
                            </p>
                          ))}
                        </div>

                        {/* Governing Code Standard */}
                        <div className="p-2 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-2.5 shadow-2xs">
                          <ShieldCheck style={{ color: srv.color }} className="w-4 h-4 shrink-0" />
                          <div className="text-[11px] font-mono leading-tight">
                            <span className="text-slate-400 uppercase tracking-wider text-[10px] mr-1.5">Standard:</span>
                            <strong className="text-slate-900 font-bold">{srv.compliance}</strong>
                          </div>
                        </div>

                        {/* Deliverables Checklist */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Sparkles style={{ color: srv.color }} className="w-3 h-3" />
                            <p className="font-mono text-[10.5px] uppercase tracking-wider font-extrabold text-slate-500">
                              Deliverables &amp; Quality Checks:
                            </p>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11.5px] text-slate-800 font-medium">
                            {srv.deliverables.map((item, dIdx) => (
                              <div key={dIdx} className="flex items-start gap-1.5">
                                <CheckCircle2
                                  style={{ color: srv.color }}
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                />
                                <span className="line-clamp-1">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CTA Button Row */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                          <button
                            onClick={onOpenEnquire}
                            style={{ backgroundColor: srv.color }}
                            className="btn text-white px-5 py-2 text-xs font-bold shadow-md hover:brightness-110 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer rounded-xl"
                          >
                            <span>Request Scope Quote</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest hidden sm:inline">
                            Full 3D Tekla Package
                          </span>
                        </div>
                      </motion.div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Card Navigation & Indicator Pill Bar (Matching requested aesthetic) */}
          <div className="flex items-center justify-center pt-2 select-none">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs">
              <button
                onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : services.length - 1))}
                aria-label="Previous capability"
                className="w-7 h-7 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1">
                {services.map((srv, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={srv.num}
                      onClick={() => setActiveIndex(idx)}
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {srv.num}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setActiveIndex((prev) => (prev < services.length - 1 ? prev + 1 : 0))}
                aria-label="Next capability"
                className="w-7 h-7 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Lightbox Drawing Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col items-center overflow-hidden"
            >
              <div className="w-full flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-display font-bold text-slate-900 text-lg">
                  {previewImage.title} — Tekla Deliverable Drawing
                </h4>
                <button
                  onClick={() => setPreviewImage(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="w-full h-[70vh] flex items-center justify-center p-2 overflow-auto">
                <img
                  src={previewImage.src}
                  alt={previewImage.title}
                  className="max-w-full max-h-full object-contain rounded-xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
