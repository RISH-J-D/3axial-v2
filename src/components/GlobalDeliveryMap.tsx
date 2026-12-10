import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import type { SiteDef } from './globalMap/WorldScene';
import { ErrorBoundary } from './ErrorBoundary';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { resolveMapCoordinates } from '../data/countryCoordinates';

// three.js is only downloaded once the map is about to scroll into view.
const WorldScene = lazy(() => import('./globalMap/WorldScene'));

const noop = () => {};

export const GlobalDeliveryMap: React.FC = () => {
  const { config } = useSiteConfig();
  const { home, contact } = config;
  const mapRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLElement | null)[]>([]);
  const [load, setLoad] = useState(false);
  const [active, setActive] = useState(false);

  const sites: SiteDef[] = useMemo(() => {
    const baseSites: SiteDef[] = (home.globalMapSites ?? []).map((s) => ({
      city: s.city,
      country: s.country,
      lon: s.lon,
      lat: s.lat,
      at: [s.labelLon, s.labelLat] as [number, number],
    }));

    // Also automatically reflect any non-HQ international office countries added in Contact / Global Offices
    const existingKeys = new Set(baseSites.map((s) => `${s.city.toLowerCase()}|${s.country.toLowerCase()}`));
    const extraFromOffices: SiteDef[] = [];
    for (const office of contact.offices ?? []) {
      const text = `${office.title} ${office.address}`.toLowerCase();
      // Skip Bengaluru / Coimbatore HQ entries (already represented by HQ tower) and Austin if USA already mapped unless distinct
      if (text.includes('bengaluru') || text.includes('bangalore') || text.includes('coimbatore')) continue;

      const parts = office.address
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      const guessedCountry = parts[parts.length - 1] ?? office.title;
      const guessedCity = parts.length >= 2 ? parts[parts.length - 2] : office.title;

      // Only auto-add if it represents a country not yet on the map
      const countryLower = guessedCountry.toLowerCase();
      const alreadyHasCountry = baseSites.some((s) => s.country.toLowerCase() === countryLower);
      if (alreadyHasCountry || countryLower === 'usa' || countryLower === 'united states') continue;

      const coords = resolveMapCoordinates(guessedCity, guessedCountry, baseSites.length + extraFromOffices.length);
      const key = `${guessedCity.toLowerCase()}|${guessedCountry.toLowerCase()}`;
      if (!existingKeys.has(key)) {
        existingKeys.add(key);
        extraFromOffices.push({
          city: guessedCity,
          country: guessedCountry,
          lon: coords.lon,
          lat: coords.lat,
          at: coords.at,
        });
      }
    }

    return [...baseSites, ...extraFromOffices];
  }, [home.globalMapSites, contact.offices]);

  useEffect(() => {
    labelRefs.current.length = sites.length + 1;
  }, [sites.length]);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: '600px 0px' });
    const visible = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    near.observe(el);
    visible.observe(el);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  return (
    <section
      data-edit-section="home"
      data-edit-group="home-global"
      data-edit-label="3D Global Delivery Map Header"
      data-edit-field="Global Delivery Eyebrow, Heading & Description"
      className="section overflow-hidden bg-surface lg:flex lg:h-[calc(100svh-var(--header-offset,124px)+48px)] lg:min-h-[600px] lg:flex-col lg:py-6 xl:py-8"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 gap-6 lg:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrollReveal delay={0}>
              <span className="eyebrow">{home.globalEyebrow}</span>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <h2 className="h-section mt-3 sm:mt-4">{home.globalHeading}</h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.1} className="lead lg:col-span-6 lg:col-start-7 lg:pt-8">
            {home.globalDescription}
          </ScrollReveal>
        </div>
      </div>

      <div ref={mapRef} className="mt-4 overflow-x-auto overflow-y-hidden lg:mt-2 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        {/* Horizontal pan on small screens; fills viewport cleanly on desktop */}
        <div className="relative h-[420px] min-w-[660px] sm:h-[clamp(480px,46vw,880px)] sm:min-w-[820px] lg:h-full lg:min-w-0">
          {load ? (
            <ErrorBoundary fallback={<div className="h-full flex items-center justify-center text-slate-400 font-mono text-sm">3D Global Delivery Map Loading...</div>}>
              <Suspense fallback={null}>
                <WorldScene sites={sites} active={active} onIssue={noop} labels={labelRefs} />
              </Suspense>
            </ErrorBoundary>
          ) : null}
          {/* Positioned every frame by the scene; hidden until first placed */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {sites.map((s, i) => (
              <div
                key={`${s.city}-${s.country}-${i}`}
                ref={(el) => void (labelRefs.current[i] = el)}
                className="absolute left-0 top-0 whitespace-nowrap border border-line bg-white/95 px-2.5 py-1.5 text-center opacity-0 shadow-[0_4px_14px_-6px_rgba(20,33,61,0.25)] transition-opacity duration-500"
              >
                <div className="font-display text-[13px] font-semibold leading-tight tracking-[-0.01em] text-ink">{s.city}</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-muted">{s.country}</div>
              </div>
            ))}
            <div
              ref={(el) => void (labelRefs.current[sites.length] = el)}
              className="absolute left-0 top-0 whitespace-nowrap bg-ink px-3.5 py-2 text-left opacity-0 shadow-[0_8px_22px_-8px_rgba(20,33,61,0.55)] transition-opacity duration-500"
            >
              <div className="logo-stripe absolute inset-x-0 top-0 h-[3px]" />
              <div className="text-[11px] uppercase tracking-[0.08em] text-accent">Headquarters</div>
              <div className="mt-0.5 font-display text-[14px] font-semibold leading-tight tracking-[-0.01em] text-white">3 Axial · Bengaluru</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-white/65">India · Engineering hub</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
