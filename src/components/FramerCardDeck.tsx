import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

export interface DeckCardItem {
  id: string | number;
  num: string;
  title: string;
  desc: string;
  tag?: string;
  accentColor: string; // Logo colors: #1270F9, #F47106, #28A44A
  detailedScope?: string[];
  deliverables?: string[];
  standards?: string;
  software?: string;
}

interface FramerCardDeckProps {
  items: DeckCardItem[];
  onAction?: (serviceTitle?: string) => void;
}

export const FramerCardDeck: React.FC<FramerCardDeckProps> = ({
  items,
  onAction,
}) => {
  const { config } = useSiteConfig();
  const animSec = Math.max(0.25, config.design.animationSeconds ?? 0.6);
  const [flippedCardId, setFlippedCardId] = useState<string | number | null>(null);
  const lastPointerType = React.useRef<string>('mouse');

  return (
    <div className="w-full overflow-visible flex flex-col items-center justify-center select-none">
      {/* Adaptive Centered Responsive Grid: 1 col mobile, 2 centered tablet, 3 centered laptop, 5 single-line desktop */}
      <div
        className="w-full max-w-[100rem] mx-auto ag-grid ag-gap-sm sm:ag-cols-2 lg:ag-cols-3 xl:ag-cols-5 py-4 items-stretch"
        style={{ perspective: 1400 }}
      >
        {items.map((item, idx) => {
          const isFlipped = flippedCardId === item.id;

          return (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.06}
              data-drag-list="home.serviceCards"
              data-drag-index={idx}
              data-drag-label={item.title}
              className="relative h-full min-h-[375px]"
            >
            <div
              onPointerEnter={(e) => {
                lastPointerType.current = e.pointerType;
                if (e.pointerType === 'mouse') {
                  setFlippedCardId(item.id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setFlippedCardId((prev) => (prev === item.id ? null : prev));
                }
              }}
              onPointerDown={(e) => {
                lastPointerType.current = e.pointerType;
              }}
              onClick={() => {
                if (lastPointerType.current !== 'mouse') {
                  setFlippedCardId((prev) => (prev === item.id ? null : item.id));
                }
              }}
              onFocus={(e) => {
                if (lastPointerType.current !== 'touch' && e.currentTarget.matches?.(':focus-visible')) {
                  setFlippedCardId(item.id);
                }
              }}
              onBlur={() => {
                if (lastPointerType.current !== 'touch') {
                  setFlippedCardId((prev) => (prev === item.id ? null : prev));
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`${item.title} - Hover or focus to flip card and view full details`}
              className="relative w-full h-full cursor-pointer outline-none"
              style={{ perspective: 1400 }}
            >
              <motion.div
                style={{
                  transformStyle: 'preserve-3d',
                  display: 'grid',
                }}
                animate={{
                  y: isFlipped ? -6 : 0,
                  scale: isFlipped ? 1.02 : 1,
                  rotateY: isFlipped ? 180 : 0,
                  boxShadow: isFlipped
                    ? '0 24px 50px -12px rgba(15, 23, 42, 0.24), 0 0 0 1px rgba(15, 23, 42, 0.08)'
                    : '0 10px 28px -6px rgba(15, 23, 42, 0.10), 0 0 0 1px rgba(15, 23, 42, 0.05)',
                }}
                transition={{
                  duration: animSec,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full h-full rounded-[22px]"
              >
                {/* ================= CARD FRONT FACE ================= */}
                <div
                  style={{
                    borderTopColor: item.accentColor,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="[grid-area:1/1] w-full h-full p-5 xl:p-5 rounded-[22px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-xs text-left"
                >
                  {/* Top: Tag, Title & Content */}
                  <div className="space-y-3 relative z-10">
                    {item.tag && (
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          style={{
                            backgroundColor: `${item.accentColor}12`,
                            color: item.accentColor,
                            borderColor: `${item.accentColor}25`,
                          }}
                          className="font-mono text-[10px] xl:text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold border truncate"
                        >
                          {item.tag}
                        </span>
                      </div>
                    )}

                    <h3 className="font-display font-extrabold text-slate-900 text-xl xl:text-[21px] leading-[1.2] tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-slate-700 text-[15px] leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom: Hover to flip prompt */}
                  <div className="relative z-10 pt-3 mt-4 border-t border-slate-100 flex items-center justify-between gap-1">
                    <span
                      style={{ color: item.accentColor }}
                      className="text-xs font-mono font-bold"
                    >
                      <span className="hidden sm:inline">Hover to flip</span>
                      <span className="sm:hidden">Tap to flip</span>
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 shrink-0">
                      Details ↻
                    </span>
                  </div>
                </div>

                {/* ================= CARD BACK FACE (FLIPPED 180 DEG) ================= */}
                <div
                  style={{
                    borderTopColor: item.accentColor,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="[grid-area:1/1] w-full h-full p-5 xl:p-5 rounded-[22px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-xs text-left"
                >
                  {/* Top Content Wrapper (Header + Scope + Tools, zero scrollbars) */}
                  <div className="space-y-2.5">
                    {/* Header with Standards & Title */}
                    <div className="space-y-1 pb-2 border-b border-slate-100">
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          style={{ color: item.accentColor }}
                          className="font-mono text-[10px] xl:text-[11px] uppercase tracking-wider font-bold leading-tight"
                        >
                          {item.standards ?? 'AISC · CISC'}
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-slate-900 text-base xl:text-[17px] leading-snug">
                        {item.title}
                      </h4>
                    </div>

                    {/* Full Engineering Scope & Deliverables */}
                    {item.detailedScope && item.detailedScope.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] xl:text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
                          Core Capabilities
                        </span>
                        <ul className="space-y-1.5">
                          {item.detailedScope.map((scope, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2 text-[12.5px] xl:text-[13px] text-slate-700 leading-snug font-medium">
                              <span
                                style={{ backgroundColor: item.accentColor }}
                                className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                              />
                              <span>{scope}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.software && (
                      <div className="pt-1.5 border-t border-slate-100">
                        <span className="text-[10.5px] xl:text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block leading-snug">
                          Tools: <span className="text-slate-700 font-semibold">{item.software}</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bottom: Direct Action CTA */}
                  <div className="pt-2 border-t border-slate-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onAction) onAction(item.title);
                      }}
                      style={{ backgroundColor: item.accentColor }}
                      className="w-full py-2.5 px-3 rounded-xl text-white font-bold text-xs xl:text-[12.5px] shadow-xs hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-1.5 cursor-pointer leading-tight text-center"
                    >
                      <span>Discuss {item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Single Unified Action Button Below All Cards - Visible and Neat */}
      {onAction && (
        <ScrollReveal delay={0.12} className="mt-6 sm:mt-8 flex justify-center">
          <button
            onClick={() => onAction()}
            className="btn btn-accent px-8 sm:px-9 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-md hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </ScrollReveal>
      )}
    </div>
  );
};
