import React, { useState } from 'react';
import { HeroVideoBanner } from './HeroVideoBanner';
import { Backdrop } from './Backdrop';
import { GlobalDeliveryMap } from './GlobalDeliveryMap';
import { FramerCardDeck, type DeckCardItem } from './FramerCardDeck';
import { FocusReasonsDeck, type ReasonItem } from './FocusReasonsDeck';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { sanitizeHref } from '../cms/sanitize';
import { sendMailViaResend } from '../utils/mailService';
import type { HomeSectionKey } from '../cms/types';
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

const HOME_SECTION_LABELS: Record<HomeSectionKey, string> = {
  hero: 'Hero Video Banner',
  aboutOverview: 'About 3 Axial Overview',
  visionMission: 'Vision & Mission Cards',
  statsAndPillars: 'Key Numbers & Pillars',
  servicesDeck: 'What We Detail Deck',
  whyReasons: 'Why 3 Axial Focus Cards',
  softwarePartners: 'Licensed Software Logos',
  globalDelivery: 'Global Delivery Map',
  testimonials: 'Client Testimonials',
  enquireSection: 'Enquire & Locations',
  bottomCtaBanner: 'Bottom Scope CTA',
};

const DEFAULT_HOME_ORDER: HomeSectionKey[] = [
  'hero',
  'aboutOverview',
  'visionMission',
  'statsAndPillars',
  'servicesDeck',
  'whyReasons',
  'softwarePartners',
  'globalDelivery',
  'testimonials',
  'enquireSection',
  'bottomCtaBanner',
];

