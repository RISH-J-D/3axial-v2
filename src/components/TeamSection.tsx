import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

export const TeamSection: React.FC = () => {
  const { config } = useSiteConfig();
  const { team } = config;

  return (
    <div
      data-edit-section="team"
      data-edit-group="team-members"
      data-edit-label="Leadership & Team Member Cards"
      data-edit-field="Add / Edit / Delete Team Members & Upload Portrait Photos"
      className="section border-b border-[#929da7]/35 bg-transparent"
    >
      <div className="shell">

        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <p className="eyebrow mb-2">
              {team.sectionEyebrow}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display-md">
              {team.sectionHeading}<span className="dot">.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede text-sm mt-3">
              {team.sectionSubtitle}
            </p>
          </ScrollReveal>
        </div>

        {(() => {
          const members = team.members;
          if (members.length === 0) return null;
          const [lead, ...others] = members;

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Featured Card: Largest Spotlight */}
              <ScrollReveal
                key={lead.id}
                delay={0}
                data-drag-list="team.members"
                data-drag-index={0}
                data-drag-label={lead.name}
                className={`${
                  others.length > 0 ? 'lg:col-span-4' : 'lg:col-span-12 max-w-md mx-auto w-full'
                } cms-card group relative rounded-2xl p-[2.5px] bg-gradient-to-br from-[#f47106] via-[#0099ff]/80 to-[#0099ff] shadow-[0_20px_50px_-18px_rgba(15,23,42,0.35)] hover:shadow-[0_26px_60px_-16px_rgba(0,153,255,0.4)] hover:-translate-y-1 transition-all duration-300 flex`}
              >
                <div className="relative w-full h-full min-h-[380px] lg:min-h-full rounded-[14px] overflow-hidden bg-[#fdfdfe] flex flex-col justify-end">
                  <img
                    src={lead.image}
                    alt={lead.name}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Soft, subtle light fade from bottom to just above the name */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/95 via-white/70 to-transparent" />

                  <div className="relative z-10 px-6 pb-5 pt-6 text-left">
                    <div className="w-10 h-0.5 rounded-full bg-gradient-to-r from-[#f47106] to-[#0099ff] mb-2 group-hover:w-16 transition-all duration-300" />
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-wide leading-tight mb-1">
                      {lead.name}
                    </h3>
                    <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#f47106]">
                      {lead.role}
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Side Grid: Adaptive Centered Cards so odd trailing members center seamlessly */}
              {others.length > 0 && (
                <div className="lg:col-span-8 ag-grid ag-user-cols ag-gap-md sm:ag-cols-2 lg:ag-cols-3 items-stretch">
                  {others.map((member, idx) => {
                    const isOrangeFirst = idx % 2 === 0;
                    return (
                      <ScrollReveal
                        key={member.id}
                        delay={((idx + 1) % 4) * 0.06}
                        data-drag-list="team.members"
                        data-drag-index={idx + 1}
                        data-drag-label={member.name}
                        className={`cms-card group relative aspect-square rounded-2xl p-[2.5px] shadow-[0_14px_35px_-16px_rgba(15,23,42,0.28)] hover:shadow-[0_20px_45px_-14px_rgba(0,153,255,0.32)] hover:-translate-y-1 transition-all duration-300 ${
                          isOrangeFirst
                            ? 'bg-gradient-to-br from-[#f47106] via-[#f47106]/45 to-[#0099ff]'
                            : 'bg-gradient-to-br from-[#0099ff] via-[#0099ff]/45 to-[#f47106]'
                        }`}
                      >
                        <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-[#fdfdfe] flex flex-col justify-end">
                          <img
                            src={member.image}
                            alt={member.name}
                            width={480}
                            height={480}
                            loading={idx < 3 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                          {/* Soft, subtle light fade from bottom to just above the name */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-white/95 via-white/70 to-transparent" />

                          <div className="relative z-10 px-4 pb-3.5 pt-4 text-left">
                            <div
                              className={`w-7 h-0.5 rounded-full mb-1.5 group-hover:w-12 transition-all duration-300 ${
                                isOrangeFirst
                                  ? 'bg-gradient-to-r from-[#f47106] to-[#0099ff]'
                                  : 'bg-gradient-to-r from-[#0099ff] to-[#f47106]'
                              }`}
                            />
                            <h3 className="font-display font-bold text-xs sm:text-[13.5px] text-slate-900 leading-snug mb-0.5">
                              {member.name}
                            </h3>
                            <span
                              className={`block text-[9.5px] font-mono font-bold uppercase tracking-[0.1em] leading-snug ${
                                isOrangeFirst ? 'text-[#0099ff]' : 'text-[#f47106]'
                              }`}
                            >
                              {member.role}
                            </span>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

      </div>
    </div>
  );
};
