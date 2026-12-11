import React, { useState, useRef, useEffect } from 'react';
import {
  Save,
  RotateCcw,
  Undo2,
  Eye,
  EyeOff,
  Download,
  Upload,
  ExternalLink,
  Palette,
  LayoutTemplate,
  Home,
  Info,
  Wrench,
  FolderKanban,
  FileSpreadsheet,
  Users,
  Briefcase,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  Crosshair,
  X,
  ShieldCheck,
  LogOut,
  User,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
} from 'lucide-react';
import { useSiteConfig } from '../../cms/SiteConfigContext';
import type { CmsConfig, HomeSectionKey } from '../../cms/types';
import { logoutSession, type AdminSession } from '../../cms/auth';
import { LOCK_HEARTBEAT_MS, releaseAdminLock, renewAdminLock } from '../../cms/adminLock';
import { AdminLogin } from './AdminLogin';
import { AdminAuditAndUsers } from './AdminAuditAndUsers';
import { DesignAndPhoneSection, ChromeSection } from './AdminSectionsDesign';
import { HomeEditorSection, AboutEditorSection, ServicesEditorSection } from './AdminSectionsPagesA';
import {
  ProjectsEditorSection,
  DrawingsEditorSection,
  TeamEditorSection,
  CareersEditorSection,
  ContactEditorSection,
} from './AdminSectionsPagesB';
import { AdminPreviewFrame, type PreviewViewport } from './AdminPreviewFrame';

type AdminSectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'drawings'
  | 'team'
  | 'careers'
  | 'contact'
  | 'chrome'
  | 'design'
  | 'audit';

interface AdminSectionMeta {
  id: AdminSectionId;
  label: string;
  sublabel: string;
  previewTab?: string;
  adminOnly?: boolean;
  icon: React.FC<{ className?: string }>;
}

const ADMIN_SECTIONS: AdminSectionMeta[] = [
  { id: 'home', label: '01 · Home Page', sublabel: 'Hero, Video, Vision, Stats, Services', previewTab: 'home', icon: Home },
  { id: 'about', label: '02 · About Us', sublabel: 'Story, Benchmarks & 8 Sectors', previewTab: 'about', icon: Info },
  { id: 'services', label: '03 · Services', sublabel: 'Vertical Timeline & 6 Services', previewTab: 'services', icon: Wrench },
  { id: 'projects', label: '04 · Projects', sublabel: 'Scroll Stepper, Grid & Pipeline', previewTab: 'projects', icon: FolderKanban },
  { id: 'drawings', label: '05 · Sample Drawings', sublabel: 'Shop/AB Drawings & QA Notes', previewTab: 'drawings', icon: FileSpreadsheet },
  { id: 'team', label: '06 · Our Team', sublabel: 'Leadership Members & Highlights', previewTab: 'team', icon: Users },
  { id: 'careers', label: '07 · Careers', sublabel: 'Add / Edit / Delete Job Openings', previewTab: 'careers', icon: Briefcase },
  { id: 'contact', label: '08 · Contact Us', sublabel: 'Film, Form, Offices & Brochure PDF', previewTab: 'contact', icon: PhoneCall },
  { id: 'design', label: '09 · Design & Speed UI', sublabel: 'Colors, 0.5s–5s Speed, Cards & Mobile', icon: Palette },
  { id: 'chrome', label: '10 · Header & Footer', sublabel: 'Nav Tabs, Logos, Phone, Email, CTA', icon: LayoutTemplate },
  { id: 'audit', label: '11 · Audit Log & Users', sublabel: 'Change History, Passwords & Add User', adminOnly: true, icon: ShieldCheck },
];

function mutateDraftArray(
  cfg: CmsConfig,
  listPath: string,
  mutator: (arr: unknown[]) => unknown[]
): CmsConfig {
  const next = structuredClone(cfg);
  const parts = listPath.split('.');
  // Walk to parent object holding target array safely
  let cursor: Record<string, unknown> = next as unknown as Record<string, unknown>;
  for (let i = 0; i < parts.length - 1; i++) {
    const child = cursor[parts[i]];
    if (!child || typeof child !== 'object') return cfg;
    cursor = child as Record<string, unknown>;
  }
  const key = parts[parts.length - 1];
  const arr = cursor[key];
  if (!Array.isArray(arr)) return cfg;
  cursor[key] = mutator([...arr]);
  return next;
}

