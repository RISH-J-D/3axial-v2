import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { stepCardOnWheel } from '../utils/cardWheelNav';

interface ProjectItem {
  id: string;
  num: string;
  tabLabel: string;
  title: string;
  shortTitle: string;
  sector: string;
  tags: string[];
  description: string;
  tonnage: string;
  standard: string;
  location: string;
  deliverables: string;
  cardColor: string;
  accentColor: string;
  textColor: string;
  pillBg: string;
  previewImage: string;
  sheets: string[];
}

interface ProjectsScrollStackProps {
  onOpenEnquire: () => void;
}

export const ProjectsScrollStack: React.FC<ProjectsScrollStackProps> = ({ onOpenEnquire }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const [unfoldedProject, setUnfoldedProject] = useState<{ project: ProjectItem; sheetIndex: number } | null>(null);
  const unfoldedProjectRef = useRef(unfoldedProject);
  unfoldedProjectRef.current = unfoldedProject;

  const [isHovered, setIsHovered] = useState(false);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef<number>(0);
  const lastEdgeTime = useRef<number>(0);
  const touchStartY = useRef<number | null>(null);
  const [stageWidth, setStageWidth] = useState(1100);

  useEffect(() => {
    const el = deckStageRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setStageWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const projects: ProjectItem[] = [
    {
      id: 'st-tammany',
      num: '01',
      tabLabel: 'ST. TAMMANY',
      shortTitle: 'St. Tammany Fire Station',
      title: 'St. Tammany Fire StationTech',
      sector: 'Municipal & Emergency Services',
      tags: ['Emergency Services', 'AISC 341 Seismic', 'Tekla BIM'],
      description: 'Specialized structural steel detailing for municipal emergency response headquarters. Features heavy-duty apparatus bay framing, seismic moment frames, and high-clearance overhead door headers with zero-clash tolerances.',
      tonnage: '840 Tons',
      standard: 'AISC 360-16 / AISC 341',
      location: 'Louisiana, USA',
      deliverables: 'Tekla 3D BIM, NC1 Beam Files & PE Stamped GA Plans',
      cardColor: '#F5EBE1', // Warm Sand
      accentColor: '#C25E00',
      textColor: '#3A2010',
      pillBg: 'rgba(194, 94, 0, 0.12)',
      previewImage: '/projects/St. Tammany Fire Station preview.png',
      sheets: [
        '/projects/St. Tammany Fire Station preview.png',
        '/projects/St. Tammany Fire Station.png',
      ],
    },
    {
      id: 'campbell-bldg',
      num: '02',
      tabLabel: 'CAMPBELL BLDG. B',
      shortTitle: 'Campbell Bldg. B',
      title: 'The Campbell Bldg.B',
      sector: 'Commercial Office Tower',
      tags: ['Commercial Office', 'Multi-Story', 'Erection Package'],
      description: 'Comprehensive multi-story commercial steel framing and architectural core package. Complete fabrication shop drawings, composite deck embeds, canopy cantilever supports, and PE stamped structural connections.',
      tonnage: '1,450 Tons',
      standard: 'AISC 360-16 / CISC S16',
      location: 'North America',
      deliverables: 'Full Shop Fabrication Book & GA Erection Drawings',
      cardColor: '#FBF0D9', // Pale Amber
      accentColor: '#B45309',
      textColor: '#3D2406',
      pillBg: 'rgba(180, 83, 9, 0.12)',
      previewImage: '/projects/The Campbell Bldg.B preview.png',
      sheets: [
        '/projects/The Campbell Bldg.B preview.png',
        '/projects/The Campbell Bldg.B.png',
      ],
    },
    {
      id: 'yukon-retail',
      num: '03',
      tabLabel: 'YUKON 10TH',
      shortTitle: 'Yukon 10th Retail',
      title: 'Yukon 10th Retail Store',
      sector: 'Commercial Retail Complex',
      tags: ['Retail Complex', 'Joist & Deck', 'Storefront Framing'],
      description: 'Large-span commercial retail development featuring open-web steel joists, Vulcraft deck integration, storefront architectural lintels, canopy steelwork, and automated CNC NC1/DXF machine data pipelines.',
      tonnage: '920 Tons',
      standard: 'AISC 360-16 / SJI / SDI',
      location: 'Oklahoma, USA',
      deliverables: 'Joist & Deck Lists, CNC Data & Anchor Bolt Plans',
      cardColor: '#E7F3E8', // Sage Mint
      accentColor: '#15803D',
      textColor: '#0E3B20',
      pillBg: 'rgba(21, 128, 61, 0.12)',
      previewImage: '/projects/Yukon 10th Retail Store preview.png',
      sheets: [
        '/projects/Yukon 10th Retail Store preview.png',
        '/projects/Yukon 10th Retail Store 1.png',
        '/projects/Yukon 10th Retail Store 2.png',
        '/projects/Yukon 10th Retail Store 3.png',
        '/projects/Yukon 10th Retail Store 4.png',
      ],
    },
    {
      id: 'camden-park',
      num: '04',
      tabLabel: 'CAMDEN PARK',
      shortTitle: 'Camden Park',
      title: 'Camden Park',
      sector: 'Civic & Public Infrastructure',
      tags: ['Civic Infrastructure', 'AESS Exposed Steel', 'Pavilion Framing'],
      description: 'Architecturally Exposed Structural Steel (AESS Level 3) for a landmark public park pavilion. High-spec weld visual criteria, tight tolerance curved geometry, concealed bolt assemblies, and finish shop packages.',
      tonnage: '680 Tons',
      standard: 'AISC 360-16 / AESS Level 3',
      location: 'USA',
      deliverables: 'AESS Erection Plans, Curved Plate Details & NC1 Files',
      cardColor: '#E0F4F2', // Aquamarine Cyan
      accentColor: '#0F766E',
      textColor: '#0B3835',
      pillBg: 'rgba(15, 118, 110, 0.12)',
      previewImage: '/projects/Camden Park preview.png',
      sheets: [
        '/projects/Camden Park preview.png',
        '/projects/Camden Park 1.png',
        '/projects/Camden Park 2.png',
      ],
    },
    {
      id: 'fbc-newcastle',
      num: '05',
      tabLabel: 'FBC NEWCASTLE',
      shortTitle: 'FBC Newcastle',
      title: 'First Baptist Church Newcastle',
      sector: 'Institutional & Religious Facility',
      tags: ['Institutional', 'Long-Span Trusses', 'Sanctuary Framing'],
      description: 'Architectural sanctuary roof framing with long-span steel trusses, sloped acoustical ceiling supports, multi-level fellowship hall framing, monumental stair runs, and PE stamped node connections.',
      tonnage: '1,150 Tons',
      standard: 'AISC 360-16 / IBC 2021',
      location: 'Newcastle, USA',
      deliverables: 'Truss Fabrication Books, Roof Embeds & Connection Book',
      cardColor: '#EFEBF9', // Soft Lavender
      accentColor: '#6D28D9',
      textColor: '#2E1065',
      pillBg: 'rgba(109, 40, 217, 0.12)',
      previewImage: '/projects/First Baptist Church Newcastle preview.png',
      sheets: [
        '/projects/First Baptist Church Newcastle preview.png',
        '/projects/First Baptist Church Newcastle1.png',
        '/projects/First Baptist Church Newcastle 2.png',
        '/projects/First Baptist Church Newcastle 3.png',
        '/projects/First Baptist Church Newcastle 4.png',
      ],
    },
    {
      id: 'one-core-health',
      num: '06',
      tabLabel: 'ONE CORE HEALTH',
      shortTitle: 'One Core Health',
      title: 'One Core Health Hospital',
      sector: 'Healthcare & Medical Center',
      tags: ['Healthcare Facility', 'Risk Category IV', 'Seismic Detailing'],
      description: 'High-criticality healthcare facility detailing designed for severe seismic drift. Incorporates mechanical penthouse vibration isolation steel, heavy medical imaging gantry tracks, and MEP ceiling corridor grids.',
      tonnage: '2,200 Tons',
      standard: 'AISC 341 Seismic / OSHPD',
      location: 'USA',
      deliverables: 'Seismic Moment Connections, Gantry Steel & Shop Drawings',
      cardColor: '#E3F0F9', // Medical Sky Blue
      accentColor: '#0284C7',
      textColor: '#082F49',
      pillBg: 'rgba(2, 132, 199, 0.12)',
      previewImage: '/projects/One core health hospital preview.png',
      sheets: [
        '/projects/One core health hospital preview.png',
        '/projects/One Core Health Hospital 1.png',
        '/projects/One Core Health Hospital 2.png',
      ],
    },
    {
      id: 'river-parishes-cc',
      num: '07',
      tabLabel: 'RIVER PARISHES CC',
      shortTitle: 'River Parishes CC',
      title: 'River parishes community college',
      sector: 'Higher Education Campus',
      tags: ['Higher Education', 'Auditorium Framing', 'OSHA Stairs'],
      description: 'Educational technical campus building structural steel package. Includes tiered lecture hall steel framing, cantilevered exterior sunshades, architectural walkways, and OSHA-compliant egress staircases.',
      tonnage: '1,380 Tons',
      standard: 'AISC 360-16 / OSHA 1910',
      location: 'Louisiana, USA',
      deliverables: 'Auditorium Structural Steel, Stair Runs & Canopy GA',
      cardColor: '#E2F1ED', // Soft Mint Teal
      accentColor: '#0D9488',
      textColor: '#0D4742',
      pillBg: 'rgba(13, 148, 136, 0.12)',
      previewImage: '/projects/River parishes community college preview.png',
      sheets: [
        '/projects/River parishes community college preview.png',
        '/projects/River parishes community college 1.png',
      ],
    },
    {
      id: 'bronx-animal-care',
      num: '08',
      tabLabel: 'BRONX ANIMAL CARE',
      shortTitle: 'Bronx Animal Care',
      title: 'Bronx Animal Care',
      sector: 'Civic & Veterinary Center',
      tags: ['Civic Veterinary', 'Urban Infill Framing', 'Rooftop Screening'],
      description: 'Modern multi-story municipal animal healthcare center. Complex urban site logistics, vibration-damped floor framing, acoustic baffle suspension steel, and rooftop HVAC mechanical screen supports.',
      tonnage: '960 Tons',
      standard: 'AISC 360-16 / NYC Building Code',
      location: 'New York, USA',
      deliverables: 'Acoustic Floor Framing, Screen Support & GA Tekla Model',
      cardColor: '#FCEBEF', // Gentle Rose
      accentColor: '#BE123C',
      textColor: '#4C0519',
      pillBg: 'rgba(190, 18, 60, 0.12)',
      previewImage: '/projects/Bronx Animal Care preview.png',
      sheets: [
        '/projects/Bronx Animal Care preview.png',
        '/projects/Bronx Animal Care 1.png',
        '/projects/Bronx Animal Care 2.png',
        '/projects/Bronx Animal Care 3.png',
      ],
    },
  ];

  const totalCards = projects.length; // 8

  // Lock window and body scrolling when a project folder is unfolded
  useEffect(() => {
    if (unfoldedProject) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [unfoldedProject]);

  // Smooth 3-second auto-scrolling until user hovers or opens unfolded project folder
  useEffect(() => {
    if (isHovered || unfoldedProject) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < totalCards - 1 ? prev + 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [totalCards, isHovered, unfoldedProject]);

  // Wheel and touch listener: allows scrolling through cards only when cursor is directly over the cards
  // Releases cleanly to native page scroll when reaching first/last card
  useEffect(() => {
    const el = deckStageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // If viewing inside an unfolded folder, lock deck scrolling completely
      if (unfoldedProjectRef.current) return;

      stepCardOnWheel(e, {
        currentIdx: activeIndexRef.current,
        maxIdx: totalCards - 1,
        lastWheelTime: lastScrollTime,
        lastEdgeTime,
        onStep: setActiveIndex,
        stepCooldownMs: 260,
        edgeSettleMs: 120,
      });
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (unfoldedProjectRef.current) return;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (unfoldedProjectRef.current) return;
      if (touchStartY.current === null) return;
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY.current - currentY;
      const now = Date.now();
      const currentIdx = activeIndexRef.current;

      if (deltaY > 25) {
        if (currentIdx < totalCards - 1) {
          e.preventDefault();
          if (now - lastScrollTime.current >= 420) {
            lastScrollTime.current = now;
            touchStartY.current = currentY;
            setActiveIndex((prev) => Math.min(totalCards - 1, prev + 1));
          }
        }
      } else if (deltaY < -25) {
        if (currentIdx > 0) {
          e.preventDefault();
          if (now - lastScrollTime.current >= 420) {
            lastScrollTime.current = now;
            touchStartY.current = currentY;
            setActiveIndex((prev) => Math.max(0, prev - 1));
          }
        }
      }
    };

    // Keyboard navigation (Arrow keys)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (unfoldedProjectRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        if (activeIndexRef.current < totalCards - 1) {
          e.preventDefault();
          setActiveIndex((prev) => Math.min(totalCards - 1, prev + 1));
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        if (activeIndexRef.current > 0) {
          e.preventDefault();
          setActiveIndex((prev) => Math.max(0, prev - 1));
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [totalCards]);

  // Arrow key listener for navigating sheets when a project folder is unfolded
  useEffect(() => {
    if (!unfoldedProject) return;

    const handleSheetKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUnfoldedProject(null);
      } else if (e.key === 'ArrowLeft') {
        setUnfoldedProject((prev) => {
          if (!prev || prev.project.sheets.length <= 1) return prev;
          const nextIdx = (prev.sheetIndex - 1 + prev.project.sheets.length) % prev.project.sheets.length;
          return { project: prev.project, sheetIndex: nextIdx };
        });
      } else if (e.key === 'ArrowRight') {
        setUnfoldedProject((prev) => {
          if (!prev || prev.project.sheets.length <= 1) return prev;
          const nextIdx = (prev.sheetIndex + 1) % prev.project.sheets.length;
          return { project: prev.project, sheetIndex: nextIdx };
        });
      }
    };

    window.addEventListener('keydown', handleSheetKeyDown);
    return () => window.removeEventListener('keydown', handleSheetKeyDown);
  }, [unfoldedProject]);

  const renderProjectCardBody = (proj: ProjectItem, idx: number, isCurrent: boolean) => (
    <div
      style={{
        background: proj.cardColor,
        borderTopColor: proj.accentColor,
        color: proj.textColor,
        boxShadow: isCurrent
          ? `0 25px 60px -15px rgba(15, 23, 42, 0.22), 0 4px 12px -2px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)`
          : `0 10px 30px -8px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.7)`,
      }}
      className="relative lg:min-h-[30.5rem] rounded-2xl sm:rounded-3xl border border-slate-300/80 p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center overflow-hidden"
    >
      {/* Subtle Architectural Blueprint Grid Watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Corner Technical Crosshairs */}
      <span className="absolute top-3 left-3 text-[10px] font-mono opacity-30 select-none">┌</span>
      <span className="absolute top-3 right-3 text-[10px] font-mono opacity-30 select-none">┐</span>
      <span className="absolute bottom-3 left-3 text-[10px] font-mono opacity-30 select-none">└</span>
      <span className="absolute bottom-3 right-3 text-[10px] font-mono opacity-30 select-none">┘</span>

      {/* LEFT COLUMN: Project Information & Engineering Specs (7 cols) */}
      <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-3.5 relative z-10">
        <div className="space-y-2.5">
          {/* Tags & Badges Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                color: proj.textColor,
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
              }}
              className="font-mono text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-md border border-black/5 shadow-2xs"
            >
              {proj.sector}
            </span>

            <span className="font-mono text-[11px] font-semibold text-emerald-800 bg-white/70 border border-emerald-300/80 px-2 py-0.5 rounded-md flex items-center gap-1.5 sm:ml-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Zero-Clash Tekla</span>
            </span>
          </div>

          {/* Title */}
          <div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
              {proj.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-medium text-slate-600 mt-1">
              <span>{proj.location}</span>
              <span>•</span>
              <span style={{ color: proj.accentColor }} className="font-bold">{proj.tonnage}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed max-w-xl">
            {proj.description}
          </p>
        </div>

        {/* Technical Specifications Strip */}
        <div className="bg-white/75 backdrop-blur-xs rounded-xl p-2.5 border border-black/5 space-y-1.5 shadow-2xs">
          <div className="text-[11px] font-mono leading-tight">
            <span className="text-slate-400 uppercase tracking-wider text-[9.5px] mr-1.5">Governing Standard:</span>
            <strong className="text-slate-900 font-bold">{proj.standard}</strong>
          </div>
          <div className="text-[11px] font-mono leading-tight text-slate-700">
            <span className="text-slate-400 uppercase tracking-wider text-[9.5px] mr-1.5">Deliverables:</span>
            <span className="font-medium text-slate-900">{proj.deliverables}</span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2 border-t border-black/5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setUnfoldedProject({ project: proj, sheetIndex: 0 });
              }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-white text-slate-900 border border-slate-300/80 shadow-xs hover:bg-slate-50 transition-all inline-flex items-center gap-2 cursor-pointer hover:border-slate-400 hover:scale-105 active:scale-95"
            >
              <span>View Project Drawings</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenEnquire();
              }}
              style={{ backgroundColor: proj.accentColor }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md hover:brightness-110 active:scale-95 transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Request Scope Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-[11px] font-mono text-slate-500 font-semibold hidden sm:inline">
            AISC Quality Stamped
          </span>
        </div>
      </div>

      {/* RIGHT COLUMN: 100% Uncropped Deliverable Drawing (5 cols) */}
      <div className="lg:col-span-5 h-full flex flex-col justify-center relative z-10">
        <div
          onClick={(e) => {
            e.stopPropagation();
            setUnfoldedProject({ project: proj, sheetIndex: 0 });
          }}
          className="relative w-full h-[220px] sm:h-[290px] lg:h-[350px] rounded-2xl bg-white/90 border border-slate-300/80 p-2.5 sm:p-3 overflow-hidden shadow-xs hover:border-slate-500 group cursor-pointer transition-all"
        >
          <div className="absolute top-3 left-3 z-10 flex items-center">
            <span className="font-mono text-[9.5px] uppercase tracking-wider font-extrabold text-slate-700 bg-white/95 px-2 py-0.5 rounded shadow-2xs border border-slate-200">
              Tekla 3D Drawing
            </span>
          </div>

          <div className="w-full h-full flex items-center justify-center rounded-xl bg-slate-50/50 overflow-hidden">
            <img
              src={proj.previewImage}
              alt={proj.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 z-10">
            <span className="font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-lg bg-slate-900/90 text-white backdrop-blur-md shadow-lg inline-flex items-center">
              <span>View Project Drawings</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        aria-label="Stacked project showcase"
        className="w-full max-w-[74rem] mx-auto px-4 sm:px-6 select-none relative"
      >
        <div className="w-full flex flex-col items-center">

          {/* Mobile & Tablet (< lg): Clean natural-height active folder card + navigation */}
          <div className="lg:hidden w-full pt-8 space-y-5">
            {(() => {
              const proj = projects[activeIndex];
              return (
                <article className="relative w-full pt-10 box-border">
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '200px',
                      maxWidth: 'calc(100% - 16px)',
                      height: '44px',
                      borderRadius: '16px 16px 0 0',
                      background: proj.cardColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 16px',
                      boxSizing: 'border-box',
                      boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                      borderTop: `2px solid ${proj.accentColor}`,
                      borderLeft: '1px solid rgba(148, 163, 184, 0.4)',
                      borderRight: '1px solid rgba(148, 163, 184, 0.4)',
                      color: proj.textColor,
                    }}
                    className="font-mono text-xs font-extrabold tracking-tight select-none cursor-pointer"
                    onClick={() => setUnfoldedProject({ project: proj, sheetIndex: 0 })}
                  >
                    <span className="truncate">{proj.shortTitle.toUpperCase()}</span>
                    <span
                      style={{ backgroundColor: proj.accentColor }}
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                    />
                  </div>
                  {renderProjectCardBody(proj, activeIndex, true)}
                </article>
              );
            })()}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalCards - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 shadow-xs active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Select ${p.shortTitle}`}
                    onClick={() => setActiveIndex(idx)}
                    style={{ backgroundColor: activeIndex === idx ? p.accentColor : undefined }}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === idx ? 'w-5' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev < totalCards - 1 ? prev + 1 : 0))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 shadow-xs active:scale-95"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop (lg+): Stacking Card Deck Stage with responsive staggered folder tabs */}
          <div
            ref={deckStageRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="hidden lg:block relative w-full h-[41rem] overflow-hidden"
          >
            {projects.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              const isPast = idx < activeIndex;
              const isFuture = idx > activeIndex;
              const depth = activeIndex - idx;

              // Framer Scroll Stack Physics (strictly contained inside clipped stage):
              const translateY = isPast ? -Math.min(depth, 4) * 12 : isCurrent ? 0 : 120;
              const scale = isPast ? 1 - Math.min(depth, 4) * 0.018 : isCurrent ? 1 : 0.985;
              const opacity = isFuture ? 0 : 1;
              const zIndex = isCurrent ? 30 : isPast ? 20 - depth : 10;

              // Proportional folder tab offset guaranteed to fit stageWidth
              const tabWidth = Math.round(Math.max(195, Math.min(260, stageWidth * 0.19)));
              const maxOffset = Math.max(0, stageWidth - tabWidth - 12);
              const tabStep = projects.length > 1 ? Math.min(Math.round(tabWidth * 0.55), maxOffset / (projects.length - 1)) : 0;
              const tabLeftOffset = Math.min(idx * tabStep, maxOffset);

              return (
                <motion.div
                  key={proj.id}
                  initial={false}
                  animate={{
                    y: translateY,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '3.75rem',
                    height: 'auto',
                    minHeight: '30.5rem',
                    zIndex,
                    transformOrigin: 'center top',
                    pointerEvents: isCurrent ? 'auto' : isPast ? 'auto' : 'none',
                    cursor: isPast ? 'pointer' : 'default',
                  }}
                  onClick={isPast ? () => setActiveIndex(idx) : undefined}
                >
                  <article className="relative w-full min-h-[30.5rem] pt-[2.75rem] box-border">
                    {/* Top Folder Tab Header */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: `${tabLeftOffset}px`,
                        width: `${tabWidth}px`,
                        height: '44px',
                        borderRadius: '16px 16px 0 0',
                        background: proj.cardColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0 16px',
                        boxSizing: 'border-box',
                        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                        borderTop: `2px solid ${proj.accentColor}`,
                        borderLeft: '1px solid rgba(148, 163, 184, 0.4)',
                        borderRight: '1px solid rgba(148, 163, 184, 0.4)',
                        color: proj.textColor,
                      }}
                      className="font-mono text-xs font-extrabold tracking-tight select-none cursor-pointer hover:brightness-95 transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCurrent) {
                          setUnfoldedProject({ project: proj, sheetIndex: 0 });
                        } else {
                          setActiveIndex(idx);
                        }
                      }}
                    >
                      <span className="truncate">{proj.shortTitle.toUpperCase()}</span>
                      <span
                        style={{ backgroundColor: proj.accentColor }}
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                      />
                    </div>

                    {renderProjectCardBody(proj, idx, isCurrent)}
                  </article>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Authentic Unfolded Project Folder View */}
      <AnimatePresence>
        {unfoldedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setUnfoldedProject(null)}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 35, rotateX: -6 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 25, rotateX: 4 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              style={{
                background: unfoldedProject.project.cardColor,
                borderColor: unfoldedProject.project.accentColor,
                color: unfoldedProject.project.textColor,
                boxShadow: '0 30px 80px -15px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.15)',
              }}
              className="relative max-w-6xl w-full max-h-[92dvh] rounded-[28px] sm:rounded-[36px] p-5 sm:p-8 flex flex-col overflow-hidden border-2 border-t-[6px] overscroll-contain"
            >
              {/* Subtle Architectural Grid Pattern */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:20px_20px]" />

              {/* Top Folder Header */}
              <div className="w-full flex items-center justify-between pb-4 border-b border-black/10 relative z-10">
                <div className="flex items-center gap-2.5">
                  <div
                    style={{
                      backgroundColor: unfoldedProject.project.pillBg,
                      color: unfoldedProject.project.accentColor,
                      borderColor: `${unfoldedProject.project.accentColor}35`,
                    }}
                    className="px-3 py-1 rounded-lg border font-mono text-xs font-extrabold inline-flex items-center"
                  >
                    <span>{unfoldedProject.project.shortTitle.toUpperCase()}</span>
                  </div>

                  <span className="hidden sm:inline-block font-mono text-xs font-semibold opacity-60">
                    Zero-Clash Tekla Drawing Package
                  </span>
                </div>

                <button
                  onClick={() => setUnfoldedProject(null)}
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-black/10 shadow-xs flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Unfolded Spread: Drawing & Detailed Specifications */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start py-4 relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain">
                {/* LEFT / MAIN COLUMN: High-Res Drawing Sheet Display with Navigation Arrows (7 cols) */}
                <div className="lg:col-span-7 flex flex-col space-y-3">
                  <div className="relative w-full h-[240px] sm:h-[360px] md:h-[420px] rounded-2xl bg-white/95 border border-black/10 p-3 sm:p-4 shadow-sm flex items-center justify-center overflow-hidden group">
                    <img
                      src={unfoldedProject.project.sheets[unfoldedProject.sheetIndex]}
                      alt={unfoldedProject.project.title}
                      className="w-full h-full object-contain rounded-lg transition-transform duration-300"
                    />

                    {/* Left and Right Navigation Arrows */}
                    {unfoldedProject.project.sheets.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setUnfoldedProject((prev) => {
                              if (!prev) return null;
                              const nextIdx = (prev.sheetIndex - 1 + prev.project.sheets.length) % prev.project.sheets.length;
                              return { project: prev.project, sheetIndex: nextIdx };
                            });
                          }}
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md border border-slate-200/90 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-all"
                          aria-label="Previous sheet"
                        >
                          <ChevronLeft className="w-5 h-5 text-slate-800" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setUnfoldedProject((prev) => {
                              if (!prev) return null;
                              const nextIdx = (prev.sheetIndex + 1) % prev.project.sheets.length;
                              return { project: prev.project, sheetIndex: nextIdx };
                            });
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md border border-slate-200/90 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-all"
                          aria-label="Next sheet"
                        >
                          <ChevronRight className="w-5 h-5 text-slate-800" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Multi-Sheet Thumbnails Strip */}
                  {unfoldedProject.project.sheets.length > 1 && (
                    <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-0.5">
                      {unfoldedProject.project.sheets.map((sheetUrl, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => setUnfoldedProject({ project: unfoldedProject.project, sheetIndex: sIdx })}
                          style={{
                            borderColor: unfoldedProject.sheetIndex === sIdx ? unfoldedProject.project.accentColor : 'transparent',
                          }}
                          className={`relative h-14 w-22 rounded-xl overflow-hidden border-2 transition-all cursor-pointer p-0.5 bg-white/90 shrink-0 shadow-2xs ${
                            unfoldedProject.sheetIndex === sIdx
                              ? 'scale-105 ring-2 ring-black/10'
                              : 'opacity-70 hover:opacity-100 hover:scale-102'
                          }`}
                        >
                          <img
                            src={sheetUrl}
                            alt=""
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: Full Project Specifications, Governing Code & Action CTA (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-md bg-white/70 border border-black/5 shadow-2xs">
                        {unfoldedProject.project.sector}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-emerald-800 bg-white/70 border border-emerald-300/80 px-2 py-0.5 rounded-md flex items-center gap-1.5 ml-auto">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Zero-Clash Tekla</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
                        {unfoldedProject.project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-mono font-medium text-slate-600 mt-1">
                        <span>{unfoldedProject.project.location}</span>
                        <span>•</span>
                        <span style={{ color: unfoldedProject.project.accentColor }} className="font-bold">
                          {unfoldedProject.project.tonnage}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                      {unfoldedProject.project.description}
                    </p>

                    {/* Governing Code & Deliverables */}
                    <div className="bg-white/80 rounded-2xl p-3.5 border border-black/5 space-y-2.5 shadow-2xs">
                      <div className="text-xs font-mono leading-tight">
                        <span className="text-slate-400 uppercase tracking-wider text-[10px] mr-1.5 block sm:inline">Governing Standard:</span>
                        <strong className="text-slate-900 font-bold">{unfoldedProject.project.standard}</strong>
                      </div>
                      <div className="text-xs font-mono leading-tight text-slate-700">
                        <span className="text-slate-400 uppercase tracking-wider text-[10px] mr-1.5 block sm:inline">Deliverables:</span>
                        <span className="font-medium text-slate-900">{unfoldedProject.project.deliverables}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-2 border-t border-black/10 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setUnfoldedProject(null);
                        onOpenEnquire();
                      }}
                      style={{ backgroundColor: unfoldedProject.project.accentColor }}
                      className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white shadow-md hover:brightness-110 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Request Scope Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
