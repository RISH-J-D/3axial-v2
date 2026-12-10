import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { stepCardOnWheel } from '../utils/cardWheelNav';
import { useSiteConfig } from '../cms/SiteConfigContext';

export interface SectorItem {
  num: string;
  name: string;
  desc: string;
  image: string;
  tag?: string;
}

interface SectorCarouselProps {
  items: SectorItem[];
}

export const SectorCarousel: React.FC<SectorCarouselProps> = ({ items }) => {
  const { config } = useSiteConfig();
  const animSec = Math.max(0.25, config.design.animationSeconds ?? 0.7);
  const autoSlideMs = Math.max(500, Math.round((config.design.autoSlideSeconds ?? 3) * 1000));
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const [isHovered, setIsHovered] = useState(false);
  const [stageWidth, setStageWidth] = useState(1180);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const lastWheelTime = useRef<number>(0);
  const lastEdgeTime = useRef<number>(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      setStageWidth(el.getBoundingClientRect().width || document.documentElement.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scoped wheel control on sector cards: exits cleanly to native page scroll at first/last card
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest?.('[data-sector-card="true"]')) return;

      stepCardOnWheel(e, {
        currentIdx: activeIndexRef.current,
        maxIdx: items.length - 1,
        lastWheelTime,
        lastEdgeTime,
        onStep: setActiveIndex,
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [items.length]);

  // Smooth auto-scrolling driven by Admin autoSlideSeconds
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    }, autoSlideMs);
    return () => clearInterval(interval);
  }, [items.length, isHovered, autoSlideMs]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length]);

  // Compute circular distance for wrap-around
  const getCircularDiff = (index: number, active: number, total: number) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Responsive 3D Coverflow positioning
  const getPose = (diff: number) => {
    const isMobile = stageWidth < 640;
    const spread = Math.min(1.25, Math.max(0.48, stageWidth / 1180));

    if (isMobile) {
      if (diff === 0) {
        return { x: 0, y: 0, z: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 50, filter: 'none' };
      }
      return {
        x: diff * Math.min(240, stageWidth * 0.7),
        y: 12,
        z: -60,
        scale: 0.88,
        rotateY: diff > 0 ? -15 : 15,
        opacity: 0,
        zIndex: 20,
        filter: 'blur(4px)',
      };
    }

    switch (diff) {
      case 0:
        return {
          x: 0,
          y: 0,
          z: 0,
          scale: 1,
          rotateY: 0,
          opacity: 1,
          zIndex: 50,
          filter: 'none',
        };
      case -1:
        return {
          x: -300 * spread,
          y: 12,
          z: -50,
          scale: 0.88,
          rotateY: 22,
          opacity: 0.80,
          zIndex: 40,
          filter: 'blur(3.5px)',
        };
      case 1:
        return {
          x: 300 * spread,
          y: 12,
          z: -50,
          scale: 0.88,
          rotateY: -22,
          opacity: 0.80,
          zIndex: 40,
          filter: 'blur(3.5px)',
        };
      case -2:
        return {
          x: -540 * spread,
          y: 26,
          z: -120,
          scale: 0.76,
          rotateY: 34,
          opacity: stageWidth < 880 ? 0 : 0.42,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      case 2:
        return {
          x: 540 * spread,
          y: 26,
          z: -120,
          scale: 0.76,
          rotateY: -34,
          opacity: stageWidth < 880 ? 0 : 0.42,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      default:
        return {
          x: (diff > 0 ? 720 : -720) * spread,
          y: 40,
          z: -200,
          scale: 0.65,
          rotateY: diff > 0 ? -42 : 42,
          opacity: 0,
          zIndex: 10,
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
      {/* 3D Stage */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[77.5rem] h-[26.5rem] sm:h-[30rem] md:h-[32rem] flex items-center justify-center overflow-visible"
        style={{ perspective: 1400 }}
      >
        {items.map((item, idx) => {
          const diff = getCircularDiff(idx, activeIndex, items.length);
          const pose = getPose(diff);
          const isCenter = diff === 0;

          return (
            <motion.div
              key={item.num}
              data-sector-card="true"
              tabIndex={0}
              role="button"
              aria-label={`Select ${item.name}`}
              onClick={() => setActiveIndex(idx)}
              animate={{
                x: pose.x,
                y: pose.y,
                z: pose.z,
                scale: pose.scale,
                rotateY: pose.rotateY,
                opacity: pose.opacity,
              }}
              transition={{
                duration: animSec,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: pose.zIndex,
                filter: isCenter ? 'blur(0px)' : pose.filter,
                WebkitFilter: isCenter ? 'blur(0px)' : pose.filter,
                transition: `filter ${animSec}s cubic-bezier(0.22, 1, 0.36, 1)`,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[calc(100%-2rem)] max-w-[21rem] md:max-w-[22.5rem] h-[25rem] sm:h-[28rem] md:h-[29.5rem] rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between text-left transition-shadow ${
                isCenter
                  ? 'shadow-[0_24px_50px_-10px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.15)] ring-1 ring-white/20'
                  : 'shadow-lg hover:opacity-90'
              }`}
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />

              {/* Cinematic Dark Vignette & Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/25 pointer-events-none" />

              {/* Top Meta Bar */}
              <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between">
                {item.tag && (
                  <span className="font-mono text-[10.5px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full bg-slate-900/75 text-white/95 border border-white/20 backdrop-blur-md">
                    {item.tag}
                  </span>
                )}
              </div>

              {/* Bottom Details Content */}
              <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl leading-snug tracking-tight uppercase">
                  {item.name}
                </h3>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-normal line-clamp-3">
                  {item.desc}
                </p>

                {isCenter && (
                  <div className="pt-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#f47106] animate-pulse" />
                    <span className="font-mono text-[11px] text-[#f47106] font-bold uppercase tracking-wider">
                      Active Sector
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls: Arrows + Indicator Line (matching reference image) */}
      <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-5 z-40">
        <button
          onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:scale-95 cursor-pointer"
          aria-label="Previous sector"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Indicators: Active is wide rounded line, inactive are dots */}
        <div className="flex items-center gap-2">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-8 bg-[#f47106]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to sector ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:scale-95 cursor-pointer"
          aria-label="Next sector"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
