import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';

interface HeroVideoBannerProps {
  onOpenEnquire: () => void;
  onExploreProjects: () => void;
}

export const HeroVideoBanner: React.FC<HeroVideoBannerProps> = ({ onOpenEnquire, onExploreProjects }) => {
  const { config } = useSiteConfig();
  const { hero } = config.home;
  const { phoneUi } = config;
  const resolvedVideoUrl = useResolvedMediaUrl(hero.videoUrl);
  const statsCols = hero.stats.length <= 2 ? 'grid-cols-2' : hero.stats.length === 3 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4';

  return (
    <div
      data-edit-section="home"
      data-edit-group="home-hero"
      data-edit-label="Hero Video Banner & Headline"
      data-edit-field="Headline Line 1, Accent Line, Subtitle, CTAs, Video URL & Poster"
      style={{ minHeight: 'calc(100svh - var(--header-offset, 124px))' }}
      className="relative w-full overflow-x-clip flex flex-col justify-between border-b border-[#929da7]/30 bg-slate-900"
    >
      {/* Autoplay Background Video — Same-Origin +Faststart H.264 Looping With Instant WebP Poster */}
      <video
        key={resolvedVideoUrl || hero.videoUrl}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        width={1920}
        height={1080}
        aria-hidden="true"
        poster={hero.posterUrl}
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          void e.currentTarget.play().catch(() => {});
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-100 z-0 pointer-events-none"
      >
        {resolvedVideoUrl && <source src={resolvedVideoUrl} type="video/mp4" />}
      </video>

      {/* Hero Content Container — Headline/Subtitle/CTAs on Left, Stats Bar Centered Below */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 flex-grow flex flex-col justify-center py-5 sm:py-7 xl:py-9">
        <div className="w-full flex flex-col items-start text-left">
          {/* Hero Title (strict 2 lines on tablet/desktop) */}
          <ScrollReveal delay={0.04} y={32} className="w-full">
            <h1
              style={{ textShadow: '0 2px 18px rgba(11, 22, 38, 0.85), 0 1px 4px rgba(11, 22, 38, 0.95)' }}
              className="display-xl text-white text-left mb-2.5 sm:mb-4 xl:mb-5 text-[clamp(1.5rem,min(3.7vw,5.5svh),3.9rem)] font-display font-bold leading-[1.08]"
            >
              <span className="block sm:whitespace-nowrap">{hero.headlineLine1}</span>
              <span className="block sm:whitespace-nowrap">
                <span className="text-[#38bdf8]">{hero.headlineHighlight}</span>
                <span className="text-[#e8250e]">.</span>
              </span>
            </h1>
          </ScrollReveal>

          {/* Subtitle */}
          <ScrollReveal delay={0.1} y={32} className="w-full max-w-2xl">
            <p
              style={{ textShadow: '0 2px 12px rgba(11, 22, 38, 0.9), 0 1px 3px rgba(11, 22, 38, 0.95)' }}
              className="text-sm sm:text-lg md:text-xl text-white text-left mb-4 sm:mb-6 xl:mb-8 leading-relaxed font-semibold"
            >
              {hero.subtitle}
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal
            delay={0.14}
            y={28}
            className="flex flex-wrap items-center justify-start gap-2.5 sm:gap-5 mb-5 sm:mb-8 xl:mb-10 w-full sm:w-auto"
          >
            <button
              onClick={onOpenEnquire}
              className="btn btn-accent px-5 sm:px-8 py-3 sm:py-4 text-xs sm:text-base font-bold uppercase shadow-md"
            >
              <span>{hero.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreProjects}
              className="btn btn-secondary px-5 sm:px-8 py-3 sm:py-4 text-xs sm:text-base font-bold uppercase shadow-md"
            >
              <span>{hero.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </ScrollReveal>
        </div>

        {/* Transparent Liquid-Glass Architectural Stats Bar (Left-Aligned) */}
        {hero.stats.length > 0 && (
          <div
            data-edit-section="home"
            data-edit-group="home-hero-stats"
            data-edit-label="Hero Floating Stats Bar Cards"
            data-edit-field="Hero Stats Cards (Add / Edit / Reorder / Delete)"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.20) 0%, rgba(15, 23, 42, 0.28) 100%)',
              boxShadow: '0 14px 40px rgba(11, 22, 38, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
              textShadow: '0 1px 8px rgba(11, 22, 38, 0.65)',
            }}
            className={`w-full max-w-4xl grid ${statsCols} rounded-2xl overflow-hidden backdrop-blur-md backdrop-saturate-150 border border-white/35 divide-y lg:divide-y-0 lg:divide-x divide-white/20 text-left`}
          >
            {hero.stats.map((st, idx) => (
              <ScrollReveal
                key={st.id}
                delay={idx * 0.06}
                data-drag-list="home.hero.stats"
                data-drag-index={idx}
                data-drag-label={st.label}
                style={{ borderTopColor: st.color }}
                className="p-3.5 sm:p-4 lg:p-5 border-t-[3px]"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#bae6fd] block mb-1">{st.tag}</span>
                <span className="display-sm block text-white font-bold text-lg sm:text-2xl lg:text-[1.55rem]">{st.value}</span>
                <span className="text-[11px] sm:text-xs text-white/90 font-medium block mt-0.5">{st.label}</span>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* Marquee Standards / Software Ticker Docked at Bottom */}
      {hero.tickerItems.length > 0 && (
        <div
          className={`${phoneUi.hideHeroTickerOnPhone ? 'hidden sm:block' : 'block'} relative z-20 w-full shrink-0 bg-[#f8fafc]/92 backdrop-blur-md border-t border-[#929da7]/35 py-3.5 overflow-hidden marquee-wrap`}
        >
          <div className="animate-marquee-ltr gap-12 pr-12 items-center">
            {[...hero.tickerItems, ...hero.tickerItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3.5 text-sm sm:text-base font-mono font-semibold text-slate-800 tracking-wider uppercase whitespace-nowrap">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0099ff] shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
