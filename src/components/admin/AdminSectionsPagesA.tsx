import React, { useState } from 'react';
import type { CmsConfig, HomeSectionKey } from '../../cms/types';
import { ArrowDown, ArrowUp, GripVertical, RotateCcw } from 'lucide-react';
import { COUNTRY_COORDINATE_PRESETS, resolveMapCoordinates } from '../../data/countryCoordinates';
import {
  SectionGroup,
  TextField,
  ColorField,
  ImageField,
  VideoField,
  StringListEditor,
  EntityListEditor,
} from './AdminControls';

interface EditorProps {
  draft: CmsConfig;
  updateDraft: (updater: (prev: CmsConfig) => CmsConfig) => void;
}

const HOME_SECTION_META: Record<
  HomeSectionKey,
  { label: string; toggleKey: keyof CmsConfig['home'] }
> = {
  hero: { label: 'Hero Video Banner', toggleKey: 'showHero' },
  aboutOverview: { label: 'About Overview & Ticker', toggleKey: 'showAboutOverview' },
  visionMission: { label: 'Vision & Mission Cards', toggleKey: 'showVisionMission' },
  statsAndPillars: { label: 'Key Numbers & QA Pillars', toggleKey: 'showStatsAndPillars' },
  servicesDeck: { label: 'What We Detail Deck', toggleKey: 'showServicesDeck' },
  whyReasons: { label: 'Why 3 Axial Focus Carousel', toggleKey: 'showWhyReasons' },
  softwarePartners: { label: 'Licensed Software Logos', toggleKey: 'showSoftwarePartners' },
  globalDelivery: { label: '3D Global Delivery Map', toggleKey: 'showGlobalDelivery' },
  testimonials: { label: 'Client Testimonials', toggleKey: 'showTestimonials' },
  enquireSection: { label: 'Enquire & Office Locations', toggleKey: 'showEnquireSection' },
  bottomCtaBanner: { label: 'Bottom Scope CTA Banner', toggleKey: 'showBottomCtaBanner' },
};

