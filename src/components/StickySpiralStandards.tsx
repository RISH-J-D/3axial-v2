import React, { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, Globe2, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

interface StickySpiralStandardsProps {
  onOpenEnquire: () => void;
}

interface StandardItem {
  id: string;
  num: string;
  code: string;
  region: string;
  title: string;
  desc: string;
  status: string;
  color: string;
}

export const StickySpiralStandards: React.FC<StickySpiralStandardsProps> = ({ onOpenEnquire }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1); // Default to AISC 341-16 or AISC 360-16

  const standards: StandardItem[] = [
    {
      id: 'aisc-360',
      num: '01',
      code: 'AISC 360-16',
      region: 'USA (Imperial / Metric)',
      title: 'Specification for Structural Steel Buildings',
      desc: 'Specification for Structural Steel Buildings (LRFD & ASD design methods). Governing baseline for heavy commercial, high-rise, and industrial steel framing.',
      status: 'Active Standard',
      color: '#1270F9'
    },
    {
      id: 'aisc-341',
      num: '02',
      code: 'AISC 341-16',
      region: 'USA (Seismic Provisions)',
      title: 'Seismic Provisions for Structural Steel Buildings',
      desc: 'Seismic Design Manual for High-Risk Earthquake & Heavy Lateral Load Zones. Critical for coastal, hospital, and critical public infrastructure builds.',
      status: 'Active Standard',
      color: '#F47106'
    },
    {
      id: 'cisc-s16',
      num: '03',
      code: 'CISC S16',
      region: 'Canada (Metric Standard)',
      title: 'Design of Steel Structures (Canadian Institute)',
      desc: 'Design of Steel Structures (Canadian Institute of Steel Construction). Rigorous limit-states protocol tailored for Canadian sub-zero climate demands.',
      status: 'Active Standard',
      color: '#28A44A'
    },
    {
      id: 'bs-en-1993',
      num: '04',
      code: 'BS EN 1993',
      region: 'Europe / UK (Eurocode 3)',
      title: 'Eurocode 3: Design of Steel Structures',
      desc: 'Design of Steel Structures for European Commercial & Industrial Assets. Standardized multi-national framework governing UK and European assets.',
      status: 'Active Standard',
      color: '#8B5CF6'
    },
    {
      id: 'as-4100',
      num: '05',
      code: 'AS 4100',
      region: 'Australia / NZ',
      title: 'Steel Structures (Australian Standard)',
      desc: 'Steel Structures Code for High Tensile Bolting & Member Connections. Specialized standard governing Australasian mining, bulk handling, and infrastructure.',
      status: 'Active Standard',
      color: '#0099ff'
    }
  ];

  // Natural scroll-driven rotation: as the section moves through the viewport, the spiral rotates smoothly
  // WITHOUT any wheel-interception or e.preventDefault(), allowing standard fluid window scrolling
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 20%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest >= 0.1 && latest <= 0.9) {
      const normalized = (latest - 0.1) / 0.8;
      const step = Math.min(standards.length - 1, Math.max(0, Math.floor(normalized * standards.length)));
      setActiveIndex(step);
    }
  });

  // Calculate 3D coordinate layout relative to the active card
  const getCardTransform = (idx: number) => {
    const offset = idx - activeIndex;

    if (offset === 0) {
      // In center spotlight: flat facing camera, forward depth
      return { x: 0, y: 0, z: 70, rotY: 0, opacity: 1, scale: 1, zIndex: 30 };
    } else if (offset === -1) {
      // One step behind to top-left
      return { x: -350, y: -130, z: -170, rotY: 26, opacity: 0.85, scale: 0.94, zIndex: 20 };
    } else if (offset === -2) {
      // Two steps behind to top-left
      return { x: -580, y: -240, z: -380, rotY: 52, opacity: 0.45, scale: 0.88, zIndex: 10 };
    } else if (offset < -2) {
      return { x: -750, y: -340, z: -600, rotY: 72, opacity: 0.15, scale: 0.80, zIndex: 5 };
    } else if (offset === 1) {
      // One step ahead to bottom-right
      return { x: 350, y: 130, z: -170, rotY: -26, opacity: 0.85, scale: 0.94, zIndex: 20 };
    } else if (offset === 2) {
      // Two steps ahead to bottom-right
      return { x: 500, y: 260, z: -380, rotY: -52, opacity: 0.45, scale: 0.88, zIndex: 10 };
    } else {
      // Deep helix step
      return { x: 580, y: 380, z: -600, rotY: -72, opacity: 0.15, scale: 0.80, zIndex: 5 };
    }
  };

  return (
    <section
      ref={containerRef}
      className="section bg-transparent overflow-hidden py-10 sm:py-14 select-none"
    >
      <div className="shell space-y-6">
        
        {/* Header Block: Completely borderless and seamless per user request */}
        <div className="bg-[#fdfdfe] rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-5 h-[2px] bg-[#0099ff]" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] font-extrabold text-[#0099ff]">
                  Engineering Codes
                </span>
              </div>
              <h2 className="display-sm text-slate-900 text-2xl sm:text-3xl lg:text-4xl font-display font-bold leading-tight tracking-tight">
                Global Structural Code Compliance<span className="text-[#0099ff]">.</span>
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                Every drawing package is modeled and formatted under strict international jurisdiction standards to ensure zero fabrication clash and guaranteed compliance.
              </p>
            </div>

            <button
              onClick={onOpenEnquire}
              className="btn btn-primary self-start inline-flex items-center gap-2 text-xs font-bold py-2.5 px-5 rounded-xl shadow-md cursor-pointer shrink-0"
            >
              <span>Consult Engineering Lead</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick-select Standard Pills Navigation Bar */}
          <div className="flex items-center justify-center overflow-x-auto pb-1 scrollbar-none">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-100/80 border border-slate-200/80 shadow-xs">
              {standards.map((std, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={std.id}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      borderColor: isActive ? std.color : 'transparent',
                    }}
                    className={`font-mono text-[11px] sm:text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 border whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-sm ring-1 ring-black/5'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'
                    }`}
                  >
                    <span style={{ color: std.color }}>{std.num}.</span>
                    <span>{std.code}</span>
                    {isActive && (
                      <span
                        style={{ backgroundColor: std.color }}
                        className="w-1.5 h-1.5 rounded-full animate-pulse ml-0.5"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 
            LIGHT THEMED 3D SPIRAL HELIX STAGE (Border removed per user request)
            Cards spiral down like a helical staircase in true 3D perspective space.
            Click any card, pill, or arrow to inspect. Smooth, natural page scroll is never blocked.
          */}
          <div
            className="relative w-full h-[580px] sm:h-[620px] rounded-3xl bg-gradient-to-b from-[#f8fafc]/90 via-[#f1f5f9]/80 to-[#e2e8f0]/60 flex items-center justify-center overflow-hidden p-4"
            style={{
              perspective: 1200,
              perspectiveOrigin: '50% 50%',
            }}
          >
            {/* Subtle Blueprint Grid & Dynamic Accent Glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
            <div
              style={{
                background: `radial-gradient(circle at 50% 50%, ${standards[activeIndex].color}14 0%, transparent 70%)`,
              }}
              className="absolute inset-0 pointer-events-none transition-all duration-700"
            />

            {/* Corner CAD Alignment Crosshairs */}
            <span className="absolute top-4 left-4 text-[11px] font-mono text-slate-400 select-none">┌</span>
            <span className="absolute top-4 right-4 text-[11px] font-mono text-slate-400 select-none">┐</span>
            <span className="absolute bottom-4 left-4 text-[11px] font-mono text-slate-400 select-none">└</span>
            <span className="absolute bottom-4 right-4 text-[11px] font-mono text-slate-400 select-none">┘</span>

            {/* Left/Right Floating Navigation Arrows */}
            <button
              onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : standards.length - 1))}
              aria-label="Previous standard"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-md border border-slate-200/90 flex items-center justify-center text-slate-700 hover:text-slate-950 hover:bg-white transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActiveIndex((prev) => (prev < standards.length - 1 ? prev + 1 : 0))}
              aria-label="Next standard"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-md border border-slate-200/90 flex items-center justify-center text-slate-700 hover:text-slate-950 hover:bg-white transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* 3D Helix Center Stage */}
            <div
              style={{
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-[440px] h-[340px] flex items-center justify-center"
            >
              {standards.map((std, idx) => {
                const isSpotlight = activeIndex === idx;
                const transform = getCardTransform(idx);

                return (
                  <motion.div
                    key={std.id}
                    onClick={() => setActiveIndex(idx)}
                    initial={false}
                    animate={{
                      x: transform.x,
                      y: transform.y,
                      z: transform.z,
                      rotateY: transform.rotY,
                      opacity: transform.opacity,
                      scale: transform.scale,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 26,
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      borderTopColor: std.color,
                      zIndex: transform.zIndex,
                    }}
                    className={`absolute w-[330px] sm:w-[410px] p-6 sm:p-7 rounded-2xl bg-white border-t-[4px] border-slate-200/80 transition-shadow duration-300 cursor-pointer flex flex-col justify-between text-left select-none ${
                      isSpotlight
                        ? 'shadow-[0_20px_50px_-10px_rgba(15,23,42,0.18),0_0_20px_rgba(18,112,249,0.15)] ring-2 ring-[#0099ff]/40'
                        : 'shadow-md hover:shadow-lg'
                    }`}
                  >
                    {/* Card Top Meta */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <span
                            style={{
                              color: std.color,
                              backgroundColor: `${std.color}14`,
                              borderColor: `${std.color}30`,
                            }}
                            className="font-mono text-xs font-bold px-2 py-0.5 rounded border"
                          >
                            {std.num}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                            <Globe2 className="w-3 h-3 text-slate-400" />
                            {std.region}
                          </span>
                        </div>

                        <span className="font-mono text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{std.status}</span>
                        </span>
                      </div>

                      {/* Code Title (e.g. AISC 360-16) */}
                      <div>
                        <h3 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl tracking-tight leading-tight flex items-center gap-2">
                          <span>{std.code}</span>
                          <span style={{ color: std.color }}>•</span>
                        </h3>
                        <p className="font-mono text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
                          {std.title}
                        </p>
                      </div>

                      {/* Description (Exact requested standard definition) */}
                      <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed pt-1">
                        {std.desc}
                      </p>
                    </div>

                    {/* Bottom Metadata: Verify Code Scope button is completely REMOVED */}
                    <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500 font-semibold">
                        <CheckCircle2 style={{ color: std.color }} className="w-3.5 h-3.5" />
                        <span>AISC / CISC Certified</span>
                      </div>

                      <span className="font-mono text-[10.5px] text-slate-400 uppercase tracking-widest hidden sm:inline">
                        Full Engineering Book
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
