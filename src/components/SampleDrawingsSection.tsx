import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import type { SampleDrawing } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface SampleDrawingsSectionProps {
  onOpenBrochure?: () => void;
}

export const SampleDrawingsSection: React.FC<SampleDrawingsSectionProps> = ({ onOpenBrochure }) => {
  const { config } = useSiteConfig();
  const { drawings } = config;
  const [filter, setFilter] = useState<'all' | 'shop' | 'ab' | 'structural' | 'misc'>('all');
  const [activeDrawing, setActiveDrawing] = useState<SampleDrawing | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const filteredDrawings = drawings.drawings.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const handleDownloadBrochure = () => {
    if (onOpenBrochure) {
      onOpenBrochure();
    } else {
      window.open('/brochure.pdf', '_blank', 'noopener,noreferrer');
    }
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="shell">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <ScrollReveal delay={0}>
          <p className="eyebrow mb-2">
            {drawings.sectionEyebrow}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <h2 className="display-md">
            {drawings.sectionHeading}<span className="dot">.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="lede text-sm mt-3">
            {drawings.sectionSubtitle}
          </p>
        </ScrollReveal>
      </div>

      {/* Category Controls & Download Brochure Button */}
      <ScrollReveal delay={0.08} className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-4 sm:p-5 shadow-xs mb-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {[
              { id: 'all', label: 'All Samples' },
              { id: 'shop', label: 'Shop Drawings' },
              { id: 'ab', label: 'AB & Embed Plans' },
              { id: 'structural', label: 'Structural Steel' },
              { id: 'misc', label: 'Miscellaneous Steel' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all ${
                  filter === cat.id
                    ? 'bg-[#0099ff] text-white shadow-xs'
                    : 'bg-[#fdfdfe] text-slate-700 hover:text-slate-950 border border-[#929da7]/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadBrochure}
            className="btn btn-accent flex-shrink-0"
          >
            {downloaded ? (
              <span>Brochure Preview Open</span>
            ) : (
              <>
                <span>{drawings.downloadButtonLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </>
            )}
          </button>
        </div>
      </ScrollReveal>

      {/* Drawing Grid */}
      <div className="ag-grid ag-user-cols ag-gap-md sm:ag-cols-2 lg:ag-cols-3">
        {filteredDrawings.map((draw, idx) => (
          <ScrollReveal
            key={draw.id}
            delay={(idx % 3) * 0.08}
            data-drag-list="drawings.drawings"
            data-drag-index={drawings.drawings.findIndex((d) => d.id === draw.id)}
            data-drag-label={draw.title}
            className={`group rounded-3xl bg-[#fdfdfe] border border-[#929da7]/35 shadow-xs overflow-hidden flex flex-col justify-between cursor-pointer hover:border-[#0099ff] transition-all border-t-4 ${
              idx % 2 === 0 ? 'border-t-[#0099ff]' : 'border-t-[#f47106]'
            }`}
          >
            <div onClick={() => setActiveDrawing(draw)} className="h-full flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/11] overflow-hidden bg-slate-950">
                <img
                  src={draw.image}
                  alt={draw.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-white bg-slate-900/85 px-3 py-1 rounded-full border border-white/20">
                    {draw.category.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <span className="label text-[#0099ff] block mb-1">
                  Tekla Deliverable Sheet
                </span>
                <h3 className="font-display font-medium text-lg text-slate-900 mb-3 group-hover:text-[#0099ff] transition-colors leading-snug">
                  {draw.title}
                </h3>
                
                <div className="flex items-center justify-between text-xs pt-4 border-t border-[#929da7]/20">
                  <span className="text-slate-500 font-mono text-[11px]">
                    PDF / DWG Vector Sheet
                  </span>
                  <span className="link-line text-xs font-mono font-medium text-[#0099ff] group-hover:text-[#f47106]">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Lightbox Drawing Sheet Modal */}
      <AnimatePresence>
        {activeDrawing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-8 border border-slate-200 shadow-2xl relative">
              <button
                onClick={() => setActiveDrawing(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6 bg-slate-900 border border-slate-200">
                <img
                  src={activeDrawing.image}
                  alt={activeDrawing.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-medium text-xl text-slate-900">{activeDrawing.title}</h3>
                  <span className="label text-[#0099ff] mt-1 block">AISC / CISC Fabrication Ready Format</span>
                </div>

                <button
                  onClick={() => setActiveDrawing(null)}
                  className="btn btn-primary"
                >
                  <span>Close Preview</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
