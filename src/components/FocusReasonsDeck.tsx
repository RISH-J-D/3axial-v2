import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  MessageSquare,
  TrendingUp,
  Headphones,
  Users,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export interface ReasonItem {
  num: string;
  title: string;
  desc: string;
  metric: string;
  accentColor: string;
  tag: string;
  iconName: string;
  points?: string[];
}

interface FocusReasonsDeckProps {
  items: ReasonItem[];
}

export const FocusReasonsDeck: React.FC<FocusReasonsDeckProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(2); // Start in middle (Reason 03)
  const [isHovered, setIsHovered] = useState(false);
  const [stageWidth, setStageWidth] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      setStageWidth(el.getBoundingClientRect().width || window.innerWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-scrolling interval: advances every 3.8s, pauses on user hover
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    }, 3800);
    return () => clearInterval(interval);
  }, [items.length, isHovered]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length]);

  const getIcon = (name: string, color: string) => {
    const props = { className: 'w-4 h-4', style: { color } };
    switch (name) {
      case 'shield':
        return <ShieldCheck {...props} />;
      case 'clock':
        return <Clock {...props} />;
      case 'network':
        return <MessageSquare {...props} />;
      case 'trending':
        return <TrendingUp {...props} />;
      case 'headset':
        return <Headphones {...props} />;
      case 'users':
        return <Users {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  // Circular distance for smooth continuous wrap in a 6-item semi-circle
  const getCircularDiff = (index: number, active: number, total: number) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Responsive Semi-Circle Arc Geometry scaled smoothly to current viewport/stage width
  const getArcPose = (diff: number) => {
    const isMobile = stageWidth < 640;
    const spread = Math.min(1, Math.max(0.5, stageWidth / 1180));

    if (isMobile) {
      if (diff === 0) {
        return { x: 0, y: 0, z: 0, rotateZ: 0, rotateY: 0, scale: 1, opacity: 1, zIndex: 50, filter: 'none' };
      }
      if (diff === -1 || diff === 1) {
        return {
          x: diff * Math.min(260, stageWidth * 0.72),
          y: 12,
          z: -40,
          rotateZ: diff * 6,
          rotateY: diff * -12,
          scale: 0.88,
          opacity: 0,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      }
      return {
        x: diff > 0 ? 320 : -320,
        y: 24,
        z: -80,
        rotateZ: 0,
        rotateY: 0,
        scale: 0.8,
        opacity: 0,
        zIndex: 20,
        filter: 'blur(6px)',
      };
    }

    switch (diff) {
      case 0:
        return {
          x: 0,
          y: 0,
          z: 0,
          rotateZ: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          zIndex: 50,
          filter: 'none',
        };
      case -1:
        return {
          x: -270 * spread,
          y: 54 * spread,
          z: -40,
          rotateZ: -10 * spread,
          rotateY: 18,
          scale: 0.92,
          opacity: 0.85,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      case 1:
        return {
          x: 270 * spread,
          y: 54 * spread,
          z: -40,
          rotateZ: 10 * spread,
          rotateY: -18,
          scale: 0.92,
          opacity: 0.85,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      case -2:
        return {
          x: -510 * spread,
          y: 160 * spread,
          z: -110,
          rotateZ: -22 * spread,
          rotateY: 30,
          scale: 0.82,
          opacity: stageWidth < 900 ? 0 : 0.45,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      case 2:
        return {
          x: 510 * spread,
          y: 160 * spread,
          z: -110,
          rotateZ: 22 * spread,
          rotateY: -30,
          scale: 0.82,
          opacity: stageWidth < 900 ? 0 : 0.45,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      default: // diff === 3 or -3 (outermost rear)
        return {
          x: (diff > 0 ? 700 : -700) * spread,
          y: 280 * spread,
          z: -200,
          rotateZ: (diff > 0 ? 32 : -32) * spread,
          rotateY: diff > 0 ? -40 : 40,
          scale: 0.72,
          opacity: stageWidth < 1024 ? 0 : 0.15,
          zIndex: 20,
          filter: 'blur(9px)',
        };
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(deltaX) > 40) {
          if (deltaX > 0) {
            setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
          } else {
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
          }
        }
        touchStartX.current = null;
      }}
      className="relative w-full overflow-hidden py-4 flex flex-col items-center select-none"
    >
      {/* 3D Semi-Circle Curved Stage */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[1320px] h-[440px] sm:h-[520px] md:h-[540px] flex items-center justify-center overflow-visible"
        style={{ perspective: 1500 }}
      >
        {/* Visual Semi-Circle Orbit Guide Arc */}
        <svg
          className="absolute top-[28px] w-full max-w-[1140px] h-[360px] pointer-events-none -z-0 overflow-visible opacity-60"
          viewBox="0 0 1140 360"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="semiCircleGrad" x1="0%" y1="100%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1270F9" stopOpacity="0.05" />
              <stop offset="25%" stopColor="#1270F9" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#F47106" stopOpacity="0.5" />
              <stop offset="75%" stopColor="#28A44A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#28A44A" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M 30,340 Q 570,-20 1110,340"
            stroke="url(#semiCircleGrad)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>

        {items.map((item, idx) => {
          const diff = getCircularDiff(idx, activeIndex, items.length);
          const pose = getArcPose(diff);
          const isCenter = diff === 0;

          return (
            <motion.div
              key={item.num}
              tabIndex={0}
              role="button"
              aria-label={`Select reason ${item.num}: ${item.title}`}
              onClick={() => setActiveIndex(idx)}
              animate={{
                x: pose.x,
                y: pose.y,
                z: pose.z,
                scale: pose.scale,
                rotateZ: pose.rotateZ,
                rotateY: pose.rotateY,
                opacity: pose.opacity,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: pose.zIndex,
                filter: isCenter ? 'none' : pose.filter,
                WebkitFilter: isCenter ? 'none' : pose.filter,
                transformStyle: isCenter ? 'flat' : 'preserve-3d',
                borderTopColor: item.accentColor,
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                textRendering: 'optimizeLegibility',
              }}
              className={`absolute w-[calc(100%-1.5rem)] max-w-[330px] sm:max-w-[345px] min-h-[385px] sm:h-[400px] p-5 sm:p-6 rounded-[24px] bg-white border border-slate-200 border-t-[5px] cursor-pointer flex flex-col justify-between text-left ${
                isCenter
                  ? 'shadow-[0_24px_50px_-10px_rgba(15,23,42,0.22),0_0_0_1px_rgba(15,23,42,0.08)] ring-1 ring-black/5'
                  : 'shadow-md hover:opacity-90'
              }`}
            >
              {/* Card Ambient Header */}
              <div className="space-y-2.5 relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      backgroundColor: `${item.accentColor}18`,
                      color: item.accentColor,
                      borderColor: `${item.accentColor}35`,
                    }}
                    className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md border shadow-2xs flex items-center gap-1.5"
                  >
                    <span>{item.num}</span>
                    <span className="opacity-60">// 06</span>
                  </span>

                  <div
                    style={{
                      backgroundColor: `${item.accentColor}14`,
                      borderColor: `${item.accentColor}30`,
                    }}
                    className="p-1.5 rounded-lg border flex items-center justify-center"
                  >
                    {getIcon(item.iconName, item.accentColor)}
                  </div>
                </div>

                <div className="pt-0.5">
                  <span
                    style={{ color: item.accentColor }}
                    className="font-mono text-[11px] uppercase tracking-widest font-extrabold block mb-0.5"
                  >
                    {item.tag}
                  </span>
                  <h3 className="font-display font-extrabold text-slate-900 text-[19px] sm:text-[20.5px] leading-[1.2] tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-slate-700 text-[12.5px] leading-relaxed font-normal">
                  {item.desc}
                </p>

                {/* Filled Scope Checklist - No Empty Whitespace */}
                {item.points && item.points.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    {item.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-[11.5px] text-slate-800 font-medium">
                        <CheckCircle2
                          style={{ color: item.accentColor }}
                          className="w-3.5 h-3.5 shrink-0"
                        />
                        <span className="line-clamp-1">{pt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Architectural Spec Pill */}
              <div className="relative z-10 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: item.accentColor }}
                    className="w-2 h-2 rounded-full animate-pulse"
                  />
                  <span className="font-mono text-[11.5px] font-bold text-slate-900">
                    {item.metric}
                  </span>
                </div>

                {isCenter && (
                  <span
                    style={{
                      backgroundColor: `${item.accentColor}18`,
                      color: item.accentColor,
                    }}
                    className="px-2 py-0.5 rounded text-[10px] font-mono uppercase font-extrabold tracking-wider"
                  >
                    Focused
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls & Pagination */}
      <div className="mt-2 sm:mt-4 flex items-center gap-5 z-40">
        <button
          onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:scale-95 cursor-pointer"
          aria-label="Previous reason"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-2">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'w-8 bg-[#f47106]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:scale-95 cursor-pointer"
          aria-label="Next reason"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
