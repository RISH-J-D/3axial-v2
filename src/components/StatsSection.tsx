import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface StatsSectionProps {
  flush?: boolean;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ flush = false }) => {
  const { config } = useSiteConfig();
  const stats = config.about.stats ?? [];

  if (stats.length === 0) return null;

  const grid = (
    <div
      data-edit-section="about"
      data-edit-group="about-stats"
      data-edit-label="About Capability Stats Bar"
      data-edit-field="Edit About KPI Stat Cards (Single Line on Desktop)"
      className="ag-grid ag-gap-md sm:ag-cols-2 lg:ag-cols-4"
    >
      {stats.map((item, index) => {
        const accent = item.color ?? (index % 2 === 0 ? '#0099ff' : '#f47106');
        return (
          <ScrollReveal
            key={item.id}
            delay={index * 0.12}
            data-drag-list="about.stats"
            data-drag-index={index}
            data-drag-label={item.label}
            style={{ borderTopColor: accent }}
            className="cms-card bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-6 sm:p-7 shadow-xs hover:border-[#0099ff] transition-all border-t-4"
          >
            <div className="mb-2">
              <span
                style={{ color: accent }}
                className="display-sm text-2xl xl:text-[28px] font-display font-medium tracking-tight leading-tight block"
              >
                {item.value}
              </span>
            </div>
            <h3 className="font-display font-medium text-slate-900 text-base mb-1">
              {item.label}
            </h3>
            {item.description && (
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>
            )}
          </ScrollReveal>
        );
      })}
    </div>
  );

  if (flush) return grid;

  return (
    <div className="py-8 sm:py-10 border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">
        {grid}
      </div>
    </div>
  );
};
