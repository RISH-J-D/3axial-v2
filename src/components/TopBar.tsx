import React from 'react';
import { LanguageSelector } from './LanguageSelector';
import { useSiteConfig } from '../cms/SiteConfigContext';

export const TopBar: React.FC = () => {
  const { config } = useSiteConfig();
  const { chrome } = config;
  const telHref = `tel:${chrome.phone.replace(/[^+\d]/g, '')}`;

  return (
    <div
      data-edit-section="chrome"
      data-edit-group="chrome-topbar"
      data-edit-label="Top Bar Phone, Email & Badges"
      data-edit-field="Direct Phone, Email Address, TopBar Credential Strip Badges"
      className="w-full bg-[#0f172a] text-slate-200 text-[11px] sm:text-xs font-mono border-b border-slate-800 py-2 transition-all"
    >
      <div className="w-full max-w-[112rem] mx-auto px-3 sm:px-6 lg:px-8 flex justify-between items-center gap-3 sm:gap-4">
        {/* Left: Contact Info */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <a
            href={telHref}
            className="text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            {chrome.phone}
          </a>
          <a
            href={`mailto:${chrome.email}`}
            className="hidden sm:inline-block text-slate-300 hover:text-[#0099ff] transition-colors"
          >
            {chrome.email}
          </a>
        </div>

        {/* Right: Partner Credentials & Language */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {chrome.topBarBadges.length > 0 && (
            <div className="hidden xl:flex items-center gap-3 text-slate-300 text-xs tracking-wider uppercase font-semibold">
              {chrome.topBarBadges.map((badge, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="text-slate-600">·</span>}
                  <span className={i === 0 ? 'text-emerald-400' : i === 1 ? 'text-[#0099ff]' : ''}>
                    {badge}
                  </span>
                </React.Fragment>
              ))}
            </div>
          )}

          <span className="hidden md:inline-block xl:hidden text-slate-300 text-[11px] tracking-wider uppercase font-semibold">
            {chrome.topBarBadges[chrome.topBarBadges.length - 1] ?? 'AISC & CISC Compliant'}
          </span>

          <div className="h-4 w-px bg-slate-700 hidden md:block" />

          {/* Language Translation Selector (135+ Languages) */}
          <LanguageSelector variant="topbar" />
        </div>
      </div>
    </div>
  );
};
