import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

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

const DEFAULT_ROTATIONS = [-4, 2, -1.5, 2.5, -3];

export const FramerCardDeck: React.FC<FramerCardDeckProps> = ({
  items,
  onAction,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [flippedCardId, setFlippedCardId] = useState<string | number | null>(null);

  const toggleFlip = (id: string | number) => {
    setFlippedCardId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full overflow-visible flex flex-col items-center justify-center select-none">
      {/* Desktop / Tablet: 3D Flip Card Deck */}
      <div
        className="hidden md:flex relative items-stretch justify-center w-full max-w-[1260px] min-h-[420px] py-6 px-2 overflow-visible"
        style={{ perspective: 1400 }}
      >
        {items.map((item, idx) => {
          const isFlipped = flippedCardId === item.id;
          const isHovered = hoveredIdx === idx && !isFlipped;
          const rotation = DEFAULT_ROTATIONS[idx % DEFAULT_ROTATIONS.length];
          const marginLeft = idx === 0 ? '0px' : '-75px';

          return (
            <motion.div
              key={item.id}
              tabIndex={0}
              role="button"
              aria-label={`${item.title} - Click to flip card and view full details`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => toggleFlip(item.id)}
              style={{
                marginLeft: marginLeft,
                zIndex: isFlipped ? 50 : isHovered ? 40 : idx + 1,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                y: isFlipped ? -28 : isHovered ? -16 : 0,
                scale: isFlipped ? 1.07 : isHovered ? 1.04 : 1,
                rotate: isFlipped ? 0 : isHovered ? 0 : rotation,
                rotateY: isFlipped ? 180 : 0,
                boxShadow: isFlipped
                  ? '0 30px 60px -12px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(15, 23, 42, 0.08)'
                  : isHovered
                  ? '0 20px 40px -10px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.06)'
                  : '0 8px 24px -6px rgba(15, 23, 42, 0.10), 0 0 0 1px rgba(15, 23, 42, 0.05)',
              }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-[305px] sm:w-[315px] md:w-[325px] h-[375px] rounded-[24px] cursor-pointer outline-none shrink-0"
            >
              {/* ================= CARD FRONT FACE ================= */}
              <div
                style={{
                  borderTopColor: item.accentColor,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="absolute inset-0 w-full h-full p-6 rounded-[24px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-xs overflow-hidden text-left"
              >
                {/* Top: Number & Tag */}
                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        backgroundColor: `${item.accentColor}18`,
                        color: item.accentColor,
                        borderColor: `${item.accentColor}35`,
                      }}
                      className="font-mono text-xs font-bold px-3 py-1 rounded-md border"
                    >
                      {item.num}
                    </span>
                    {item.tag && (
                      <span
                        style={{
                          backgroundColor: `${item.accentColor}12`,
                          color: item.accentColor,
                          borderColor: `${item.accentColor}25`,
                        }}
                        className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold border"
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-extrabold text-slate-900 text-[20px] sm:text-[21px] leading-[1.2] tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-slate-700 text-[13px] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom: Click to flip prompt */}
                <div className="relative z-10 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span
                    style={{ color: item.accentColor }}
                    className="text-xs font-mono font-bold inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>Click to flip card</span>
                    <RotateCcw className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">
                    Full Details ↻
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
                className="absolute inset-0 w-full h-full p-5 rounded-[24px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-xs overflow-hidden text-left"
              >
                {/* Header with Title & Flip-Back Button */}
                <div className="space-y-2 pb-2.5 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: item.accentColor }}
                      className="font-mono text-[10px] uppercase tracking-wider font-bold"
                    >
                      {item.standards ?? 'AISC · CISC'}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlip(item.id);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-slate-500 hover:text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Flip back</span>
                    </button>
                  </div>
                  <h4 className="font-display font-extrabold text-slate-900 text-[17px] leading-tight line-clamp-1">
                    {item.title}
                  </h4>
                </div>

                {/* Middle: Full Engineering Scope & Deliverables */}
                <div className="my-1 space-y-2 flex-grow overflow-y-auto no-scrollbar py-1">
                  {item.detailedScope && item.detailedScope.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
                        Core Capabilities
                      </span>
                      <ul className="space-y-1">
                        {item.detailedScope.map((scope, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5 text-[11.5px] text-slate-700 leading-snug font-medium">
                            <CheckCircle2
                              style={{ color: item.accentColor }}
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            />
                            <span>{scope}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.software && (
                    <div className="pt-1.5 border-t border-slate-100">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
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
                    className="w-full py-2.5 px-3 rounded-xl text-white font-bold text-xs shadow-xs hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Discuss {item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Screen: Horizontal Swipeable 3D Flip Cards */}
      <div
        className="md:hidden w-full overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-4 px-4 py-4"
        style={{ perspective: 1200 }}
      >
        {items.map((item) => {
          const isFlipped = flippedCardId === item.id;

          return (
            <motion.div
              key={item.id}
              onClick={() => toggleFlip(item.id)}
              style={{
                transformStyle: 'preserve-3d',
              }}
              animate={{
                rotateY: isFlipped ? 180 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="snap-center shrink-0 w-[295px] h-[375px] rounded-[24px] relative cursor-pointer"
            >
              {/* Mobile Front */}
              <div
                style={{
                  borderTopColor: item.accentColor,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="absolute inset-0 w-full h-full p-6 rounded-[24px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-md text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        backgroundColor: `${item.accentColor}18`,
                        color: item.accentColor,
                        borderColor: `${item.accentColor}35`,
                      }}
                      className="font-mono text-xs font-bold px-3 py-1 rounded-md border"
                    >
                      {item.num}
                    </span>
                    {item.tag && (
                      <span
                        style={{
                          backgroundColor: `${item.accentColor}12`,
                          color: item.accentColor,
                          borderColor: `${item.accentColor}25`,
                        }}
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold border"
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-700 text-xs leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold" style={{ color: item.accentColor }}>
                  <span>Tap to flip card ↻</span>
                  <RotateCcw className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Mobile Back */}
              <div
                style={{
                  borderTopColor: item.accentColor,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 w-full h-full p-5 rounded-[24px] bg-white border border-slate-200 border-t-[5px] flex flex-col justify-between shadow-md text-left"
              >
                <div className="pb-2 border-b border-slate-100 flex items-center justify-between">
                  <h4 className="font-display font-bold text-slate-900 text-sm line-clamp-1">
                    {item.title}
                  </h4>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    ↩ Tap
                  </span>
                </div>

                <div className="my-1 space-y-1.5 flex-grow overflow-y-auto py-1">
                  <ul className="space-y-1">
                    {item.detailedScope?.map((scope, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug">
                        <CheckCircle2 style={{ color: item.accentColor }} className="w-3 h-3 shrink-0 mt-0.5" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onAction) onAction(item.title);
                    }}
                    style={{ backgroundColor: item.accentColor }}
                    className="w-full py-2 px-3 rounded-xl text-white font-bold text-xs"
                  >
                    Enquire Now →
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Single Unified Action Button Below All Cards - Visible and Neat */}
      {onAction && (
        <div className="mt-5 sm:mt-6 flex justify-center">
          <button
            onClick={() => onAction()}
            className="btn btn-accent px-8 sm:px-9 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-md hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
