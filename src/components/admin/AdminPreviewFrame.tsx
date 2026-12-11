import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone, Tablet, RotateCw, MousePointerClick, Play, SlidersHorizontal } from 'lucide-react';

import type { CmsConfig } from '../../cms/types';

export type PreviewViewport = 'desktop' | 'tablet' | 'phone-portrait' | 'phone-landscape' | 'custom';

interface AdminPreviewFrameProps {
  viewport: PreviewViewport;
  onChangeViewport: (vp: PreviewViewport) => void;
  previewTab: string;
  onChangeTab: (tab: string) => void;
  draftConfig?: CmsConfig;
}

const PREVIEW_CHANNEL = '3axial-cms-preview-v1';

const VIEWPORT_DIMS: Record<Exclude<PreviewViewport, 'custom'>, { w: string; h: string; label: string }> = {
  desktop: { w: '100%', h: '100%', label: 'Desktop (Full)' },
  tablet: { w: '768px', h: '920px', label: 'Tablet (768px)' },
  'phone-portrait': { w: '390px', h: '800px', label: 'Phone Portrait (390×800)' },
  'phone-landscape': { w: '780px', h: '390px', label: 'Phone Landscape (780×390)' },
};

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'drawings', label: 'Drawings' },
  { id: 'team', label: 'Team' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
];

export const AdminPreviewFrame: React.FC<AdminPreviewFrameProps> = ({
  viewport,
  onChangeViewport,
  previewTab,
  onChangeTab,
  draftConfig,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [inspectMode, setInspectMode] = useState(true);
  const [customWidth, setCustomWidth] = useState(420);
  const [customHeight, setCustomHeight] = useState(760);
  // Keep initial iframe src constant so changing tabs navigates smoothly via BroadcastChannel without full page reloads
  const [initialIframeSrc] = useState(
    () => `/?cmsPreview=draft&tab=${encodeURIComponent(previewTab)}`
  );

  const syncIframeState = () => {
    try {
      const ch = new BroadcastChannel(PREVIEW_CHANNEL);
      ch.postMessage({ type: 'NAVIGATE_TAB', tab: previewTab });
      ch.postMessage({ type: 'INSPECTOR_MODE', enabled: inspectMode });
      if (draftConfig) {
        ch.postMessage({ type: 'DRAFT_UPDATE', payload: draftConfig });
      }
      ch.close();
    } catch {
      // ignore channel errors
    }
  };

  useEffect(() => {
    try {
      const ch = new BroadcastChannel(PREVIEW_CHANNEL);
      ch.postMessage({ type: 'NAVIGATE_TAB', tab: previewTab });
      ch.close();
    } catch {
      // ignore channel errors
    }
  }, [previewTab]);

  useEffect(() => {
    try {
      const ch = new BroadcastChannel(PREVIEW_CHANNEL);
      ch.postMessage({ type: 'INSPECTOR_MODE', enabled: inspectMode });
      ch.close();
    } catch {
      // ignore channel errors
    }
  }, [inspectMode]);

  const frameWidth = viewport === 'custom' ? `${customWidth}px` : VIEWPORT_DIMS[viewport].w;
  const frameHeight = viewport === 'custom' ? `${customHeight}px` : VIEWPORT_DIMS[viewport].h;

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
      {/* Preview Toolbar */}
      <div className="px-2.5 sm:px-3 py-2 bg-slate-800/90 border-b border-slate-700 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            <button
              type="button"
              onClick={() => onChangeViewport('desktop')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                viewport === 'desktop' ? 'bg-[#0099ff] text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport('tablet')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                viewport === 'tablet' ? 'bg-[#0099ff] text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport('phone-portrait')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                viewport === 'phone-portrait' ? 'bg-[#0099ff] text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Phone</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport('phone-landscape')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                viewport === 'phone-landscape' ? 'bg-[#0099ff] text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
              title="Phone Landscape Orientation"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Landscape</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport('custom')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                viewport === 'custom' ? 'bg-[#0099ff] text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
              title="Interactive Custom Width & Height Resizer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Resize</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                try {
                  const ch = new BroadcastChannel(PREVIEW_CHANNEL);
                  ch.postMessage({ type: 'REPLAY_ANIMATIONS' });
                  ch.close();
                } catch {
                  // ignore channel errors
                }
              }}
              title="Replay scroll & card entrance animations at current configured speed"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors border bg-slate-700 text-slate-200 border-slate-600 hover:bg-[#0099ff] hover:border-[#0099ff] hover:text-white cursor-pointer"
            >
              <Play className="w-3 h-3" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={() => setInspectMode((v) => !v)}
              title="Toggle Click-to-Edit & Drag-and-Drop Mode vs Normal Link Navigation"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors border cursor-pointer ${
                inspectMode
                  ? 'bg-[#f47106] text-white border-[#f47106]'
                  : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'
              }`}
            >
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>{inspectMode ? 'Select & Drag: ON' : 'Select & Drag: OFF'}</span>
            </button>

            <select
              value={previewTab}
              onChange={(e) => onChangeTab(e.target.value)}
              className="bg-slate-700 border border-slate-600 rounded-lg px-2 py-1 text-[11px] font-mono text-white focus:outline-none"
            >
              {TABS.map((t) => (
                <option key={t.id} value={t.id}>
                  Page: {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Custom Live Resize Controls */}
        {viewport === 'custom' && (
          <div className="flex flex-wrap items-center gap-3 pt-1.5 border-t border-slate-700/80 text-[11px] font-mono text-slate-300">
            <label className="flex items-center gap-2 flex-1 min-w-[140px]">
              <span className="shrink-0 text-slate-400">W: {customWidth}px</span>
              <input
                type="range"
                min={320}
                max={1440}
                step={10}
                value={customWidth}
                onChange={(e) => setCustomWidth(Number(e.target.value))}
                className="w-full accent-[#0099ff] cursor-pointer"
              />
            </label>
            <label className="flex items-center gap-2 flex-1 min-w-[140px]">
              <span className="shrink-0 text-slate-400">H: {customHeight}px</span>
              <input
                type="range"
                min={320}
                max={1000}
                step={10}
                value={customHeight}
                onChange={(e) => setCustomHeight(Number(e.target.value))}
                className="w-full accent-[#f47106] cursor-pointer"
              />
            </label>
          </div>
        )}
      </div>

      {/* Framed Responsive Viewport (also resizable with corner handle when in custom mode) */}
      <div className="flex-1 min-h-0 overflow-auto p-2.5 sm:p-3 flex items-center justify-center bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:18px_18px]">
        <div
          style={{
            width: frameWidth,
            height: frameHeight,
            maxWidth: '100%',
            maxHeight: '100%',
            resize: viewport === 'custom' ? 'both' : 'none',
          }}
          className={`bg-white transition-all duration-300 overflow-hidden shadow-2xl ${
            viewport === 'desktop' || viewport === 'custom'
              ? 'rounded-xl border border-slate-700'
              : 'rounded-[28px] border-[8px] border-slate-800 ring-1 ring-slate-600'
          }`}
        >
          <iframe
            ref={iframeRef}
            title="Draft Live Website Preview"
            src={initialIframeSrc}
            onLoad={syncIframeState}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
};
