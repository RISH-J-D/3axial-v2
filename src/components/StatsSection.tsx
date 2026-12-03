import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface StatsSectionProps {
  flush?: boolean;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ flush = false }) => {
  const stats = [
    {
      number: 'PE / SE',
      label: 'Licensed Connection Design',
      desc: 'AISC 360/341 stamped calculation books across 50 US States and Canada'
    },
    {
      number: 'High accurate',
      label: 'Shop Floor Rework (QA/QC)',
      desc: 'Strict 3-tier internal checking protocol guarantees high accuracy'
    },
    {
      number: '1200+',
      label: 'Delivered Projects',
      desc: 'Commercial towers, industrial plants, stadiums & complex infrastructure'
    },
    {
      number: '100%',
      label: 'AISC & CISC Code Rigor',
      desc: 'Clash-free Tekla 3D BIM models with automated DSTV/NC1 CNC data'
    }
  ];

  const grid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((item, index) => (
        <ScrollReveal
          key={index}
          delay={index * 0.12}
          className={`bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-6 sm:p-7 shadow-xs hover:border-[#0099ff] transition-all border-t-4 ${
            index % 2 === 0 ? 'border-t-[#0099ff]' : 'border-t-[#f47106]'
          }`}
        >
          <div className="mb-2">
            <span className={`display-sm text-2xl xl:text-3xl font-display font-medium tracking-tight leading-tight block ${
              index % 2 === 0 ? 'text-[#0099ff]' : 'text-[#f47106]'
            }`}>
              {item.number}
            </span>
          </div>
          <h3 className="font-display font-medium text-slate-900 text-base mb-1">
            {item.label}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {item.desc}
          </p>
        </ScrollReveal>
      ))}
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
