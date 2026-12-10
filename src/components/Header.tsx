import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEnquire: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenEnquire }) => {
  const { config } = useSiteConfig();
  const { chrome, phoneUi } = config;
  const telHref = `tel:${chrome.phone.replace(/[^+\d]/g, '')}`;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const navNotes: Record<string, string> = {
    home: 'Global Detailing HQ',
    about: 'Company & Vision',
    services: 'AISC / CISC Detailing',
    projects: '1200+ Executed Builds',
    drawings: 'Sample Shop Packages',
    team: 'Leadership & Engineers',
    careers: 'Open Engineering Roles',
    contact: 'Direct Project Inquiry',
  };

  const navItems = chrome.navItems
    .filter((n) => n.visible)
    .map((n) => ({ id: n.id, label: n.label, note: navNotes[n.id] ?? '' }));

  return (
    <>
      <div
        data-edit-section="chrome"
        data-edit-group="chrome-topbar"
        data-edit-label="Header Logos, Nav Tabs & Enquire Button"
        data-edit-field="Header Brand Logo, AISC/NISD Badges, Navigation Tabs, Enquire Button Label"
        className={`w-full transition-all duration-300 border-b border-[#929da7]/35 bg-[#fdfdfe]/95 backdrop-blur-xl ${isScrolled ? 'py-2.5 sm:py-3 shadow-[0_6px_30px_rgba(0,0,0,0.08)]' : 'py-3 sm:py-3.5'
          }`}
      >
        <div className="w-full max-w-[112rem] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">

          {/* Brand Logo / Identity + Certified Badges (AISC First, then NISD) */}
          <div
            className="flex items-center gap-1.5 min-[400px]:gap-2 sm:gap-3.5 cursor-pointer select-none shrink-0"
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
          >
            <img
              src={chrome.headerLogo}
              alt="3Axial Steel Detailing"
              fetchPriority="high"
              decoding="async"
              className="h-6 min-[360px]:h-7.5 min-[420px]:h-9 sm:h-11 lg:h-10 xl:h-13 2xl:h-16 w-auto object-contain transition-all"
            />
            {phoneUi.phoneHeaderMode !== 'minimal' && (
              <>
                <div className="h-5 sm:h-9 w-px bg-[#929da7]/40 shrink-0" />
                <img
                  src={chrome.aiscBadge}
                  alt="American Institute of Steel Construction"
                  title="AISC Member"
                  decoding="async"
                  className={`${phoneUi.phoneHeaderMode === 'compact' ? 'hidden sm:block' : 'block'} h-6 min-[360px]:h-7 min-[420px]:h-8.5 sm:h-10 lg:h-9 xl:h-12 2xl:h-14 w-auto object-contain shrink-0 hover:scale-105 transition-transform`}
                />
                <div className={`${phoneUi.phoneHeaderMode === 'compact' ? 'hidden sm:block' : 'block'} h-5 sm:h-9 w-px bg-[#929da7]/40 shrink-0`} />
                <img
                  src={chrome.nisdBadge}
                  alt="National Institute of Steel Detailing"
                  title="NISD Member"
                  decoding="async"
                  className={`${phoneUi.phoneHeaderMode === 'compact' ? 'hidden sm:block' : 'block'} h-6 min-[360px]:h-7 min-[420px]:h-8.5 sm:h-10 lg:h-9 xl:h-12 2xl:h-14 w-auto object-contain shrink-0 hover:scale-105 transition-transform`}
                />
              </>
            )}
          </div>

          {/* Desktop Navigation (Fits cleanly from 1024px small laptops up to 4K TVs with FULL CAPS labels) */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-0 xl:gap-0.5 2xl:gap-1.5">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-1.5 xl:px-2.5 2xl:px-3.5 py-2 text-[11px] xl:text-[13px] 2xl:text-[15px] font-sans font-semibold transition-colors duration-200 tracking-wide whitespace-nowrap ${isActive ? 'text-[#0099ff]' : 'text-slate-800 hover:text-[#0099ff]'
                    }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f47106]"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={telHref}
              className="hidden 2xl:inline-flex items-center px-3.5 2xl:px-4 py-2 2xl:py-2.5 rounded-full text-xs 2xl:text-sm font-mono font-semibold text-slate-800 bg-white border border-[#929da7]/45 hover:border-[#0099ff] hover:text-[#0099ff] transition-colors shadow-xs whitespace-nowrap"
              title="Call Senior Estimation Desk"
            >
              <span>{chrome.phone}</span>
            </a>

            <button
              onClick={onOpenEnquire}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 min-[380px]:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] min-[380px]:text-xs sm:text-sm font-sans font-bold tracking-wide text-white bg-[#f47106] hover:bg-[#dc6000] transition-all shadow-sm active:scale-[0.98] whitespace-nowrap"
            >
              <span>{chrome.enquireButtonLabel}</span>
              <ArrowUpRight className="w-3 h-3 min-[380px]:w-3.5 min-[380px]:h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Mobile Menu Hamburger (< lg) */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#929da7]/40 bg-white text-slate-800 transition-colors hover:border-[#0099ff]"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[2.5px] w-5 bg-slate-900 transition-all duration-300 ${mobileMenuOpen ? 'top-1/2 rotate-45' : 'top-0'
                    }`}
                />
                <span
                  className={`absolute left-0 h-[2.5px] w-5 bg-slate-900 transition-all duration-300 ${mobileMenuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'
                    }`}
                />
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{ maxHeight: 'calc(100dvh - var(--header-offset, 96px))' }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#fdfdfe] border-b border-[#929da7]/35 shadow-2xl z-40 p-5 sm:p-6 overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-2">
              {navItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-2xl text-left text-base font-medium transition-colors ${isActive ? 'bg-[#0099ff]/10 text-[#0099ff] font-bold' : 'text-slate-800 hover:bg-slate-50'
                      }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-mono text-slate-400">{item.note}</span>
                  </button>
                );
              })}

              {/* Mobile Language Selector */}
              <div className="pt-2">
                <LanguageSelector variant="mobile" />
              </div>

              <div className="pt-4 border-t border-[#929da7]/25 mt-2 flex flex-col gap-3">
                <a
                  href={telHref}
                  className="flex items-center justify-center py-3.5 rounded-full text-sm font-mono font-semibold text-slate-800 bg-slate-50 border border-[#929da7]/40"
                >
                  <span>{chrome.phone}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquire();
                  }}
                  className="btn btn-primary w-full py-4 text-base font-bold"
                >
                  <span>Request Detailing Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
