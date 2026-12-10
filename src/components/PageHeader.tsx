import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge: string;
  currentTab: string;
  onNavigateHome: () => void;
  compact?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  badge,
  currentTab,
  onNavigateHome,
  compact = false,
}) => {
  return (
    <div
      className={`relative bg-[#f8fafc] border-b border-[#cbd5e1] overflow-hidden ${
        compact ? 'py-3 sm:py-5' : 'py-6 sm:py-10'
      }`}
    >
      <div className="shell relative z-10">
        {/* Breadcrumb Trail */}
        <ScrollReveal delay={0} y={24} className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-3">
          <button 
            onClick={onNavigateHome}
            className="hover:text-[#0099ff] transition-colors underline-offset-2 hover:underline font-medium"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="px-2.5 py-0.5 rounded-full bg-[#0099ff]/10 text-[#0099ff] border border-[#0099ff]/20 text-[11px] font-mono font-semibold">
            {currentTab}
          </span>
        </ScrollReveal>

        {/* Page Overline Chip */}
        <ScrollReveal delay={0.05} y={28} className="mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-[#f47106] bg-white border border-[#f47106]/30 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f47106]" />
            {badge}
          </span>
        </ScrollReveal>

        {/* Page Title */}
        <ScrollReveal delay={0.1} y={36}>
          {(() => {
            const hasDoubleExclamation = title.endsWith('!!');
            const cleanTitle = hasDoubleExclamation
              ? title.slice(0, -2)
              : title.endsWith('.')
              ? title.slice(0, -1)
              : title;
            const punctuation = hasDoubleExclamation ? '!!' : '.';
            return (
              <h1 className="display-md text-slate-900 font-bold">
                {cleanTitle}<span className="text-[#0099ff]">{punctuation}</span>
              </h1>
            );
          })()}
        </ScrollReveal>

        {/* Subtitle */}
        {subtitle && (
          <ScrollReveal delay={0.15} y={32}>
            <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-3 font-normal leading-relaxed">
              {subtitle}
            </p>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
};
