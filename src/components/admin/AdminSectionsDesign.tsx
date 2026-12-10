import React from 'react';
import type { CmsConfig } from '../../cms/types';
import {
  SectionGroup,
  TextField,
  ColorField,
  SliderField,
  ToggleField,
  SegmentedControl,
  ImageField,
  StringListEditor,
  EntityListEditor,
} from './AdminControls';

interface EditorProps {
  draft: CmsConfig;
  updateDraft: (updater: (prev: CmsConfig) => CmsConfig) => void;
}

const FONT_OPTIONS = [
  { label: 'Sora (Default Display)', value: '"Sora", "Archivo", "Manrope", system-ui, sans-serif' },
  { label: 'Archivo (Industrial Geometric)', value: '"Archivo", "Manrope", system-ui, sans-serif' },
  { label: 'Manrope (Modern Tech)', value: '"Manrope", system-ui, -apple-system, sans-serif' },
  { label: 'Instrument Serif (Editorial)', value: '"Instrument Serif", Georgia, serif' },
  { label: 'JetBrains Mono (Engineering)', value: '"JetBrains Mono", monospace' },
  { label: 'System Clean Sans', value: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' },
];

export const DesignAndPhoneSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { design, phoneUi } = draft;
  const setDesign = (patch: Partial<CmsConfig['design']>) =>
    updateDraft((prev) => ({ ...prev, design: { ...prev.design, ...patch } }));
  const setPhone = (patch: Partial<CmsConfig['phoneUi']>) =>
    updateDraft((prev) => ({ ...prev, phoneUi: { ...prev.phoneUi, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup title="Brand & UI Palette Colors" subtitle="Controls CSS color variables across buttons, accents, backgrounds, and card borders.">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <ColorField label="Primary Brand Blue" value={design.primaryBlue} onChange={(primaryBlue) => setDesign({ primaryBlue })} />
          <ColorField label="Accent Action Orange" value={design.accentOrange} onChange={(accentOrange) => setDesign({ accentOrange })} />
          <ColorField label="QA Verification Green" value={design.brandGreen} onChange={(brandGreen) => setDesign({ brandGreen })} />
          <ColorField label="Deep Navy / Ink" value={design.inkNavy} onChange={(inkNavy) => setDesign({ inkNavy })} />
          <ColorField label="Page Background" value={design.pageBg} onChange={(pageBg) => setDesign({ pageBg })} />
          <ColorField label="Card Surface" value={design.cardBg} onChange={(cardBg) => setDesign({ cardBg })} />
          <ColorField label="Card Steel Border" value={design.cardBorder} onChange={(cardBorder) => setDesign({ cardBorder })} />
        </div>
      </SectionGroup>

      <SectionGroup title="Typography, Fonts & Readability" subtitle="Choose heading/body fonts, casing, line spacing, and scale across the site.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="block text-xs font-semibold text-slate-700">Display / Headings Font</span>
            <select
              value={design.displayFont}
              onChange={(e) => setDesign({ displayFont: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#0099ff]"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.label} value={f.value}>{f.label}</option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="block text-xs font-semibold text-slate-700">Body Copy Font</span>
            <select
              value={design.bodyFont}
              onChange={(e) => setDesign({ bodyFont: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#0099ff]"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.label} value={f.value}>{f.label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <SegmentedControl
            label="Heading Text Casing"
            value={design.headingCase}
            options={[
              { value: 'uppercase', label: 'UPPERCASE' },
              { value: 'capitalize', label: 'Title Case' },
              { value: 'none', label: 'Natural' },
            ]}
            onChange={(headingCase) => setDesign({ headingCase })}
          />
          <SliderField label="Global Font Scale" value={design.fontScalePercent} min={85} max={120} unit="%" onChange={(fontScalePercent) => setDesign({ fontScalePercent })} />
          <SliderField label="Body Line Height" value={design.lineHeight} min={1.35} max={1.95} step={0.05} onChange={(lineHeight) => setDesign({ lineHeight })} />
        </div>
      </SectionGroup>

      <SectionGroup title="Cards, Sizing & Section Layout Style" subtitle="Adjust card corner roundness, padding size, shadow depth, border stripes, and desktop spacing.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SliderField label="Card Corner Radius" value={design.cardRadiusPx} min={4} max={36} unit="px" onChange={(cardRadiusPx) => setDesign({ cardRadiusPx })} />
          <SliderField label="Card Border Width" value={design.cardBorderWidthPx} min={0} max={4} unit="px" onChange={(cardBorderWidthPx) => setDesign({ cardBorderWidthPx })} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <SegmentedControl
            label="Card Size / Padding"
            value={design.cardPadding}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'standard', label: 'Standard' },
              { value: 'spacious', label: 'Spacious' },
            ]}
            onChange={(cardPadding) => setDesign({ cardPadding })}
          />
          <SegmentedControl
            label="Card Shadow Depth"
            value={design.cardShadow}
            options={[
              { value: 'none', label: 'Flat' },
              { value: 'subtle', label: 'Subtle' },
              { value: 'elevated', label: 'Elevated' },
            ]}
            onChange={(cardShadow) => setDesign({ cardShadow })}
          />
          <SegmentedControl
            label="Card Accent Stripe"
            value={design.cardAccentStripe}
            options={[
              { value: 'top', label: 'Top' },
              { value: 'left', label: 'Left' },
              { value: 'none', label: 'None' },
            ]}
            onChange={(cardAccentStripe) => setDesign({ cardAccentStripe })}
          />
          <SegmentedControl
            label="Section Spacing"
            value={design.sectionSpacing}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'normal', label: 'Normal' },
              { value: 'wide', label: 'Wide' },
            ]}
            onChange={(sectionSpacing) => setDesign({ sectionSpacing })}
          />
        </div>

        <div className="space-y-4 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900">Reveal &amp; Card Motion Duration (Seconds)</h4>
              <p className="text-[11px] text-slate-500">
                Select exact timing in seconds (0.5s fast or 2.0s–5.0s smooth glide) across cards, sections, and carousels.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                try {
                  const ch = new BroadcastChannel('3axial-cms-preview-v1');
                  ch.postMessage({ type: 'REPLAY_ANIMATIONS' });
                  ch.close();
                } catch {
                  // ignore channel errors
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-[#0099ff]/10 hover:bg-[#0099ff] text-[#0099ff] hover:text-white border border-[#0099ff]/30 text-[11px] font-bold transition-colors cursor-pointer"
            >
              Replay Animations in Preview
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <SliderField
              label="Reveal &amp; Transition Duration"
              value={design.animationSeconds ?? 0.7}
              min={0.5}
              max={5}
              step={0.5}
              unit="s"
              onChange={(animationSeconds) =>
                setDesign({
                  animationSeconds,
                  cardAnimationSpeed: Number((animationSeconds / 0.7).toFixed(2)),
                })
              }
            />
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">Quick Duration Presets</span>
              <div className="flex flex-wrap gap-1.5">
                {[0.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((sec) => {
                  const active = Math.abs((design.animationSeconds ?? 0.7) - sec) < 0.05;
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() =>
                        setDesign({
                          animationSeconds: sec,
                          cardAnimationSpeed: Number((sec / 0.7).toFixed(2)),
                        })
                      }
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0099ff] text-white border-[#0099ff] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0099ff]'
                      }`}
                    >
                      {sec}s
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2 border-t border-slate-100">
            <SliderField
              label="Showcase Deck Auto-Advance Interval"
              value={design.autoSlideSeconds ?? 3}
              min={0.5}
              max={5}
              step={0.5}
              unit="s"
              onChange={(autoSlideSeconds) => setDesign({ autoSlideSeconds })}
            />
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">Auto-Scroll Interval Presets (Testimonials fixed at 3s)</span>
              <div className="flex flex-wrap gap-1.5">
                {[0.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((sec) => {
                  const active = Math.abs((design.autoSlideSeconds ?? 3) - sec) < 0.05;
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setDesign({ autoSlideSeconds: sec })}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#f47106] text-white border-[#f47106] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#f47106]'
                      }`}
                    >
                      {sec}s
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2 border-t border-slate-100">
            <SegmentedControl
              label="Desktop Showcase Columns"
              value={design.desktopGridCols}
              options={[
                { value: 2, label: '2 Columns' },
                { value: 3, label: '3 Columns' },
                { value: 4, label: '4 Columns' },
              ]}
              onChange={(desktopGridCols) => setDesign({ desktopGridCols })}
            />
            <ToggleField
              label="Center Last Odd Card(s) in Adaptive Rows"
              checked={design.centerOddCards ?? true}
              onChange={(centerOddCards) => setDesign({ centerOddCards })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <ToggleField label="Show Architectural Background Texture" checked={design.showBackdropTexture} onChange={(showBackdropTexture) => setDesign({ showBackdropTexture })} />
          <SliderField label="Background Texture Opacity" value={Math.round(design.backdropOpacity * 100)} min={0} max={45} unit="%" onChange={(pct) => setDesign({ backdropOpacity: pct / 100 })} />
        </div>
        <ImageField label="Global Page Backdrop Image" value={design.backdropImage} onChange={(backdropImage) => setDesign({ backdropImage })} />
      </SectionGroup>

      <SectionGroup title="Phone UI & Responsive Orientation Controls" subtitle="Control mobile grid layout, phone portrait/landscape orientation, header badges, and touch density. Test any width live using the Resize slider in the preview toolbar.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SegmentedControl
            label="Phone Card Layout"
            value={phoneUi.phoneLayout}
            options={[
              { value: 'stack', label: 'Vertical Stack' },
              { value: 'grid-2', label: '2-Column Grid' },
              { value: 'scroll', label: 'Swipe Strip' },
            ]}
            onChange={(phoneLayout) => setPhone({ phoneLayout })}
          />
          <SegmentedControl
            label="Phone Orientation Mode"
            value={phoneUi.phoneOrientation}
            options={[
              { value: 'auto', label: 'Auto Adapt' },
              { value: 'portrait', label: 'Portrait Lock' },
              { value: 'landscape', label: 'Landscape Fit' },
            ]}
            onChange={(phoneOrientation) => setPhone({ phoneOrientation })}
          />
          <SegmentedControl
            label="Phone Header Density"
            value={phoneUi.phoneHeaderMode}
            options={[
              { value: 'compact', label: 'Compact Logo' },
              { value: 'full', label: 'All Badges' },
              { value: 'minimal', label: 'Minimal' },
            ]}
            onChange={(phoneHeaderMode) => setPhone({ phoneHeaderMode })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <SliderField label="Mobile Font Scale" value={phoneUi.mobileFontScalePercent} min={85} max={118} unit="%" onChange={(mobileFontScalePercent) => setPhone({ mobileFontScalePercent })} />
          <ToggleField label="Compact Cards on Phone" checked={phoneUi.mobileCompactCards} onChange={(mobileCompactCards) => setPhone({ mobileCompactCards })} />
          <ToggleField label="Hide Bottom Hero Ticker on Phone" checked={phoneUi.hideHeroTickerOnPhone} onChange={(hideHeroTickerOnPhone) => setPhone({ hideHeroTickerOnPhone })} />
        </div>
      </SectionGroup>
    </div>
  );
};

export const ChromeSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { chrome } = draft;
  const setChrome = (patch: Partial<CmsConfig['chrome']>) =>
    updateDraft((prev) => ({ ...prev, chrome: { ...prev.chrome, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="chrome-topbar" title="TopBar & Header Identity" subtitle="Phone, email, navbar logos, credentials, and action CTA displayed across every page.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <TextField label="Direct Phone Number" value={chrome.phone} onChange={(phone) => setChrome({ phone })} />
          <TextField label="Official Email Address" value={chrome.email} onChange={(email) => setChrome({ email })} />
          <TextField label="Header Enquire Button Label" value={chrome.enquireButtonLabel} onChange={(enquireButtonLabel) => setChrome({ enquireButtonLabel })} />
        </div>

        <StringListEditor label="TopBar Credential Strip Badges" items={chrome.topBarBadges} onChange={(topBarBadges) => setChrome({ topBarBadges })} addLabel="Add Badge" />

        <div className="grid grid-cols-1 gap-3">
          <ImageField label="Header Brand Logo" value={chrome.headerLogo} onChange={(headerLogo) => setChrome({ headerLogo })} />
          <ImageField label="AISC Certification Badge" value={chrome.aiscBadge} onChange={(aiscBadge) => setChrome({ aiscBadge })} />
          <ImageField label="NISD Certification Badge" value={chrome.nisdBadge} onChange={(nisdBadge) => setChrome({ nisdBadge })} />
        </div>
      </SectionGroup>

      <EntityListEditor
        title="Navigation Tabs (Show / Hide / Rename / Reorder)"
        items={chrome.navItems}
        onChange={(navItems) => setChrome({ navItems })}
        createNew={() => ({ id: `custom-${Date.now()}`, label: 'New Tab', visible: true })}
        getTitle={(item) => `${item.label} (${item.id})`}
        getSubtitle={(item) => (item.visible ? 'Visible' : 'Hidden')}
        addButtonLabel="Add Nav Item"
        renderItemEditor={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <TextField label="Navigation Label" value={item.label} onChange={(label) => update({ label })} />
            <ToggleField label="Show Tab in Header & Footer" checked={item.visible} onChange={(visible) => update({ visible })} />
          </div>
        )}
      />

      <SectionGroup groupId="chrome-footer" title="Footer Content, CTA & Legal" subtitle="Controls the closing CTA banner, company bio, capability chips, and copyright notice.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Footer CTA Eyebrow" value={chrome.footerCtaEyebrow} onChange={(footerCtaEyebrow) => setChrome({ footerCtaEyebrow })} />
          <TextField label="Footer CTA Button" value={chrome.footerCtaButton} onChange={(footerCtaButton) => setChrome({ footerCtaButton })} />
        </div>
        <TextField label="Footer CTA Headline" value={chrome.footerCtaTitle} onChange={(footerCtaTitle) => setChrome({ footerCtaTitle })} />
        <TextField label="Footer CTA Tagline Quote" value={chrome.footerCtaQuote} onChange={(footerCtaQuote) => setChrome({ footerCtaQuote })} />
        <TextField label="Footer Company Bio" value={chrome.footerBio} onChange={(footerBio) => setChrome({ footerBio })} multiline rows={3} />
        <StringListEditor label="Footer Certification Chips" items={chrome.footerChips} onChange={(footerChips) => setChrome({ footerChips })} addLabel="Add Chip" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ImageField label="Footer Primary Logo" value={chrome.footerLogo} onChange={(footerLogo) => setChrome({ footerLogo })} />
          <TextField label="Copyright Text" value={chrome.footerCopyright} onChange={(footerCopyright) => setChrome({ footerCopyright })} />
        </div>
      </SectionGroup>
    </div>
  );
};
