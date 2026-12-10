import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { stepCardOnWheel } from '../utils/cardWheelNav';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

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
  const { config } = useSiteConfig();
  const animSec = Math.max(0.25, config.design.animationSeconds ?? 0.7);
  const autoSlideMs = Math.max(500, Math.round((config.design.autoSlideSeconds ?? 3) * 1000));
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const [isHovered, setIsHovered] = useState(false);
  const spiralStageRef = useRef<HTMLDivElement>(null);
  const lastWheelTime = useRef<number>(0);
  const lastEdgeTime = useRef<number>(0);
  const touchStartY = useRef<number | null>(null);
  const [stageWidth, setStageWidth] = useState(1100);

  useEffect(() => {
    const el = spiralStageRef.current;
    if (!el) return;
    const updateWidth = () => {
      setStageWidth(el.getBoundingClientRect().width || document.documentElement.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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

  // Smooth auto-scrolling using configured CMS interval when user is not hovering or controlling cards
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < standards.length - 1 ? prev + 1 : 0));
    }, autoSlideMs);
    return () => clearInterval(interval);
  }, [standards.length, isHovered, autoSlideMs]);

  // Spiral scroll occurs ONLY when the cursor is directly positioned over a spiral card.
  // When cursor is off the card, page scrolls 100% naturally.
  // When on the last card, scrolling down releases cleanly to native page scroll without glitching.
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const isOverCard = !!target?.closest?.('[data-spiral-card="true"]') ||
                         !!target?.closest?.('[data-spiral-stage="true"]');

      if (!isOverCard) {
        return;
      }

      stepCardOnWheel(e, {
        currentIdx: activeIndexRef.current,
        maxIdx: standards.length - 1,
        lastWheelTime,
        lastEdgeTime,
        onStep: setActiveIndex,
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [standards.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target?.closest?.('[data-spiral-card="true"]') && !target?.closest?.('[data-spiral-stage="true"]')) {
      touchStartY.current = null;
      return;
    }
    setIsHovered(true);
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsHovered(false);
    if (touchStartY.current === null) return;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    const currentIdx = activeIndexRef.current;
    if (Math.abs(deltaY) > 35) {
      if (deltaY > 0) {
        if (currentIdx < standards.length - 1) {
          setActiveIndex(currentIdx + 1);
          lastEdgeTime.current = performance.now();
        }
      } else {
        if (currentIdx > 0) {
          setActiveIndex(currentIdx - 1);
          lastEdgeTime.current = performance.now();
        }
      }
    }
    touchStartY.current = null;
  };

  // Calculate responsive 3D coordinate layout relative to the active card & viewport width
  const getCardTransform = (idx: number) => {
    const offset = idx - activeIndex;
    const isMobile = stageWidth < 640;
    const scaleX = Math.min(1.25, Math.max(0.45, stageWidth / 1080));
    const scaleY = isMobile ? 0.45 : Math.min(1.15, Math.max(0.7, stageWidth / 1000));

    if (isMobile) {
      if (offset === 0) {
        return { x: 0, y: 0, z: 40, rotY: 0, opacity: 1, scale: 1, zIndex: 30 };
      } else if (offset === -1) {
        return { x: -24, y: -42, z: -120, rotY: 10, opacity: 0.55, scale: 0.93, zIndex: 20 };
      } else if (offset === 1) {
        return { x: 24, y: 42, z: -120, rotY: -10, opacity: 0.55, scale: 0.93, zIndex: 20 };
      }
      return { x: offset * 30, y: offset * 50, z: -260, rotY: offset > 0 ? -18 : 18, opacity: 0, scale: 0.85, zIndex: 5 };
    }

    if (offset === 0) {
      // In center spotlight: flat facing camera, forward depth
      return { x: 0, y: 0, z: 70, rotY: 0, opacity: 1, scale: 1, zIndex: 30 };
    } else if (offset === -1) {
      // One step behind to top-left
      return { x: -375 * scaleX, y: -135 * scaleY, z: -170, rotY: 26, opacity: 0.85, scale: 0.94, zIndex: 20 };
    } else if (offset === -2) {
      // Two steps behind to top-left
      return { x: -610 * scaleX, y: -245 * scaleY, z: -380, rotY: 52, opacity: stageWidth < 820 ? 0 : 0.45, scale: 0.88, zIndex: 10 };
    } else if (offset < -2) {
      return { x: -760 * scaleX, y: -340 * scaleY, z: -600, rotY: 72, opacity: stageWidth < 960 ? 0 : 0.15, scale: 0.80, zIndex: 5 };
    } else if (offset === 1) {
      // One step ahead to bottom-right
      return { x: 375 * scaleX, y: 135 * scaleY, z: -170, rotY: -26, opacity: 0.85, scale: 0.94, zIndex: 20 };
    } else if (offset === 2) {
      // Two steps ahead to bottom-right
      return { x: 540 * scaleX, y: 265 * scaleY, z: -380, rotY: -52, opacity: stageWidth < 820 ? 0 : 0.45, scale: 0.88, zIndex: 10 };
    } else {
      // Deep helix step
      return { x: 580 * scaleX, y: 380 * scaleY, z: -600, rotY: -72, opacity: stageWidth < 960 ? 0 : 0.15, scale: 0.80, zIndex: 5 };
    }
  };

  return (
    <section
      className="bg-transparent overflow-x-clip overflow-y-visible py-8 sm:py-10 select-none"
    >
      <div className="shell space-y-4">
        
        {/* Header Block: Completely transparent to show backdrop */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/60">
            <div>
              <ScrollReveal delay={0} className="inline-flex items-center gap-2 mb-2">
                <span className="w-5 h-[2px] bg-[#0099ff]" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] font-extrabold text-[#0099ff]">
                  Engineering Codes
                </span>
              </ScrollReveal>
              <ScrollReveal delay={0.05}>
                <h2 className="display-sm text-slate-900 text-2xl sm:text-3xl lg:text-4xl font-display font-bold leading-tight tracking-tight">
                  Global Structural Code Compliance<span className="text-[#0099ff]">.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed">
                  Every drawing package is modeled and formatted under strict international jurisdiction standards to ensure zero fabrication clash and guaranteed compliance.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.12} className="self-start shrink-0">
              <button
                onClick={onOpenEnquire}
                className="btn btn-primary inline-flex items-center gap-2 text-xs font-bold py-2.5 px-5 rounded-xl shadow-md cursor-pointer"
              >
                <span>Consult Engineering Lead</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>

          {/* 
            LIGHT THEMED 3D SPIRAL HELIX STAGE
            Background is transparent so backdrop image shows through clearly.
            Spiral scrolling happens ONLY when the cursor is directly on a spiral card.
          */}
          <ScrollReveal delay={0.08}>
          <div
            ref={spiralStageRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full h-[27rem] sm:h-[33.5rem] lg:h-[37rem] rounded-3xl bg-transparent flex items-center justify-center overflow-x-clip overflow-y-visible p-4"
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

            {/* 3D Helix Center Stage */}
            <div
              data-spiral-stage="true"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-[33.75rem] h-[23.75rem] sm:h-[26.25rem] flex items-center justify-center"
            >
              {standards.map((std, idx) => {
                const isSpotlight = activeIndex === idx;
                const transform = getCardTransform(idx);

                return (
                  <motion.div
                    key={std.id}
                    data-spiral-card="true"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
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
                      duration: animSec,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      borderTopColor: std.color,
                      zIndex: transform.zIndex,
                    }}
                    className={`absolute w-[calc(100%-1rem)] max-w-[22.5rem] sm:max-w-[30.5rem] lg:max-w-[32.5rem] min-h-[18.75rem] sm:min-h-[22rem] p-6 sm:p-8 lg:p-9 rounded-2xl sm:rounded-3xl bg-white border-t-[4px] border-slate-200/80 transition-shadow duration-300 cursor-pointer flex flex-col justify-between text-left select-none ${
                      isSpotlight
                        ? 'shadow-[0_20px_50px_-10px_rgba(15,23,42,0.18),0_0_20px_rgba(18,112,249,0.15)] ring-2 ring-[#0099ff]/40'
                        : 'shadow-md hover:shadow-lg'
                    }`}
                  >
                    {/* Card Top Meta */}
                    <div className="space-y-3 sm:space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] sm:text-xs text-slate-600 font-semibold uppercase tracking-wider">
                            {std.region}
                          </span>
                        </div>

                        <span className="font-mono text-[11px] sm:text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{std.status}</span>
                        </span>
                      </div>

                      {/* Code Title (e.g. AISC 360-16) */}
                      <div>
                        <h3 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl lg:text-[32px] tracking-tight leading-tight flex items-center gap-2">
                          <span>{std.code}</span>
                          <span style={{ color: std.color }}>•</span>
                        </h3>
                        <p className="font-mono text-xs sm:text-[13px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">
                          {std.title}
                        </p>
                      </div>

                      {/* Description (Exact requested standard definition) */}
                      <p className="text-slate-700 text-sm sm:text-base lg:text-[17px] leading-relaxed pt-1">
                        {std.desc}
                      </p>
                    </div>

                    {/* Bottom Metadata: Verify Code Scope button is completely REMOVED */}
                    <div className="pt-3.5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-[13px]">
                      <div className="flex items-center gap-2 font-mono text-slate-500 font-semibold">
                        <span style={{ backgroundColor: std.color }} className="w-2 h-2 rounded-full shrink-0" />
                        <span>AISC / CISC Certified</span>
                      </div>

                      <span className="font-mono text-[11px] sm:text-xs text-slate-400 uppercase tracking-widest hidden sm:inline">
                        Full Engineering Book
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          </ScrollReveal>

          {/* Mobile touch indicator dots */}
          <div className="flex md:hidden items-center justify-center gap-2 pt-2">
            {standards.map((std, idx) => (
              <button
                key={std.id}
                type="button"
                aria-label={`Select ${std.code}`}
                onClick={() => setActiveIndex(idx)}
                style={{ backgroundColor: activeIndex === idx ? std.color : undefined }}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx ? 'w-7' : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
