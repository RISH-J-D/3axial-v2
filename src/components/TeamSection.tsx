import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';
import type { TeamMember } from '../types';

const ResolvedPortrait: React.FC<{
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}> = ({ src, alt, eager = false, className = '' }) => {
  const resolved = useResolvedMediaUrl(src);
  return (
    <img
      src={resolved || src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
};

function chunkMembers<T>(list: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

const SPRING_TRANSITION = {
  duration: 0.44,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const TeamSection: React.FC = () => {
  const { config } = useSiteConfig();
  const { team } = config;
  const [activeId, setActiveId] = useState<string | null>(null);
  const lastPointerType = useRef<string>('mouse');

  const members = team.members;
  if (members.length === 0) return null;

  const [lead, ...others] = members;
  const otherRows = chunkMembers(others, 3);
  const isLeadActive = activeId === lead.id;
  const isOtherActive = activeId !== null && activeId !== lead.id;

  const renderLeadCard = (item: TeamMember) => {
    const active = activeId === item.id;
    const compactBecauseSiblingHovered = isOtherActive;

    return (
      <motion.div
        layout
        transition={SPRING_TRANSITION}
        key={item.id}
        data-drag-list="team.members"
        data-drag-index={0}
        data-drag-label={item.name}
        onPointerEnter={(e) => {
          lastPointerType.current = e.pointerType;
          if (e.pointerType === 'mouse') setActiveId(item.id);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            setActiveId((prev) => (prev === item.id ? null : prev));
          }
        }}
        onPointerDown={(e) => {
          lastPointerType.current = e.pointerType;
        }}
        onClick={() => {
          if (lastPointerType.current !== 'mouse') {
            setActiveId((prev) => (prev === item.id ? null : item.id));
          }
        }}
        onFocus={() => setActiveId(item.id)}
        onBlur={() => setActiveId((prev) => (prev === item.id ? null : prev))}
        tabIndex={0}
        style={{
          flexGrow: others.length === 0 ? 1 : active ? 1.85 : compactBecauseSiblingHovered ? 0.92 : 1.15,
          flexBasis: 0,
        }}
        className={`${
          others.length > 0 ? 'w-full lg:min-w-0' : 'max-w-xl mx-auto w-full'
        } cms-card group relative rounded-2xl p-[2.5px] bg-gradient-to-br from-[#f47106] via-[#0099ff]/80 to-[#0099ff] shadow-[0_20px_50px_-18px_rgba(15,23,42,0.35)] hover:shadow-[0_26px_60px_-16px_rgba(0,153,255,0.4)] transition-[flex-grow,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff]`}
      >
        <div
          className={`relative w-full h-full min-h-[380px] lg:min-h-[540px] rounded-[14px] overflow-hidden bg-[#fdfdfe] flex flex-col ${
            active ? 'lg:flex-row' : ''
          }`}
        >
          {/* Portrait Image Container (adapts smoothly when bio opens beside it) */}
          <div
            className={`relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active
                ? 'h-[320px] sm:h-[360px] lg:h-full lg:w-[50%] shrink-0'
                : 'w-full h-full flex-1'
            }`}
          >
            <ResolvedPortrait
              src={item.image}
              alt={item.name}
              eager
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            {!active && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white/95 via-white/75 to-transparent" />
            )}

            {/* Resting Name + Role Overlay when not expanded on desktop */}
            {!active && (
              <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-5 pt-6 text-left">
                <div className="w-10 h-0.5 rounded-full bg-gradient-to-r from-[#f47106] to-[#0099ff] mb-2 transition-all duration-300" />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-wide leading-tight mb-1">
                  {item.name}
                </h3>
                <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#f47106]">
                  {item.role}
                </span>
              </div>
            )}
          </div>

          {/* Hover-Revealed Bio Panel */}
          <AnimatePresence>
            {active && (
              <motion.div
                key="lead-bio"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 bg-white p-5 sm:p-6 lg:p-7 flex flex-col justify-center text-left border-t lg:border-t-0 lg:border-l border-slate-100"
              >
                <div className="w-12 h-0.5 rounded-full bg-gradient-to-r from-[#f47106] to-[#0099ff] mb-3" />
                <h3 className="font-display font-bold text-2xl sm:text-3xl xl:text-[32px] text-slate-900 tracking-wide leading-tight mb-1.5">
                  {item.name}
                </h3>
                <span className="inline-block text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.14em] text-[#f47106] mb-4">
                  {item.role}
                </span>
                {item.description && (
                  <p className="text-slate-700 text-base sm:text-[17px] xl:text-lg leading-relaxed font-normal">
                    {item.description}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  };

  return (
    <div
      data-edit-section="team"
      data-edit-group="team-members"
      data-edit-label="Leadership & Team Member Cards"
      data-edit-field="Add / Edit / Delete Team Members, Descriptions & Photos"
      className="section border-b border-[#929da7]/35 bg-transparent"
    >
      <div className="shell">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <p className="eyebrow mb-2">{team.sectionEyebrow}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display-md">
              {team.sectionHeading}<span className="dot">.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede text-sm mt-3">{team.sectionSubtitle}</p>
          </ScrollReveal>
        </div>

        {/* Adaptive Split Container: Left Lead Spotlight + Right Adaptive Flex Rows */}
        <motion.div
          layout
          transition={SPRING_TRANSITION}
          className="flex flex-col lg:flex-row gap-5 sm:gap-6 items-stretch"
        >
          {/* Left Featured Lead */}
          {renderLeadCard(lead)}

          {/* Right Side Rows (Flex-based so hovered card expands smoothly while siblings shift & resize around it) */}
          {others.length > 0 && (
            <motion.div
              layout
              transition={SPRING_TRANSITION}
              style={{
                flexGrow: isLeadActive ? 1.65 : isOtherActive ? 2.4 : 2.15,
                flexBasis: 0,
              }}
              className="flex flex-col gap-5 sm:gap-6 min-w-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {otherRows.map((row, rowIdx) => {
                const rowHasActive = row.some((m) => m.id === activeId);
                return (
                  <motion.div
                    layout
                    transition={SPRING_TRANSITION}
                    key={`row-${rowIdx}`}
                    className="flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row gap-5 sm:gap-6 flex-1 items-stretch"
                  >
                    {row.map((member, colIdx) => {
                      const globalIdx = rowIdx * 3 + colIdx;
                      const isOrangeFirst = globalIdx % 2 === 0;
                      const isHovered = activeId === member.id;
                      const isSiblingShrunk = rowHasActive && !isHovered;

                      return (
                        <motion.div
                          layout
                          transition={SPRING_TRANSITION}
                          key={member.id}
                          data-drag-list="team.members"
                          data-drag-index={globalIdx + 1}
                          data-drag-label={member.name}
                          onPointerEnter={(e) => {
                            lastPointerType.current = e.pointerType;
                            if (e.pointerType === 'mouse') setActiveId(member.id);
                          }}
                          onPointerLeave={(e) => {
                            if (e.pointerType === 'mouse') {
                              setActiveId((prev) => (prev === member.id ? null : prev));
                            }
                          }}
                          onPointerDown={(e) => {
                            lastPointerType.current = e.pointerType;
                          }}
                          onClick={() => {
                            if (lastPointerType.current !== 'mouse') {
                              setActiveId((prev) => (prev === member.id ? null : member.id));
                            }
                          }}
                          onFocus={() => setActiveId(member.id)}
                          onBlur={() => setActiveId((prev) => (prev === member.id ? null : prev))}
                          tabIndex={0}
                          style={{
                            flexGrow: isHovered ? 2.45 : isSiblingShrunk ? 0.78 : 1,
                            flexBasis: 0,
                          }}
                          className={`cms-card group relative rounded-2xl p-[2.5px] shadow-[0_14px_35px_-16px_rgba(15,23,42,0.28)] hover:shadow-[0_22px_48px_-14px_rgba(0,153,255,0.35)] transition-[flex-grow,box-shadow,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] ${
                            isSiblingShrunk ? 'lg:opacity-90' : 'opacity-100'
                          } ${
                            isOrangeFirst
                              ? 'bg-gradient-to-br from-[#f47106] via-[#f47106]/45 to-[#0099ff]'
                              : 'bg-gradient-to-br from-[#0099ff] via-[#0099ff]/45 to-[#f47106]'
                          }`}
                        >
                          <div
                            className={`relative w-full rounded-[14px] overflow-hidden bg-[#fdfdfe] flex flex-col ${
                              isHovered
                                ? 'min-h-[340px] lg:h-[290px] xl:h-[310px] lg:flex-row'
                                : 'h-[290px] sm:h-[280px] lg:h-[290px] xl:h-[310px]'
                            }`}
                          >
                            {/* Portrait Image */}
                            <div
                              className={`relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isHovered
                                  ? 'h-[210px] sm:h-[220px] lg:h-full lg:w-[44%] shrink-0'
                                  : 'w-full h-full flex-1'
                              }`}
                            >
                              <ResolvedPortrait
                                src={member.image}
                                alt={member.name}
                                eager={globalIdx < 3}
                                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />

                              {!isHovered && (
                                <>
                                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-white/95 via-white/70 to-transparent" />
                                  <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3.5 pt-4 text-left">
                                    <div
                                      className={`w-7 h-0.5 rounded-full mb-1.5 transition-all duration-300 ${
                                        isOrangeFirst
                                          ? 'bg-gradient-to-r from-[#f47106] to-[#0099ff]'
                                          : 'bg-gradient-to-r from-[#0099ff] to-[#f47106]'
                                      }`}
                                    />
                                    <h3
                                      className={`font-display font-bold text-slate-900 leading-snug mb-0.5 ${
                                        isSiblingShrunk
                                          ? 'text-xs sm:text-[13px]'
                                          : 'text-sm sm:text-[15px] lg:text-base'
                                      }`}
                                    >
                                      {member.name}
                                    </h3>
                                    <span
                                      className={`block font-mono font-bold uppercase tracking-[0.1em] leading-snug ${
                                        isSiblingShrunk ? 'text-[9.5px] sm:text-[10px]' : 'text-[10.5px] sm:text-[11.5px]'
                                      } ${
                                        isOrangeFirst ? 'text-[#0099ff]' : 'text-[#f47106]'
                                      }`}
                                    >
                                      {member.role}
                                    </span>
                                  </div>
                                </>
                              )}
                            </div>

                            {/* Description Bio Panel (Visible ONLY on hover / focus / mobile tap, disappears on hover out) */}
                            <AnimatePresence>
                              {isHovered && (
                                <motion.div
                                  key={`bio-${member.id}`}
                                  initial={{ opacity: 0, x: 14 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: 14 }}
                                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                  className="flex-1 bg-white p-4 sm:p-5 flex flex-col justify-center text-left border-t lg:border-t-0 lg:border-l border-slate-100 min-w-0"
                                >
                                  <div
                                    className={`w-8 h-0.5 rounded-full mb-2 ${
                                      isOrangeFirst
                                        ? 'bg-gradient-to-r from-[#f47106] to-[#0099ff]'
                                        : 'bg-gradient-to-r from-[#0099ff] to-[#f47106]'
                                    }`}
                                  />
                                  <h3 className="font-display font-bold text-lg sm:text-xl xl:text-[22px] text-slate-900 leading-snug mb-1">
                                    {member.name}
                                  </h3>
                                  <span
                                    className={`block text-xs sm:text-[13px] font-mono font-bold uppercase tracking-[0.12em] leading-snug mb-3 ${
                                      isOrangeFirst ? 'text-[#0099ff]' : 'text-[#f47106]'
                                    }`}
                                  >
                                    {member.role}
                                  </span>
                                  {member.description && (
                                    <p className="text-slate-700 text-sm sm:text-[15px] xl:text-base leading-relaxed font-normal">
                                      {member.description}
                                    </p>
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