interface HomeSectionProps {
  onOpenEnquire: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenBrochure: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  onOpenEnquire,
  onNavigateTab,
  onOpenBrochure
}) => {
  const { config } = useSiteConfig();
  const { home, chrome, contact } = config;
  const telHref = `tel:${chrome.phone.replace(/[^+\d]/g, '')}`;
  // Form State for Inline Enquiry
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    scope: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSubmitting(true);
    const res = await sendMailViaResend({
      type: 'enquiry',
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      scope: formData.scope.trim(),
    });
    setFormSubmitting(false);

    if (!res.ok) {
      setFormError(res.error);
      return;
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', scope: '' });
      setFormSubmitted(false);
    }, 4500);
  };

  const handleDownloadBrochure = () => {
    onOpenBrochure();
  };

  const serviceDeckItems: DeckCardItem[] = home.serviceCards;
  const whyReasons: ReasonItem[] = home.whyReasons;
  const testimonials = home.testimonials;

  const sectionOrder: HomeSectionKey[] =
    Array.isArray(home.sectionOrder) && home.sectionOrder.length > 0
      ? [...home.sectionOrder, ...DEFAULT_HOME_ORDER.filter((k) => !home.sectionOrder.includes(k))]
      : DEFAULT_HOME_ORDER;

  const renderSection = (sectionKey: HomeSectionKey): React.ReactNode => {
    switch (sectionKey) {
      case 'hero':
        return home.showHero ? (
          <HeroVideoBanner
            onOpenEnquire={onOpenEnquire}
            onExploreProjects={() => onNavigateTab('projects')}
          />
        ) : null;

      case 'aboutOverview':
        return home.showAboutOverview ? (
      <section
        data-edit-section="home"
        data-edit-group="home-about-vision"
        data-edit-label="Home About Overview"
        data-edit-field="About Eyebrow, Heading, Lead Paragraphs & Button"
        className="pt-8 sm:pt-12 pb-0 bg-[#fdfdfe]/40 backdrop-blur-[1px]"
      >
        <div className="shell">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <ScrollReveal delay={0}>
              <p className="eyebrow">
                {home.aboutEyebrow}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <h2 className="display-lg text-slate-900">
                {home.aboutHeading}<span className="text-[#0099ff]">.</span>
              </h2>
            </ScrollReveal>

            <div className="space-y-6 max-w-4xl mx-auto text-slate-700 text-base sm:text-lg md:text-xl leading-relaxed text-left sm:text-center font-normal">
              <ScrollReveal delay={0.1}>
                <p>{home.aboutParagraph1}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <p>{home.aboutParagraph2}</p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.2} className="pt-4">
              <button
                onClick={() => onNavigateTab('about')}
                className="btn btn-secondary shadow-md px-8 py-4 text-base font-bold"
              >
                <span>{home.aboutButtonLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>
        </div>

        {/* Edge-to-Edge Continuous Scrolling Ticker (Designed Exactly Like Image 2) */}
        <ScrollReveal className="w-full mt-8 sm:mt-10 bg-slate-950/95 backdrop-blur-md border-y border-[#929da7]/30 py-4 overflow-hidden marquee-wrap">
          <div className="animate-marquee-ltr flex items-center gap-12 pr-12 whitespace-nowrap">
            {[
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
              { label: 'AISC Licensed Partner', color: '#1270F9' },
              { label: 'PE/SE Stamped Connections', color: '#28A44A' },
              { label: '3-Tier QA/QC (0% Rework)', color: '#1270F9' },
              { label: 'Tekla Certified', color: '#F47106' },
              { label: '1200+ Delivered Projects', color: '#1270F9' },
            ].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-3.5 text-base sm:text-lg font-mono font-semibold text-slate-200 tracking-wider uppercase whitespace-nowrap shrink-0"
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>
        ) : null;

      case 'visionMission':
        return home.showVisionMission ? (
      <section
        data-edit-section="home"
        data-edit-group="home-about-vision"
        data-edit-label="Vision & Mission Cards"
        data-edit-field="Vision / Mission Titles, Quote Texts & Card Images"
        className="section border-b border-[#929da7]/30 bg-[#fdfdfe]/30"
      >
        <div className="shell">
          <div className="max-w-6xl mx-auto ag-grid ag-gap-lg md:ag-cols-2">
            {/* Our Vision Card */}
            <ScrollReveal delay={0} className="cms-card rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#0099ff] shadow-sm overflow-hidden flex flex-col hover:border-[#0099ff] transition-all">
              <div className="relative w-full h-56 sm:h-68 overflow-hidden bg-[#fdfdfe]">
                <img
                  src={home.visionImage}
                  alt={home.visionTitle}
                  loading="lazy"
                  decoding="async"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fdfdfe] via-[#fdfdfe]/70 to-transparent" />
              </div>

              <div className="relative z-10 -mt-10 sm:-mt-12 px-7 pb-8 sm:px-10 sm:pb-10 space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                    {home.visionTitle}<span className="text-[#0099ff]">.</span>
                  </h3>
                  <p className="font-sans text-lg sm:text-xl text-slate-800 leading-relaxed font-normal">
                    {home.visionText}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Our Mission Card */}
            <ScrollReveal delay={0.12} className="cms-card rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 border-t-[#f47106] shadow-sm overflow-hidden flex flex-col hover:border-[#f47106] transition-all">
              <div className="relative w-full h-56 sm:h-68 overflow-hidden bg-[#fdfdfe]">
                <img
                  src={home.missionImage}
                  alt={home.missionTitle}
                  loading="lazy"
                  decoding="async"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fdfdfe] via-[#fdfdfe]/70 to-transparent" />
              </div>

              <div className="relative z-10 -mt-10 sm:-mt-12 px-7 pb-8 sm:px-10 sm:pb-10 space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                    {home.missionTitle}<span className="text-[#f47106]">.</span>
                  </h3>
                  <p className="font-sans text-lg sm:text-xl text-slate-800 leading-relaxed font-normal">
                    {home.missionText}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
        ) : null;

      case 'statsAndPillars':
        return home.showStatsAndPillars ? (
      <section className="section border-b border-[#929da7]/30 bg-[#fdfdfe]/40 backdrop-blur-[1px]">
        <div className="shell">
          <div
            data-edit-section="home"
            data-edit-group="home-stats"
            data-edit-label="Home Numerical Stats Bar"
            data-edit-field="Home Key Numerical Stats Cards (Add / Edit / Delete)"
            className="ag-grid ag-user-cols ag-gap-md ag-cols-2 lg:ag-cols-4 max-w-6xl mx-auto text-center"
          >
            {home.stats.map((st, idx) => (
              <ScrollReveal
                key={st.id}
                delay={idx * 0.08}
                data-drag-list="home.stats"
                data-drag-index={idx}
                data-drag-label={st.label}
                style={{ borderTopColor: st.color ?? '#0099ff' }}
                className="cms-card p-4 sm:p-7 lg:p-9 rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 border-t-4 shadow-sm transition-all"
              >
                <span style={{ color: st.color ?? '#0099ff' }} className="display-md block font-bold text-3xl sm:text-5xl">
                  {st.value}
                </span>
                <span className="label block mt-2 sm:mt-3 text-slate-800 font-bold text-xs sm:text-base">{st.label}</span>
              </ScrollReveal>
            ))}
          </div>

          <div
            data-edit-section="home"
            data-edit-group="home-pillars"
            data-edit-label="Engineering Integrity & QA Pillars"
            data-edit-field="Home Engineering Integrity & QA Pillars (Add / Edit / Delete)"
            className="ag-grid ag-gap-lg md:ag-cols-2 max-w-6xl mx-auto mt-8 sm:mt-10"
          >
            {home.pillars.map((pil, idx) => (
              <ScrollReveal
                key={pil.id}
                delay={idx * 0.1}
                data-drag-list="home.pillars"
                data-drag-index={idx}
                data-drag-label={pil.title}
                style={{ borderTopColor: pil.color }}
                className="cms-card p-6 sm:p-8 lg:p-9 rounded-3xl bg-white border border-[#929da7]/35 border-t-4 shadow-sm transition-all flex flex-col justify-between text-left"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ color: pil.color, backgroundColor: `${pil.color}18`, borderColor: `${pil.color}33` }}
                      className="font-mono text-xs font-bold px-3 py-1 rounded-md border"
                    >
                      {pil.badge}
                    </span>
                    <span style={{ color: pil.color, borderColor: `${pil.color}4d` }} className="chip text-xs font-bold">
                      {pil.chip}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-tight">
                    {pil.title}<span style={{ color: pil.color }}>.</span>
                  </h3>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {pil.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-800">
                    {pil.bullets.map((b, bi) => (
                      <div key={bi} className="flex items-center gap-2.5 font-medium">
                        <span style={{ backgroundColor: pil.color }} className="w-1.5 h-1.5 rounded-full shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-600">{pil.footerLabel}</span>
                  <span style={{ color: pil.color }} className="font-mono text-xs font-bold">{pil.footerValue}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
        ) : null;

      case 'servicesDeck':
        return home.showServicesDeck ? (
      <section
        data-edit-section="home"
        data-edit-group="home-services-why"
        data-edit-label="What We Detail Service Deck"
        data-edit-field="Services Eyebrow & Services Deck Heading"
        className="pt-8 pb-10 sm:pt-10 sm:pb-12 border-b border-[#929da7]/30 bg-transparent scroll-mt-28"
      >
        <div className="mx-auto w-full max-w-[104rem] px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 max-w-[100rem] mx-auto">
            <div>
              <ScrollReveal delay={0}>
                <p className="eyebrow mb-2">
                  {home.servicesEyebrow}
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.06}>
                <h2 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl md:text-[34px] leading-tight">
                  {home.servicesHeading}<span className="text-[#0099ff]">.</span>
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.1}>
              <button
                onClick={() => onNavigateTab('services')}
                className="btn btn-accent px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-md hover:scale-105 transition-all whitespace-nowrap self-start sm:self-auto inline-flex items-center gap-2.5"
              >
                <span>All Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>

          <FramerCardDeck
            items={serviceDeckItems}
            onAction={() => onOpenEnquire()}
          />
        </div>
      </section>
        ) : null;

      case 'whyReasons':
        return home.showWhyReasons ? (
      <section
        data-edit-section="home"
        data-edit-group="home-services-why"
        data-edit-label="Why 3 Axial Focus Cards"
        data-edit-field="Why 3 Axial Heading"
        className="scroll-mt-32 py-8 sm:py-12 border-b border-[#929da7]/30 bg-transparent overflow-hidden"
      >
        <div className="shell space-y-4 sm:space-y-6">
          <ScrollReveal className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl md:text-[40px] leading-tight">
              {home.whyHeading}<span className="text-[#f47106]">.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <FocusReasonsDeck items={whyReasons} />
          </ScrollReveal>
        </div>
      </section>
        ) : null;

      case 'softwarePartners':
        return home.showSoftwarePartners ? (
      <section
        data-edit-section="home"
        data-edit-group="home-software"
        data-edit-label="Licensed Software Logos"
        data-edit-field="Software Logos Bar (Add / Upload Logo / Delete)"
        className="py-10 sm:py-12 border-b border-[#929da7]/30 bg-[#fdfdfe]/40"
      >
        <div className="shell">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10">
            <div className="lg:max-w-xs xl:max-w-sm w-full space-y-4">
              <ScrollReveal delay={0} className="flex items-center gap-3">
                <span className="w-8 h-[3px] bg-[#f47106]" />
                <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] font-bold text-emerald-800">
                  {home.softwareEyebrow}
                </span>
              </ScrollReveal>
              <ScrollReveal delay={0.07}>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-tight">
                  {home.softwareHeading}
                </h3>
              </ScrollReveal>
            </div>

            <div className="w-full lg:flex-1 bg-white border border-[#929da7]/40 rounded-3xl p-4 sm:p-6 shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/25 items-center">
                {home.softwareLogos.map((sw, idx) => (
                  <ScrollReveal
                    key={sw.id}
                    delay={idx * 0.06}
                    data-drag-list="home.softwareLogos"
                    data-drag-index={idx}
                    data-drag-label={sw.name}
                    className="flex items-center justify-center px-3 py-4 sm:px-4 h-32 sm:h-36 hover:opacity-90 transition-opacity overflow-hidden"
                  >
                    <img
                      src={sw.image}
                      alt={sw.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-24 sm:max-h-28 w-full object-contain"
                    />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
        ) : null;

      case 'globalDelivery':
        return home.showGlobalDelivery ? <GlobalDeliveryMap /> : null;

      case 'testimonials':
        return home.showTestimonials ? (
        <TestimonialsCarousel
          eyebrow={home.testimonialsEyebrow}
          heading={home.testimonialsHeading}
          testimonials={testimonials}
        />
        ) : null;

      case 'enquireSection':
        return home.showEnquireSection ? (
      <section
        data-edit-section="home"
        data-edit-group="home-global"
        data-edit-label="Home Enquire & Brochure Section"
        data-edit-field="Enquire Heading, Brochure Button Label, Phone & Offices"
        className="section bg-[#fdfdfe]/45 relative border-b border-[#929da7]/30 overflow-hidden"
      >
        <div className="shell relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Info & Brochure Download */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <ScrollReveal delay={0}>
                <p className="eyebrow">
                  {home.enquireEyebrow}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.05}>
                <h2 className="display-lg text-slate-900">
                  {home.enquireHeading}<span className="text-[#0099ff]">.</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className="text-slate-700 text-base sm:text-lg md:text-xl leading-relaxed">
                  {home.enquireDescription}
                </p>
              </ScrollReveal>

              <div className="space-y-3 pt-2">
                <ScrollReveal delay={0.04}>
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-3 text-base sm:text-lg font-mono font-bold text-slate-900 hover:text-[#0099ff] transition-colors"
                  >
                    <span className="text-xs uppercase tracking-widest text-[#f47106] font-extrabold">TEL</span>
                    <span>{chrome.phone}</span>
                  </a>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <a
                    href={`mailto:${chrome.email}`}
                    className="inline-flex items-center gap-3 text-base sm:text-lg font-mono font-bold text-slate-900 hover:text-[#0099ff] transition-colors"
                  >
                    <span className="text-xs uppercase tracking-widest text-[#0099ff] font-extrabold">EMAIL</span>
                    <span>{chrome.email}</span>
                  </a>
                </ScrollReveal>
              </div>

              <div className="space-y-3 pt-2">
                {contact.offices.map((office, idx) => (
                  <ScrollReveal
                    key={office.id}
                    delay={idx * 0.06}
                    data-drag-list="contact.offices"
                    data-drag-index={idx}
                    data-drag-label={office.title}
                  >
                    <a
                      href={sanitizeHref(office.mapUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ borderLeftColor: office.accentColor }}
                      className="group block p-3.5 rounded-2xl bg-white border border-[#929da7]/35 hover:border-[#0099ff] transition-all shadow-xs border-l-4"
                      title={`Open ${office.title} in Google Maps`}
                    >
                      <div className="text-xs sm:text-sm text-slate-700">
                        <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900">
                          <span>{office.title}</span>
                          <ArrowUpRight style={{ color: office.accentColor }} className="w-3.5 h-3.5" />
                        </div>
                        <p className="text-slate-600 text-xs mt-0.5 leading-relaxed font-normal">
                          {office.address}
                        </p>
                      </div>
                    </a>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.12} className="pt-2">
                <button
                  onClick={handleDownloadBrochure}
                  className="btn btn-ghost px-7 py-4 text-base font-bold"
                >
                  <span>{home.brochureButtonLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0099ff]" />
                </button>
              </ScrollReveal>
            </div>

            {/* Right Interactive Form */}
            <ScrollReveal delay={0.12} className="lg:col-span-6">
              <div className="bg-[#fdfdfe] border border-[#929da7]/45 rounded-3xl p-6 sm:p-8 lg:p-11 shadow-sm">
                {formSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center space-y-3">
                    <h4 className="font-display font-bold text-xl text-slate-900">Enquiry Received</h4>
                    <p className="text-sm">Thank you. An engineering lead will review your project details shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    {formError && (
                      <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                        {formError}
                      </div>
                    )}
                    <div>
                      <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Work Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="Work email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Phone</label>
                        <input
                          type="tel"
                          placeholder="Phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label block mb-2 text-slate-700 font-bold text-xs sm:text-sm">Project Scope</label>
                      <textarea
                        rows={3}
                        placeholder="Project scope (tonnage, standards, schedule...)"
                        value={formData.scope}
                        onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-50/70 border border-[#929da7]/40 rounded-xl text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/30 focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="btn btn-primary w-full justify-center py-4 text-base font-bold shadow-md mt-2 disabled:opacity-60"
                    >
                      <span>{formSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
        ) : null;

      case 'bottomCtaBanner':
        return home.showBottomCtaBanner ? (
      <section
        data-edit-section="home"
        data-edit-group="home-global"
        data-edit-label="Home Bottom CTA Banner"
        data-edit-field="Bottom CTA Banner Heading & Description"
        className="py-12 sm:py-16 border-b border-[#929da7]/30 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(0,153,255,0.22),transparent_70%)] pointer-events-none"
        />
        <div className="shell relative z-10 text-center max-w-4xl mx-auto space-y-5">
          <ScrollReveal delay={0}>
            <p className="inline-flex items-center px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-bold tracking-widest text-[#0099ff] bg-[#0099ff]/15 border border-[#0099ff]/40 shadow-xs">
              {home.bottomBadge}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <h2 className="display-lg text-white">
              {home.bottomHeading}<span className="text-[#0099ff]">.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-slate-200 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
              {home.bottomDescription}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button
              onClick={onOpenEnquire}
              className="btn btn-accent px-8 py-4 text-base font-bold shadow-2xl"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={`mailto:${chrome.email}`}
              className="btn btn-secondary px-8 py-4 text-base font-bold shadow-xl"
            >
              <span>Email Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </ScrollReveal>
        </div>
      </section>
        ) : null;

      default:
        return null;
    }
  };

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.22} className="space-y-0">
      {sectionOrder.map((key) => {
        const node = renderSection(key);
        if (!node) return null;
        return (
          <div
            key={key}
            data-drag-section={key}
            data-drag-label={HOME_SECTION_LABELS[key]}
          >
            {node}
          </div>
        );
      })}
    </Backdrop>
  );
};