const DEFAULT_SECTION_ORDER: HomeSectionKey[] = [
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

export const HomeEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { home } = draft;
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const setHome = (patch: Partial<CmsConfig['home']>) =>
    updateDraft((prev) => ({ ...prev, home: { ...prev.home, ...patch } }));
  const setHero = (patch: Partial<CmsConfig['home']['hero']>) =>
    setHome({ hero: { ...home.hero, ...patch } });

  const order: HomeSectionKey[] =
    Array.isArray(home.sectionOrder) && home.sectionOrder.length > 0
      ? [...home.sectionOrder, ...DEFAULT_SECTION_ORDER.filter((k) => !home.sectionOrder.includes(k))]
      : DEFAULT_SECTION_ORDER;

  const moveSection = (from: number, to: number) => {
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    const [picked] = next.splice(from, 1);
    next.splice(to, 0, picked);
    setHome({ sectionOrder: next });
  };

  return (
    <div className="space-y-5">
      <SectionGroup
        title="Home Page Sections — Drag, Reorder & Visibility"
        subtitle="Drag any row (or drag directly inside the Preview pane) and toggle sections on or off."
      >
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={() => setHome({ sectionOrder: [...DEFAULT_SECTION_ORDER] })}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Section Order</span>
          </button>
        </div>

        <div className="space-y-2">
          {order.map((key, idx) => {
            const meta = HOME_SECTION_META[key];
            const visible = Boolean(home[meta.toggleKey]);
            return (
              <div
                key={key}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null) moveSection(dragIdx, idx);
                  setDragIdx(null);
                }}
                onDragEnd={() => setDragIdx(null)}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition-colors ${
                  dragIdx === idx
                    ? 'border-[#f47106] bg-orange-50'
                    : 'border-slate-200 bg-slate-50/80 hover:border-[#0099ff]/50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <GripVertical className="w-4 h-4 text-slate-400 cursor-grab shrink-0" />
                  <span className="font-mono text-[11px] text-slate-400 w-5 shrink-0">{idx + 1}.</span>
                  <span className="text-xs font-bold text-slate-800 truncate">{meta.label}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSection(idx, idx - 1)}
                    className="p-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#0099ff] disabled:opacity-35 cursor-pointer"
                    title="Move section up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === order.length - 1}
                    onClick={() => moveSection(idx, idx + 1)}
                    className="p-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#0099ff] disabled:opacity-35 cursor-pointer"
                    title="Move section down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHome({ [meta.toggleKey]: !visible } as Partial<CmsConfig['home']>)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer border ${
                      visible
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-200 text-slate-600 border-slate-300'
                    }`}
                  >
                    {visible ? 'Shown' : 'Hidden'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </SectionGroup>

      <SectionGroup groupId="home-hero" title="1. Hero Video Banner" subtitle="Headline, subtitle, video source, poster image, CTA labels, stats bar, and standards ticker.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Headline Line 1" value={home.hero.headlineLine1} onChange={(headlineLine1) => setHero({ headlineLine1 })} />
          <TextField label="Headline Accent Line" value={home.hero.headlineHighlight} onChange={(headlineHighlight) => setHero({ headlineHighlight })} />
        </div>
        <TextField label="Hero Subtitle" value={home.hero.subtitle} onChange={(subtitle) => setHero({ subtitle })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Primary CTA Button" value={home.hero.primaryCta} onChange={(primaryCta) => setHero({ primaryCta })} />
          <TextField label="Secondary CTA Button" value={home.hero.secondaryCta} onChange={(secondaryCta) => setHero({ secondaryCta })} />
        </div>
        <VideoField label="Hero Background Video" value={home.hero.videoUrl} onChange={(videoUrl) => setHero({ videoUrl })} />
        <ImageField label="Hero Video Poster Image" value={home.hero.posterUrl} onChange={(posterUrl) => setHero({ posterUrl })} />
        <StringListEditor label="Hero Bottom Ticker Badges" items={home.hero.tickerItems} onChange={(tickerItems) => setHero({ tickerItems })} addLabel="Add Ticker Badge" />
      </SectionGroup>

      <EntityListEditor
        groupId="home-hero-stats"
        title="Hero Floating Stats Bar Cards"
        items={home.hero.stats}
        onChange={(stats) => setHero({ stats })}
        createNew={() => ({ id: `hs-${Date.now()}`, tag: '05 · Highlight', value: '100%', label: 'Metric Title', color: '#0099ff' })}
        getTitle={(s) => `${s.value} — ${s.label}`}
        getSubtitle={(s) => s.tag}
        addButtonLabel="Add Hero Stat"
        renderItemEditor={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <TextField label="Top Tag" value={item.tag} onChange={(tag) => update({ tag })} />
            <TextField label="Stat Value" value={item.value} onChange={(value) => update({ value })} />
            <TextField label="Stat Label" value={item.label} onChange={(label) => update({ label })} />
            <ColorField label="Top Accent Color" value={item.color} onChange={(color) => update({ color })} />
          </div>
        )}
      />

      <SectionGroup groupId="home-about-vision" title="2. About 3 Axial Overview & Vision / Mission">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Eyebrow" value={home.aboutEyebrow} onChange={(aboutEyebrow) => setHome({ aboutEyebrow })} />
          <TextField label="Section Heading" value={home.aboutHeading} onChange={(aboutHeading) => setHome({ aboutHeading })} />
        </div>
        <TextField label="Lead Paragraph 1" value={home.aboutParagraph1} onChange={(aboutParagraph1) => setHome({ aboutParagraph1 })} multiline rows={3} />
        <TextField label="Lead Paragraph 2" value={home.aboutParagraph2} onChange={(aboutParagraph2) => setHome({ aboutParagraph2 })} multiline rows={3} />
        <TextField label="About CTA Button" value={home.aboutButtonLabel} onChange={(aboutButtonLabel) => setHome({ aboutButtonLabel })} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div className="space-y-3">
            <TextField label="Vision Card Title" value={home.visionTitle} onChange={(visionTitle) => setHome({ visionTitle })} />
            <TextField label="Vision Quote Text" value={home.visionText} onChange={(visionText) => setHome({ visionText })} multiline rows={3} />
            <ImageField label="Vision Card Image" value={home.visionImage} onChange={(visionImage) => setHome({ visionImage })} />
          </div>
          <div className="space-y-3">
            <TextField label="Mission Card Title" value={home.missionTitle} onChange={(missionTitle) => setHome({ missionTitle })} />
            <TextField label="Mission Quote Text" value={home.missionText} onChange={(missionText) => setHome({ missionText })} multiline rows={3} />
            <ImageField label="Mission Card Image" value={home.missionImage} onChange={(missionImage) => setHome({ missionImage })} />
          </div>
        </div>
      </SectionGroup>

      <EntityListEditor
        groupId="home-stats"
        title="Home Key Numerical Stats Cards"
        items={home.stats}
        onChange={(stats) => setHome({ stats })}
        createNew={() => ({ id: `st-${Date.now()}`, value: '100+', label: 'New Metric', color: '#0099ff' })}
        getTitle={(s) => `${s.value} — ${s.label}`}
        addButtonLabel="Add Stat Card"
        renderItemEditor={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <TextField label="Number / Value" value={item.value} onChange={(value) => update({ value })} />
            <TextField label="Label" value={item.label} onChange={(label) => update({ label })} />
            <ColorField label="Accent Color" value={item.color ?? '#0099ff'} onChange={(color) => update({ color })} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="home-pillars"
        title="Home Engineering Integrity & QA Pillars"
        items={home.pillars}
        onChange={(pillars) => setHome({ pillars })}
        createNew={() => ({ id: `pil-${Date.now()}`, badge: 'HIGHLIGHT', chip: 'Verified', title: 'New Engineering Pillar', description: 'Pillar description.', bullets: ['Point 1'], footerLabel: 'Metric', footerValue: 'Certified', color: '#0099ff' })}
        getTitle={(p) => p.title}
        getSubtitle={(p) => p.badge}
        addButtonLabel="Add Pillar Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Badge" value={item.badge} onChange={(badge) => update({ badge })} />
              <TextField label="Top-Right Chip" value={item.chip} onChange={(chip) => update({ chip })} />
              <ColorField label="Color" value={item.color} onChange={(color) => update({ color })} />
            </div>
            <TextField label="Title" value={item.title} onChange={(title) => update({ title })} />
            <TextField label="Description" value={item.description} onChange={(description) => update({ description })} multiline rows={2} />
            <StringListEditor label="Bullets" items={item.bullets} onChange={(bullets) => update({ bullets })} />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Footer Label" value={item.footerLabel} onChange={(footerLabel) => update({ footerLabel })} />
              <TextField label="Footer Value" value={item.footerValue} onChange={(footerValue) => update({ footerValue })} />
            </div>
          </div>
        )}
      />

      <SectionGroup groupId="home-services-why" title="Home Services Deck & Why 3 Axial Headings">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Services Eyebrow" value={home.servicesEyebrow} onChange={(servicesEyebrow) => setHome({ servicesEyebrow })} />
          <TextField label="Why 3 Axial Heading" value={home.whyHeading} onChange={(whyHeading) => setHome({ whyHeading })} />
        </div>
        <TextField label="Services Deck Heading" value={home.servicesHeading} onChange={(servicesHeading) => setHome({ servicesHeading })} />
      </SectionGroup>

      <EntityListEditor
        groupId="home-services-cards"
        title="Home 'What We Detail' Service Deck Cards"
        items={home.serviceCards}
        onChange={(serviceCards) => setHome({ serviceCards })}
        createNew={() => ({
          id: `hsc-${Date.now()}`,
          num: String(home.serviceCards.length + 1).padStart(2, '0'),
          title: 'New Detailing Service',
          desc: 'Comprehensive structural steel modeling and shop drawing delivery.',
          tag: 'Tekla BIM',
          accentColor: '#0099ff',
          standards: 'AISC 360-16 · CISC',
          detailedScope: ['3D Structural Modeling', 'Fabrication Shop Drawings'],
          deliverables: ['NC1 CNC Files', 'Erection GA Sheets'],
          software: 'Tekla Structures',
        })}
        getTitle={(c) => `${c.num}. ${c.title}`}
        getSubtitle={(c) => c.tag}
        addButtonLabel="Add Service Deck Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <TextField label="Num" value={item.num} onChange={(num) => update({ num })} />
              <TextField label="Title" value={item.title} onChange={(title) => update({ title })} />
              <TextField label="Tag" value={item.tag} onChange={(tag) => update({ tag })} />
              <ColorField label="Accent Color" value={item.accentColor} onChange={(accentColor) => update({ accentColor })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Software Platform" value={item.software} onChange={(software) => update({ software })} />
              <TextField label="Code Standards" value={item.standards} onChange={(standards) => update({ standards })} />
            </div>
            <TextField label="Card Summary" value={item.desc} onChange={(desc) => update({ desc })} multiline rows={2} />
            <StringListEditor label="Detailed Scope Points" items={item.detailedScope} onChange={(detailedScope) => update({ detailedScope })} addLabel="Add Scope Item" />
            <StringListEditor label="Deliverables" items={item.deliverables} onChange={(deliverables) => update({ deliverables })} addLabel="Add Deliverable" />
          </div>
        )}
      />

      <EntityListEditor
        groupId="home-why-cards"
        title="Home 'Why 3 Axial' Feature Cards"
        items={home.whyReasons}
        onChange={(whyReasons) => setHome({ whyReasons })}
        createNew={() => ({
          id: `why-${Date.now()}`,
          num: String(home.whyReasons.length + 1).padStart(2, '0'),
          title: 'New Engineering Advantage',
          desc: 'Dedicated shop-floor detailing precision and fast turnaround.',
          metric: '100% Verified',
          accentColor: '#f47106',
          tag: 'QA / Delivery',
          iconName: 'shield' as const,
          points: ['3-tier independent checking', 'Zero shop-floor rework'],
        })}
        getTitle={(r) => `${r.num}. ${r.title}`}
        getSubtitle={(r) => r.metric}
        addButtonLabel="Add Why 3 Axial Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <TextField label="Num" value={item.num} onChange={(num) => update({ num })} />
              <TextField label="Title" value={item.title} onChange={(title) => update({ title })} />
              <TextField label="Metric Badge" value={item.metric} onChange={(metric) => update({ metric })} />
              <ColorField label="Accent Color" value={item.accentColor} onChange={(accentColor) => update({ accentColor })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Tag" value={item.tag} onChange={(tag) => update({ tag })} />
              <label className="block space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700">Icon</span>
                <select
                  value={item.iconName}
                  onChange={(e) => update({ iconName: e.target.value as typeof item.iconName })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                >
                  <option value="shield">Shield (QA / Integrity)</option>
                  <option value="clock">Clock (24/7 / Speed)</option>
                  <option value="network">Network (Global / BIM)</option>
                  <option value="trending">Trending (Efficiency)</option>
                  <option value="headset">Headset (Support)</option>
                  <option value="users">Users (Team)</option>
                </select>
              </label>
            </div>
            <TextField label="Description" value={item.desc} onChange={(desc) => update({ desc })} multiline rows={2} />
            <StringListEditor label="Key Points" items={item.points} onChange={(points) => update({ points })} addLabel="Add Point" />
          </div>
        )}
      />

      <EntityListEditor
        groupId="home-software"
        title="Home Software Logos Bar"
        items={home.softwareLogos}
        onChange={(softwareLogos) => setHome({ softwareLogos })}
        createNew={() => ({ id: `sw-${Date.now()}`, name: 'Software Platform', image: '/software-tekla.webp' })}
        getTitle={(s) => s.name}
        addButtonLabel="Add Software Logo"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <TextField label="Software Name" value={item.name} onChange={(name) => update({ name })} />
            <ImageField label="Logo Image" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />

      <SectionGroup groupId="home-global" title="Global Delivery, Testimonials & Enquire Copy">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Global Delivery Eyebrow" value={home.globalEyebrow} onChange={(globalEyebrow) => setHome({ globalEyebrow })} />
          <TextField label="Global Delivery Heading" value={home.globalHeading} onChange={(globalHeading) => setHome({ globalHeading })} />
        </div>
        <TextField label="Global Delivery Description" value={home.globalDescription} onChange={(globalDescription) => setHome({ globalDescription })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <TextField label="Testimonials Eyebrow" value={home.testimonialsEyebrow} onChange={(testimonialsEyebrow) => setHome({ testimonialsEyebrow })} />
          <TextField label="Enquire Eyebrow" value={home.enquireEyebrow} onChange={(enquireEyebrow) => setHome({ enquireEyebrow })} />
          <TextField label="Enquire Heading" value={home.enquireHeading} onChange={(enquireHeading) => setHome({ enquireHeading })} />
          <TextField label="Brochure Button Label" value={home.brochureButtonLabel} onChange={(brochureButtonLabel) => setHome({ brochureButtonLabel })} />
        </div>
        <TextField label="Enquire Description" value={home.enquireDescription} onChange={(enquireDescription) => setHome({ enquireDescription })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <TextField label="Bottom CTA Badge" value={home.bottomBadge} onChange={(bottomBadge) => setHome({ bottomBadge })} />
          <TextField label="Bottom CTA Banner Heading" value={home.bottomHeading} onChange={(bottomHeading) => setHome({ bottomHeading })} />
        </div>
        <TextField label="Bottom CTA Description" value={home.bottomDescription} onChange={(bottomDescription) => setHome({ bottomDescription })} multiline rows={2} />
      </SectionGroup>

      <EntityListEditor
        groupId="home-global"
        title="3D Global Delivery Map — Countries & Hubs"
        items={home.globalMapSites ?? []}
        onChange={(globalMapSites) => setHome({ globalMapSites })}
        createNew={() => {
          const preset = COUNTRY_COORDINATE_PRESETS.find(
            (p) => !(home.globalMapSites ?? []).some((s) => s.country.toLowerCase() === p.country.toLowerCase())
          ) ?? COUNTRY_COORDINATE_PRESETS[6];
          return {
            id: `ms-${Date.now()}`,
            city: preset.city,
            country: preset.country,
            lon: preset.lon,
            lat: preset.lat,
            labelLon: preset.at[0],
            labelLat: preset.at[1],
          };
        }}
        getTitle={(s) => `${s.city} — ${s.country}`}
        getSubtitle={(s) => `Pin (${s.lon.toFixed(1)}, ${s.lat.toFixed(1)})`}
        addButtonLabel="Add Country / Hub to 3D Map"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">Quick Country / Hub Preset (Auto-fills coordinates on map)</span>
              <select
                value=""
                onChange={(e) => {
                  const chosen = COUNTRY_COORDINATE_PRESETS.find((p) => `${p.city}|${p.country}` === e.target.value);
                  if (!chosen) return;
                  update({
                    city: chosen.city,
                    country: chosen.country,
                    lon: chosen.lon,
                    lat: chosen.lat,
                    labelLon: chosen.at[0],
                    labelLat: chosen.at[1],
                  });
                }}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
              >
                <option value="">Select a country / city preset...</option>
                {COUNTRY_COORDINATE_PRESETS.map((p) => (
                  <option key={`${p.city}-${p.country}`} value={`${p.city}|${p.country}`}>
                    {p.country} — {p.city}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField
                label="City / Hub Label"
                value={item.city}
                onChange={(city) => {
                  const resolved = resolveMapCoordinates(city, item.country);
                  update({ city, lon: resolved.lon, lat: resolved.lat, labelLon: resolved.at[0], labelLat: resolved.at[1] });
                }}
              />
              <TextField
                label="Country Name"
                value={item.country}
                onChange={(country) => {
                  const resolved = resolveMapCoordinates(item.city, country);
                  update({ country, lon: resolved.lon, lat: resolved.lat, labelLon: resolved.at[0], labelLat: resolved.at[1] });
                }}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <TextField
                label="Pin Lon"
                value={String(item.lon)}
                onChange={(v) => update({ lon: Number(v) || 0 })}
              />
              <TextField
                label="Pin Lat"
                value={String(item.lat)}
                onChange={(v) => update({ lat: Number(v) || 0 })}
              />
              <TextField
                label="3D Building Lon"
                value={String(item.labelLon)}
                onChange={(v) => update({ labelLon: Number(v) || 0 })}
              />
              <TextField
                label="3D Building Lat"
                value={String(item.labelLat)}
                onChange={(v) => update({ labelLat: Number(v) || 0 })}
              />
            </div>
          </div>
        )}
      />

      <EntityListEditor
        groupId="home-testimonials"
        title="Client Testimonials"
        items={home.testimonials}
        onChange={(testimonials) => setHome({ testimonials })}
        createNew={() => ({ id: `ts-${Date.now()}`, author: 'Client Name', role: 'Verified Client', quote: 'Great steel detailing execution and zero rework.' })}
        getTitle={(t) => `${t.author} — ${t.role}`}
        addButtonLabel="Add Testimonial"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Client Name" value={item.author} onChange={(author) => update({ author })} />
              <TextField label="Client Role / Label" value={item.role} onChange={(role) => update({ role })} />
            </div>
            <TextField label="Quote" value={item.quote} onChange={(quote) => update({ quote })} multiline rows={3} />
          </div>
        )}
      />
    </div>
  );
};

export const AboutEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { about } = draft;
  const setAbout = (patch: Partial<CmsConfig['about']>) =>
    updateDraft((prev) => ({ ...prev, about: { ...prev.about, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="about-narrative" title="About Page Header & Narrative">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={about.header.badge} onChange={(badge) => setAbout({ header: { ...about.header, badge } })} />
          <TextField label="Story Eyebrow" value={about.missionEyebrow} onChange={(missionEyebrow) => setAbout({ missionEyebrow })} />
        </div>
        <TextField label="Header Title" value={about.header.title} onChange={(title) => setAbout({ header: { ...about.header, title } })} />
        <TextField label="Header Subtitle" value={about.header.subtitle} onChange={(subtitle) => setAbout({ header: { ...about.header, subtitle } })} multiline rows={2} />
        <TextField label="Main Narrative Heading" value={about.missionHeading} onChange={(missionHeading) => setAbout({ missionHeading })} />
        <StringListEditor label="Narrative Paragraphs" items={about.missionParagraphs} onChange={(missionParagraphs) => setAbout({ missionParagraphs })} addLabel="Add Paragraph" />
      </SectionGroup>

      <SectionGroup groupId="about-scope" title="Scope of Detailing Box & Core Statement Quote" subtitle="The dark featured card ('SCOPE OF DETAILING') and centered blockquote directly below it.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextField label="Scope Card Heading" value={about.scopeLabel} onChange={(scopeLabel) => setAbout({ scopeLabel })} />
          <TextField label="Bottom Left Status Tag" value={about.scopeLeftTag} onChange={(scopeLeftTag) => setAbout({ scopeLeftTag })} />
          <TextField label="Bottom Right Verified Tag" value={about.scopeRightTag} onChange={(scopeRightTag) => setAbout({ scopeRightTag })} />
        </div>
        <TextField label="Scope Body Copy" value={about.scopeText} onChange={(scopeText) => setAbout({ scopeText })} multiline rows={4} />
        <TextField label="Core Statement Blockquote" value={about.statementQuote} onChange={(statementQuote) => setAbout({ statementQuote })} multiline rows={2} />
        <TextField label="Quote Subtext" value={about.statementSubtext} onChange={(statementSubtext) => setAbout({ statementSubtext })} multiline rows={2} />
      </SectionGroup>

      <SectionGroup groupId="about-sectors" title="Construction Sectors 3D Showcase Header">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Sectors Eyebrow" value={about.sectorsEyebrow} onChange={(sectorsEyebrow) => setAbout({ sectorsEyebrow })} />
          <TextField label="Sectors Heading" value={about.sectorsHeading} onChange={(sectorsHeading) => setAbout({ sectorsHeading })} />
        </div>
        <TextField label="Sectors Subtitle" value={about.sectorsSubtitle} onChange={(sectorsSubtitle) => setAbout({ sectorsSubtitle })} multiline rows={2} />
      </SectionGroup>

      <EntityListEditor
        groupId="about-sectors"
        title="Construction Sectors Showcase (3D Coverflow + Images)"
        items={about.sectors}
        onChange={(sectors) => setAbout({ sectors })}
        createNew={() => ({
          id: `sec-${Date.now()}`,
          num: String(about.sectors.length + 1).padStart(2, '0'),
          name: 'New Construction Sector',
          desc: 'Sector detailing capabilities description.',
          image: '/about us/commercial buildings.webp',
          tag: 'Steel Sector',
        })}
        getTitle={(s) => `${s.num}. ${s.name}`}
        getSubtitle={(s) => s.tag}
        addButtonLabel="Add Sector Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Number" value={item.num} onChange={(num) => update({ num })} />
              <TextField label="Sector Name" value={item.name} onChange={(name) => update({ name })} />
              <TextField label="Tag Badge" value={item.tag} onChange={(tag) => update({ tag })} />
            </div>
            <TextField label="Description" value={item.desc} onChange={(desc) => update({ desc })} multiline rows={2} />
            <ImageField label="Sector Image" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="about-stats"
        title="About Page Key Capability Stats (Single Line Row)"
        items={about.stats ?? []}
        onChange={(stats) => setAbout({ stats })}
        createNew={() => ({
          id: `ab-s-${Date.now()}`,
          value: '100%',
          label: 'New Capability Metric',
          description: 'Short detail about quality or turnaround.',
          color: '#0099ff',
        })}
        getTitle={(s) => `${s.value} — ${s.label}`}
        addButtonLabel="Add About Stat Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Headline / Value" value={item.value} onChange={(value) => update({ value })} />
              <TextField label="Title / Label" value={item.label} onChange={(label) => update({ label })} />
              <ColorField label="Top Accent Color" value={item.color ?? '#0099ff'} onChange={(color) => update({ color })} />
            </div>
            <TextField label="Description" value={item.description ?? ''} onChange={(description) => update({ description })} multiline rows={2} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="about-highlights"
        title="Technology Benchmark Pillars"
        items={about.highlights}
        onChange={(highlights) => setAbout({ highlights })}
        createNew={() => ({ id: `ab-${Date.now()}`, value: 'New Benchmark', label: 'Category', description: 'Highlight detail.', color: '#0099ff' })}
        getTitle={(h) => `${h.value} — ${h.label}`}
        addButtonLabel="Add Benchmark Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Heading / Value" value={item.value} onChange={(value) => update({ value })} />
              <TextField label="Label" value={item.label} onChange={(label) => update({ label })} />
              <ColorField label="Accent Color" value={item.color ?? '#0099ff'} onChange={(color) => update({ color })} />
            </div>
            <TextField label="Description" value={item.description ?? ''} onChange={(description) => update({ description })} multiline rows={2} />
          </div>
        )}
      />
    </div>
  );
};

export const ServicesEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { services } = draft;
  const setServices = (patch: Partial<CmsConfig['services']>) =>
    updateDraft((prev) => ({ ...prev, services: { ...prev.services, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup
        groupId="services-header"
        title="Services Page Header & Vertical Timeline Overview"
        subtitle="Edit the Services header badge, title, and short summary sentence shown above the alternating vertical timeline."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Header Badge (CMS Label)"
            value={services.header.badge}
            onChange={(badge) => setServices({ header: { ...services.header, badge } })}
          />
          <TextField
            label="Header Title (CMS Label)"
            value={services.header.title}
            onChange={(title) => setServices({ header: { ...services.header, title } })}
          />
        </div>
        <TextField
          label="Header Subtitle (Summary Sentence)"
          value={services.header.subtitle}
          onChange={(subtitle) => setServices({ header: { ...services.header, subtitle } })}
          multiline
          rows={2}
        />
      </SectionGroup>

      <EntityListEditor
        groupId="services-cards"
        title="Services Vertical Timeline Milestones (Image & Exact Paragraphs)"
        items={services.services}
        onChange={(list) => setServices({ services: list })}
        createNew={() => ({
          id: `srv-${Date.now()}`,
          num: String(services.services.length + 1).padStart(2, '0'),
          title: 'New Engineering Service',
          tag: 'Services',
          headline: '',
          paragraphs: ['Enter the exact service description paragraph.'],
          compliance: '',
          deliverables: [],
          image: '/serve/Structural Steel Detailing.webp',
          color: '#0099ff',
          badge: 'Service',
        })}
        getTitle={(s) => `${s.num}. ${s.title}`}
        getSubtitle={(s) => `${s.paragraphs.length} paragraph${s.paragraphs.length === 1 ? '' : 's'}`}
        addButtonLabel="Add New Service Milestone"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Step Num" value={item.num} onChange={(num) => update({ num })} />
              <TextField label="Service Title" value={item.title} onChange={(title) => update({ title })} />
              <ColorField label="Accent Color" value={item.color} onChange={(color) => update({ color })} />
            </div>
            <StringListEditor
              label="Description Paragraphs"
              items={item.paragraphs}
              onChange={(paragraphs) => update({ paragraphs })}
              addLabel="Add Paragraph"
            />
            <ImageField label="Service Drawing / Photo" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />
    </div>
  );
};
