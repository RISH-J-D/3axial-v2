import React from 'react';
import { LanguageSelector } from './LanguageSelector';

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-[#0f172a] text-slate-200 text-[11px] sm:text-xs font-mono border-b border-slate-800 py-2 transition-all">
      <div className="w-full max-w-[112rem] mx-auto px-3 sm:px-6 lg:px-8 flex justify-between items-center gap-3 sm:gap-4">
        {/* Left: Contact Info */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <a
            href="tel:+16506956923"
            className="text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            +1 (650) 695-6923
          </a>
          <a
            href="mailto:info@3axialsteeldetail.com"
            className="hidden sm:inline-block text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            info@3axialsteeldetail.com
          </a>
        </div>

        {/* Right: Partner Credentials & Language */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden xl:flex items-center gap-3 text-slate-300 text-xs tracking-wider uppercase font-semibold">
            <span className="text-emerald-400">PE/SE Stamped Connection Design</span>
            <span className="text-slate-600">·</span>
            <span className="text-[#0099ff]">3-Tier Zero-Rework QA/QC</span>
            <span className="text-slate-600">·</span>
            <span>AISC &amp; CISC Compliant</span>
          </div>

          <span className="hidden md:inline-block xl:hidden text-slate-300 text-[11px] tracking-wider uppercase font-semibold">
            AISC &amp; CISC Compliant
          </span>

          <div className="h-4 w-px bg-slate-700 hidden md:block" />

          {/* Language Translation Selector (135+ Languages) */}
          <LanguageSelector variant="topbar" />
        </div>
      </div>
    </div>
  );
};
