import React, { useState, useRef } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Upload,
  ArrowUp,
  ArrowDown,
  X,
  Image as ImageIcon,
  Film,
  FileText,
} from 'lucide-react';
import { compressUploadedImage } from '../../cms/storage';
import { saveMediaBlob, useResolvedMediaUrl, formatMediaDisplayLabel } from '../../cms/mediaStore';

export const SectionGroup: React.FC<{
  title: string;
  subtitle?: string;
  groupId?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, groupId, rightSlot, children }) => (
  <div
    data-cms-group={groupId}
    className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs transition-all duration-300"
  >
    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
      <div>
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {rightSlot}
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

export const TextField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  hint?: string;
}> = ({ label, value, onChange, multiline, rows = 3, placeholder, hint }) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-slate-700">{label}</span>
    {multiline ? (
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-colors"
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-colors"
      />
    )}
    {hint && <span className="block text-[11px] text-slate-400">{hint}</span>}
  </label>
);

export const ColorField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-slate-700">{label}</span>
    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1.5 pr-2.5">
      <input
        type="color"
        value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#0099ff'}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-7 rounded-lg cursor-pointer border-0 bg-transparent p-0"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-xs font-mono text-slate-800 focus:outline-none"
      />
    </div>
  </label>
);

export const SliderField: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
}> = ({ label, value, min, max, step = 1, unit = '', onChange }) => (
  <label className="block space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <span className="font-semibold text-slate-700">{label}</span>
      <span className="font-mono font-bold text-[#0099ff]">
        {value}
        {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#0099ff] cursor-pointer"
    />
  </label>
);

export const ToggleField: React.FC<{
  label: string;
  description?: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-colors"
  >
    <div>
      <span className="block text-xs font-semibold text-slate-800">{label}</span>
      {description && <span className="block text-[11px] text-slate-500 mt-0.5">{description}</span>}
    </div>
    <span
      className={`w-10 h-5.5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
        checked ? 'bg-[#0099ff] justify-end' : 'bg-slate-300 justify-start'
      }`}
    >
      <span className="w-4.5 h-4.5 rounded-full bg-white shadow-xs block" />
    </span>
  </button>
);

export function SegmentedControl<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (val: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-semibold text-slate-700">{label}</span>
      <div className="grid grid-flow-col auto-cols-fr gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                active
                  ? 'bg-white text-[#0099ff] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const PRESET_ASSETS = [
  { label: 'Select built-in asset...', value: '' },
  { label: 'Hero Poster Frame', value: '/hero-banner-2026-poster.webp' },
  { label: 'Steel Backdrop', value: '/steel-construction-bg.webp' },
  { label: 'Contact Video Poster', value: '/contact us/poster.webp' },
  { label: 'Vision Image', value: '/vision.webp' },
  { label: 'Mission Image', value: '/mission.webp' },
  { label: '3 Axial Logo', value: '/uploads/2025/06/3axial-logo.webp' },
  { label: 'Team: Jagatheesh R', value: '/uploads/2025/07/jagatheesh-r.webp' },
  { label: 'Team: Jamuna Kumar', value: '/uploads/2025/07/jamuna-kumar.webp' },
  { label: 'Service: Estimation', value: '/serve/Estimation.webp' },
  { label: 'Service: Structural', value: '/serve/Structural Steel Detailing.webp' },
  { label: 'Service: Misc Steel', value: '/serve/Miscellaneous Steel Detailing.webp' },
  { label: 'Service: Joist & Deck', value: '/serve/Joist & Deck Detailing.webp' },
  { label: 'Service: Connection', value: '/serve/Connection Design & Stamping.webp' },
  { label: 'Service: R&D', value: '/serve/Research & Development.webp' },
  { label: 'Project: St. Tammany', value: '/projects/St. Tammany Fire Station preview.webp' },
  { label: 'Project: Campbell Bldg', value: '/projects/The Campbell Bldg.B preview.webp' },
  { label: 'Project: Yukon Retail', value: '/projects/Yukon 10th Retail Store preview.webp' },
  { label: 'Project: Camden Park', value: '/projects/Camden Park preview.webp' },
  { label: 'Project: FBC Newcastle', value: '/projects/First Baptist Church Newcastle preview.webp' },
  { label: 'Project: One Core Health', value: '/projects/One core health hospital preview.webp' },
  { label: 'Project: River Parishes CC', value: '/projects/River parishes community college preview.webp' },
  { label: 'Project: Bronx Animal Care', value: '/projects/Bronx Animal Care preview.webp' },
];

const PRESET_VIDEOS = [
  { label: 'Select built-in video...', value: '' },
  { label: 'Hero Background Film (3 Axial)', value: '/hero-banner-2026.mp4' },
  { label: 'Contact Corporate Film', value: "/contact us/Strength. Accuracy. Speed - That's 3 Axial.mp4" },
];

const PRESET_PDFS = [
  { label: 'Select built-in PDF...', value: '' },
  { label: 'Corporate Brochure (32 Pages)', value: '/brochure.pdf' },
];

export const ImageField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const resolvedThumb = useResolvedMediaUrl(value);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressUploadedImage(file, 1100, 0.82);
      onChange(dataUrl);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-1.5 min-w-0">
      {label && <span className="block text-xs font-semibold text-slate-700">{label}</span>}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden min-w-0">
        <div className="w-16 h-14 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center p-1">
          {resolvedThumb ? (
            <img src={resolvedThumb} alt={label || 'Image'} className="w-full h-full object-contain" />
          ) : (
            <ImageIcon className="w-5 h-5 text-slate-300" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-mono text-slate-700 truncate">
            {value ? formatMediaDisplayLabel(value) : 'No image selected'}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0099ff] hover:bg-[#007acc] text-white text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Upload className="w-3 h-3" />
              <span>{busy ? 'Uploading...' : 'Upload Image'}</span>
            </button>

            <select
              value=""
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="min-w-0 max-w-full flex-1 sm:flex-initial px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700 focus:outline-none focus:border-[#0099ff] truncate"
            >
              {PRESET_ASSETS.map((a) => (
                <option key={a.label} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const VideoField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const previewSrc = useResolvedMediaUrl(value);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setErrMsg(null);
    try {
      const ref = await saveMediaBlob(file);
      onChange(ref);
    } catch {
      setErrMsg('Failed to store video file locally.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-1.5 min-w-0">
      <span className="block text-xs font-semibold text-slate-700">{label}</span>
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden min-w-0">
        <div className="w-20 h-14 rounded-lg bg-slate-900 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
          {previewSrc ? (
            <video
              key={previewSrc}
              src={previewSrc}
              muted
              playsInline
              loop
              autoPlay
              className="w-full h-full object-cover"
            />
          ) : (
            <Film className="w-5 h-5 text-slate-400" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-mono text-slate-700 truncate">
            {value ? formatMediaDisplayLabel(value) : 'No video selected'}
          </div>
          {errMsg && <p className="text-[11px] text-red-600 font-semibold">{errMsg}</p>}
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <input
              ref={fileRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0099ff] hover:bg-[#007acc] text-white text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Upload className="w-3 h-3" />
              <span>{busy ? 'Saving Video...' : 'Upload Video'}</span>
            </button>

            <select
              value=""
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="min-w-0 max-w-full flex-1 sm:flex-initial px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700 focus:outline-none focus:border-[#0099ff] truncate"
            >
              {PRESET_VIDEOS.map((a) => (
                <option key={a.label} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PdfFileField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const ref = await saveMediaBlob(file);
      onChange(ref);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-1.5 min-w-0">
      <span className="block text-xs font-semibold text-slate-700">{label}</span>
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden min-w-0">
        <div className="w-16 h-14 rounded-lg bg-white border border-slate-200 shrink-0 flex items-center justify-center">
          <FileText className={`w-5 h-5 ${value ? 'text-[#0099ff]' : 'text-slate-300'}`} />
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-mono text-slate-700 truncate">
            {value ? formatMediaDisplayLabel(value) : 'No PDF selected'}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0099ff] hover:bg-[#007acc] text-white text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Upload className="w-3 h-3" />
              <span>{busy ? 'Saving PDF...' : 'Upload PDF'}</span>
            </button>

            <select
              value=""
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="min-w-0 max-w-full flex-1 sm:flex-initial px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-700 focus:outline-none focus:border-[#0099ff] truncate"
            >
              {PRESET_PDFS.map((a) => (
                <option key={a.label} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ImageListField: React.FC<{
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
}> = ({ label, items, onChange }) => {
  const multiRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusy(true);
    try {
      const compressed = await Promise.all(
        files.map((file) => compressUploadedImage(file, 1100, 0.82))
      );
      onChange([...items, ...compressed]);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const move = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= items.length) return;
    const copy = [...items];
    const [picked] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, picked);
    onChange(copy);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={multiRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleMultiUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => multiRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0099ff] hover:bg-[#007acc] text-white text-[11px] font-semibold cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            <span>{busy ? 'Uploading...' : 'Upload Sub-Image(s)'}</span>
          </button>
          <button
            type="button"
            onClick={() => onChange([...items, ''])}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0099ff]/10 text-[#0099ff] text-[11px] font-semibold cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>Add Slot</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {items.map((imgUrl, idx) => (
          <div key={idx} className="space-y-1.5 p-2 rounded-xl border border-slate-200/80 bg-white">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-mono font-bold text-slate-500">
                Sub-Image #{idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  title="Move earlier"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => move(idx, 1)}
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  title="Move later"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                  className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  title="Remove sub-image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <ImageField
              label=""
              value={imgUrl}
              onChange={(nextUrl) => {
                const copy = [...items];
                copy[idx] = nextUrl;
                onChange(copy);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const StringListEditor: React.FC<{
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
}> = ({ label, items, onChange, addLabel = 'Add Item' }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <button
        type="button"
        onClick={() => onChange([...items, ''])}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0099ff]/10 text-[#0099ff] text-[11px] font-semibold"
      >
        <Plus className="w-3 h-3" />
        <span>{addLabel}</span>
      </button>
    </div>
    <div className="space-y-1.5">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const copy = [...items];
              copy[i] = e.target.value;
              onChange(copy);
            }}
            className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#0099ff] focus:bg-white"
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
            title="Remove item"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  </div>
);

export function EntityListEditor<T extends { id?: string }>({
  title,
  groupId,
  items,
  onChange,
  createNew,
  getTitle,
  getSubtitle,
  renderItemEditor,
  addButtonLabel = 'Add Item',
}: {
  title: string;
  groupId?: string;
  items: T[];
  onChange: (next: T[]) => void;
  createNew: () => T;
  getTitle: (item: T, idx: number) => string;
  getSubtitle?: (item: T) => string;
  renderItemEditor: (item: T, updateItem: (patch: Partial<T>) => void, idx: number) => React.ReactNode;
  addButtonLabel?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChange(copy);
    setOpenIndex(target);
  };

  return (
    <div
      data-cms-group={groupId}
      className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs transition-all duration-300"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {title} <span className="ml-1 text-xs font-mono text-slate-400">({items.length})</span>
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            const next = [...items, createNew()];
            onChange(next);
            setOpenIndex(next.length - 1);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#f47106] hover:bg-[#dc6000] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-slate-500 py-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
          No items yet. Click “{addButtonLabel}” to create one.
        </p>
      ) : (
        <div className="space-y-2.5">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id ?? idx}
                className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/60"
              >
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex-1 min-w-0 flex items-center gap-2 text-left cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#0099ff] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {getTitle(item, idx)}
                    </span>
                    {getSubtitle && (
                      <span className="hidden sm:inline text-[11px] text-slate-400 font-mono truncate">
                        {getSubtitle(item)}
                      </span>
                    )}
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => move(idx, -1)}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => move(idx, 1)}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = items.filter((_, i) => i !== idx);
                        onChange(next);
                        if (openIndex === idx) setOpenIndex(null);
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                      title="Delete Item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="p-4 border-t border-slate-200 bg-white space-y-3">
                    {renderItemEditor(
                      item,
                      (patch) => {
                        const copy = [...items];
                        copy[idx] = { ...item, ...patch };
                        onChange(copy);
                      },
                      idx
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