function moveArrayIndex(arr: unknown[], fromIndex: number, toIndex: number): unknown[] {
  if (fromIndex < 0 || fromIndex >= arr.length || toIndex < 0 || toIndex >= arr.length || fromIndex === toIndex) {
    return arr;
  }
  const copy = [...arr];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

const DEFAULT_HOME_SECTION_ORDER: HomeSectionKey[] = [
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

export const AdminPage: React.FC<{ onExitAdmin: () => void }> = ({ onExitAdmin }) => {
  // Always start unauthenticated on mount/refresh so reloads return to Login immediately
  const [session, setSession] = useState<AdminSession | null>(null);
  const {
    draftConfig,
    hasUnsavedChanges,
    updateDraft,
    saveAndPublish,
    discardDraft,
    resetToDefaults,
    importConfig,
  } = useSiteConfig();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('home');
  const [showPreview, setShowPreview] = useState(true);
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [previewTab, setPreviewTab] = useState('home');
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [selectedHint, setSelectedHint] = useState<{
    section: string;
    group: string;
    label: string;
    field: string;
    dragList?: string;
    dragIndex?: number;
    dragSection?: string;
  } | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const notify = (text: string, type: 'ok' | 'err' = 'ok') => {
    setBanner({ type, text });
    window.setTimeout(() => setBanner(null), 4000);
  };

  // Listen for Click-to-Edit & Drag-and-Drop events coming from the live preview iframe
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel('3axial-cms-preview-v1');
    ch.onmessage = (ev: MessageEvent) => {
      if (ev.data?.type === 'SELECT_ELEMENT') {
        const { section, group, label, field, dragList, dragIndex, dragSection } = ev.data as {
          section: AdminSectionId;
          group: string;
          label: string;
          field: string;
          dragList?: string;
          dragIndex?: number;
          dragSection?: string;
        };
        setActiveSection(section);
        setSelectedHint({ section, group, label, field, dragList, dragIndex, dragSection });

        window.setTimeout(() => {
          document.querySelectorAll('.cms-group-highlight').forEach((el) => {
            el.classList.remove('cms-group-highlight');
          });
          const targetEl = document.querySelector<HTMLElement>(`[data-cms-group="${group}"]`);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetEl.classList.add('cms-group-highlight');
            const firstInput = targetEl.querySelector<HTMLElement>('input, textarea, select');
            firstInput?.focus({ preventScroll: true });
          }
        }, 80);
      } else if (ev.data?.type === 'REORDER_ITEMS') {
        const { listPath, fromIndex, toIndex, label } = ev.data as {
          listPath: string;
          fromIndex: number;
          toIndex: number;
          label?: string;
        };
        updateDraft((prev) =>
          mutateDraftArray(prev, listPath, (arr) => moveArrayIndex(arr, fromIndex, toIndex))
        );
        setSelectedHint((prev) =>
          prev && prev.dragList === listPath ? { ...prev, dragIndex: toIndex } : prev
        );
        notify(`Reordered "${label ?? 'card'}" to position #${toIndex + 1} (Draft).`);
      } else if (ev.data?.type === 'REORDER_HOME_SECTION') {
        const { fromSection, toSection, label } = ev.data as {
          fromSection: HomeSectionKey;
          toSection: HomeSectionKey;
          label?: string;
        };
        updateDraft((prev) => {
          const order =
            Array.isArray(prev.home.sectionOrder) && prev.home.sectionOrder.length > 0
              ? [...prev.home.sectionOrder]
              : [...DEFAULT_HOME_SECTION_ORDER];
          const fromIdx = order.indexOf(fromSection);
          const toIdx = order.indexOf(toSection);
          if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return prev;
          const [picked] = order.splice(fromIdx, 1);
          order.splice(toIdx, 0, picked);
          return { ...prev, home: { ...prev.home, sectionOrder: order } };
        });
        notify(`Moved section "${label ?? fromSection}" (Draft).`);
      }
    };
    return () => ch.close();
  }, [updateDraft]);

  // Maintain exclusive single-session lock while logged in & release immediately on reload/close/inactivity
  useEffect(() => {
    if (!session) return;
    const roleLabel = session.role === 'admin' ? 'Studio Admin' : 'Studio Editor';
    renewAdminLock(roleLabel);

    const heartbeat = window.setInterval(() => {
      const ok = renewAdminLock(roleLabel);
      if (!ok) {
        logoutSession();
        setSession(null);
      }
    }, LOCK_HEARTBEAT_MS);

    let idleTimer = window.setTimeout(() => {
      releaseAdminLock();
      logoutSession();
      setSession(null);
    }, 15 * 60 * 1000);

    const resetIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        releaseAdminLock();
        logoutSession();
        setSession(null);
      }, 15 * 60 * 1000);
    };

    const handleUnload = () => {
      releaseAdminLock();
      logoutSession();
    };

    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pointerdown', resetIdle, { passive: true });
    window.addEventListener('keydown', resetIdle, { passive: true });

    return () => {
      window.clearInterval(heartbeat);
      window.clearTimeout(idleTimer);
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pointerdown', resetIdle);
      window.removeEventListener('keydown', resetIdle);
      releaseAdminLock();
    };
  }, [session]);

  // Ctrl+S / Cmd+S shortcut to Save & Publish directly from Admin Studio
  useEffect(() => {
    if (!session) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        const ok = saveAndPublish(session);
        notify(
          ok
            ? 'Published cleanly! Saved with Ctrl/Cmd+S.'
            : 'Could not write to browser storage (quota exceeded).',
          ok ? 'ok' : 'err'
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [saveAndPublish, session]);

  const selectSection = (meta: AdminSectionMeta) => {
    setActiveSection(meta.id);
    if (meta.previewTab) {
      setPreviewTab(meta.previewTab);
    }
  };

  const handleSave = () => {
    const ok = saveAndPublish(session);
    if (ok) {
      notify('Published cleanly! All changes are now live and logged.');
    } else {
      notify('Could not write to browser storage (quota exceeded — try smaller images).', 'err');
    }
  };

  const handleDiscard = () => {
    if (!hasUnsavedChanges) return;
    if (window.confirm('Discard all unpublished draft edits and revert to live website content?')) {
      discardDraft();
      setSelectedHint(null);
      notify('Draft changes discarded.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL website content, styles, careers, and images back to factory defaults?')) {
      resetToDefaults(session);
      setSelectedHint(null);
      notify('Restored factory defaults across draft and live website.');
    }
  };

  const handleLogout = () => {
    releaseAdminLock();
    logoutSession();
    setSession(null);
    setActiveSection('home');
  };

  const handleExitToSite = () => {
    releaseAdminLock();
    logoutSession();
    setSession(null);
    onExitAdmin();
  };

  if (!session) {
    return <AdminLogin onSuccess={(s) => setSession(s)} onExitToSite={handleExitToSite} />;
  }

  const visibleSections = ADMIN_SECTIONS.filter((s) => !s.adminOnly || session.role === 'admin');
  const currentSection = activeSection === 'audit' && session.role !== 'admin' ? 'home' : activeSection;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draftConfig, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `3axial-site-config-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported configuration JSON.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importConfig(text);
    if (res.ok) {
      notify('Configuration loaded into Draft! Click "Save & Publish" to apply live.');
    } else {
      notify(res.error ?? 'Failed to import JSON.', 'err');
    }
    e.target.value = '';
  };

  return (
    <div className="admin-studio-root min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Admin Control Header (unpinned on narrow mobile so viewport stays usable, sticky on sm+) */}
      <header className="sm:sticky sm:top-0 z-40 bg-slate-950 text-white border-b border-slate-800 px-3 sm:px-6 py-2.5 sm:py-3 shadow-md">
        <div className="max-w-[1800px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={draftConfig.chrome.headerLogo || '/uploads/2025/06/3axial-logo.webp'}
              alt="3 Axial"
              className="h-8 w-auto bg-white rounded-lg px-1.5 py-0.5 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  3 Axial CMS &amp; Design Studio
                </h1>
                {hasUnsavedChanges ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/40">
                    <AlertCircle className="w-3 h-3" />
                    Unsaved Draft
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    <CheckCircle2 className="w-3 h-3" />
                    Published &amp; Synced
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Protected workspace — edits stay in draft until you click Save &amp; Publish.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer"
            >
              {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPreview ? 'Hide Preview' : 'Show Live Preview'}</span>
            </button>

            <input ref={importRef} type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
            <button
              type="button"
              onClick={() => importRef.current?.click()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              title="Import JSON backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Import</span>
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              title="Download JSON backup"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/60 text-slate-300 hover:text-red-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              title="Restore default content & design"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={handleDiscard}
              disabled={!hasUnsavedChanges}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Discard</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#f47106] hover:bg-[#dc6000] text-white text-xs font-bold shadow-md cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save &amp; Publish</span>
            </button>

            <button
              type="button"
              onClick={handleExitToSite}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0099ff] hover:bg-[#007acc] text-white text-xs font-bold cursor-pointer"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200">
              <User className="w-3.5 h-3.5 text-[#0099ff]" />
              <span>{session.username}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/60 text-slate-300 hover:text-red-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {banner && (
        <div
          className={`px-4 py-2 text-xs font-semibold text-center ${
            banner.type === 'err' ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
          }`}
        >
          {banner.text}
        </div>
      )}

      {/* Main Split Studio Workspace */}
      <div className="flex-1 max-w-[1800px] w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Navigation Rail (Horizontal Swipe Strip on Mobile/Tablet, Sticky Sidebar on Desktop) */}
        <aside className="lg:col-span-3 xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-2 sm:p-2.5 lg:sticky lg:top-20 shadow-2xs">
          <div className="hidden lg:block px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
            Site Flow (Top → Bottom)
          </div>
          <div className="flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-x-visible pb-1 lg:pb-0">
            {visibleSections.map((meta) => {
              const Icon = meta.icon;
              const active = currentSection === meta.id;
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => selectSection(meta)}
                  className={`shrink-0 lg:w-full flex items-center lg:items-start gap-2 lg:gap-2.5 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0099ff]/10 text-[#0099ff] border border-[#0099ff]/30'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0 lg:mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold whitespace-nowrap lg:truncate">{meta.label}</div>
                    <div className="hidden lg:block text-[10px] text-slate-500 truncate">{meta.sublabel}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Editable CMS Form Panel */}
        <main
          className={`${
            showPreview ? 'lg:col-span-5 xl:col-span-5' : 'lg:col-span-9 xl:col-span-10'
          } space-y-5 min-w-0`}
        >
          {selectedHint && (
            <div className="sticky top-16 z-30 bg-orange-50 border-2 border-[#f47106] rounded-2xl px-4 py-3 shadow-md space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Crosshair className="w-4 h-4 text-[#f47106] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900">
                      Selected in Preview: <span className="text-[#f47106]">{selectedHint.label}</span>
                    </div>
                    <div className="text-[11px] text-slate-700 mt-0.5">
                      Edit in the highlighted box below (<span className="font-semibold">{selectedHint.field}</span>) or use quick layout actions.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHint(null);
                    document.querySelectorAll('.cms-group-highlight').forEach((el) => {
                      el.classList.remove('cms-group-highlight');
                    });
                  }}
                  className="p-1 rounded-lg hover:bg-orange-100 text-slate-500 shrink-0"
                  title="Dismiss hint"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {(selectedHint.dragList && selectedHint.dragIndex !== undefined) || selectedHint.dragSection ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-orange-200/80">
                  {selectedHint.dragList && selectedHint.dragIndex !== undefined ? (
                    <>
                      <button
                        type="button"
                        disabled={selectedHint.dragIndex <= 0}
                        onClick={() => {
                          const from = selectedHint.dragIndex!;
                          const to = from - 1;
                          if (to < 0) return;
                          updateDraft((prev) =>
                            mutateDraftArray(prev, selectedHint.dragList!, (arr) => moveArrayIndex(arr, from, to))
                          );
                          setSelectedHint((prev) => (prev ? { ...prev, dragIndex: to } : prev));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-slate-800 hover:border-[#f47106] text-[11px] font-bold disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="w-3 h-3" />
                        <span>Move Earlier</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const from = selectedHint.dragIndex!;
                          const to = from + 1;
                          updateDraft((prev) =>
                            mutateDraftArray(prev, selectedHint.dragList!, (arr) =>
                              to < arr.length ? moveArrayIndex(arr, from, to) : arr
                            )
                          );
                          setSelectedHint((prev) => (prev ? { ...prev, dragIndex: to } : prev));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-slate-800 hover:border-[#f47106] text-[11px] font-bold cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" />
                        <span>Move Later</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const idx = selectedHint.dragIndex!;
                          updateDraft((prev) =>
                            mutateDraftArray(prev, selectedHint.dragList!, (arr) => {
                              const target = arr[idx];
                              if (!target || typeof target !== 'object') return arr;
                              const clone = { ...(target as Record<string, unknown>), id: `${Date.now()}` };
                              const next = [...arr];
                              next.splice(idx + 1, 0, clone);
                              return next;
                            })
                          );
                          notify(`Duplicated "${selectedHint.label}".`);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-[#0099ff] hover:border-[#0099ff] text-[11px] font-bold cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Duplicate</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const idx = selectedHint.dragIndex!;
                          updateDraft((prev) =>
                            mutateDraftArray(prev, selectedHint.dragList!, (arr) =>
                              arr.filter((_, i) => i !== idx)
                            )
                          );
                          setSelectedHint(null);
                          notify(`Deleted "${selectedHint.label}" from Draft.`);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-[11px] font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </>
                  ) : selectedHint.dragSection ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          const sec = selectedHint.dragSection as HomeSectionKey;
                          updateDraft((prev) => {
                            const order =
                              Array.isArray(prev.home.sectionOrder) && prev.home.sectionOrder.length > 0
                                ? [...prev.home.sectionOrder]
                                : [...DEFAULT_HOME_SECTION_ORDER];
                            const i = order.indexOf(sec);
                            if (i <= 0) return prev;
                            return {
                              ...prev,
                              home: { ...prev.home, sectionOrder: moveArrayIndex(order, i, i - 1) as HomeSectionKey[] },
                            };
                          });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-slate-800 hover:border-[#f47106] text-[11px] font-bold cursor-pointer"
                      >
                        <ArrowUp className="w-3 h-3" />
                        <span>Move Section Up</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const sec = selectedHint.dragSection as HomeSectionKey;
                          updateDraft((prev) => {
                            const order =
                              Array.isArray(prev.home.sectionOrder) && prev.home.sectionOrder.length > 0
                                ? [...prev.home.sectionOrder]
                                : [...DEFAULT_HOME_SECTION_ORDER];
                            const i = order.indexOf(sec);
                            if (i === -1 || i >= order.length - 1) return prev;
                            return {
                              ...prev,
                              home: { ...prev.home, sectionOrder: moveArrayIndex(order, i, i + 1) as HomeSectionKey[] },
                            };
                          });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-slate-800 hover:border-[#f47106] text-[11px] font-bold cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" />
                        <span>Move Section Down</span>
                      </button>
                    </>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}

          {currentSection === 'home' && <HomeEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'about' && <AboutEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'services' && <ServicesEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'projects' && <ProjectsEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'drawings' && <DrawingsEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'team' && <TeamEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'careers' && <CareersEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'contact' && <ContactEditorSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'design' && <DesignAndPhoneSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'chrome' && <ChromeSection draft={draftConfig} updateDraft={updateDraft} />}
          {currentSection === 'audit' && session.role === 'admin' && <AdminAuditAndUsers session={session} />}
        </main>

        {/* Right Sticky Live Responsive Preview Pane (Desktop / Tablet / Phone Portrait / Phone Landscape) */}
        {showPreview && (
          <aside className="lg:col-span-4 xl:col-span-5 lg:sticky lg:top-20 h-[min(560px,78dvh)] sm:h-[min(640px,80dvh)] lg:h-[calc(100vh-6.5rem)]">
            <AdminPreviewFrame
              viewport={viewport}
              onChangeViewport={setViewport}
              previewTab={previewTab}
              onChangeTab={setPreviewTab}
              draftConfig={draftConfig}
            />
          </aside>
        )}
      </div>
    </div>
  );
};
