import React from 'react';
import { Phone, Mail, Award, ShieldCheck } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-[#0f172a] text-slate-200 text-[11px] sm:text-xs font-mono border-b border-slate-800 py-2 transition-all">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
        {/* Left: Contact Info */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <a
            href="tel:+16506956923"
            className="flex items-center gap-1.5 sm:gap-2 text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#f47106]" />
            <span>+1 (650) 695-6923</span>
          </a>
          <a
            href="mailto:info@3axialsteeldetail.com"
            className="hidden sm:flex items-center gap-2 text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#0099ff]" />
            <span>info@3axialsteeldetail.com</span>
          </a>
        </div>

        {/* Right: Partner Credentials & Language */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden lg:flex items-center gap-3 text-slate-300 text-xs tracking-wider uppercase font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>PE/SE Stamped Connection Design</span>
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-[#0099ff]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0099ff]" />
              <span>3-Tier Zero-Rework QA/QC</span>
            </span>
            <span className="text-slate-600">·</span>
            <span>AISC &amp; CISC Compliant</span>
          </div>

          <div className="h-4 w-px bg-slate-700 hidden lg:block" />

          {/* Language Translation Selector (135+ Languages) */}
          <LanguageSelector variant="topbar" />
        </div>
      </div>
    </div>
  );
};
