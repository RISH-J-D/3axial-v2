import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import type { CmsConfig } from './types';
import { DEFAULT_CMS_CONFIG } from './defaults';
import { safeJsonParse } from './sanitize';
import type { AdminSession } from './auth';
import {
  loadPublishedConfig,
  loadDraftConfig,
  saveDraftStorage,
  savePublishedStorage,
  clearDraftStorage,
  clearAllCmsStorage,
  mergeWithDefaults,
} from './storage';

interface SiteConfigContextValue {
  /** Active config consumed by components (live published site, or draft when inside preview frame). */
  config: CmsConfig;
  publishedConfig: CmsConfig;
  draftConfig: CmsConfig;
  hasUnsavedChanges: boolean;
  updateDraft: (updater: (prev: CmsConfig) => CmsConfig) => void;
  saveAndPublish: (actor?: AdminSession | null) => boolean;
  discardDraft: () => void;
  resetToDefaults: (actor?: AdminSession | null) => void;
  importConfig: (rawJson: string) => { ok: boolean; error?: string };
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

interface SiteConfigProviderProps {
  children: React.ReactNode;
  /** Optional override used when wrapping an isolated preview frame. */
  overrideConfig?: CmsConfig;
  /** Skip applying global document :root styles when wrapped as an isolated preview frame. */
  skipDocumentSync?: boolean;
}

const PREVIEW_CHANNEL = '3axial-cms-preview-v1';

function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('cmsPreview') === 'draft';
}

export const SiteConfigProvider: React.FC<SiteConfigProviderProps> = ({
  children,
  overrideConfig,
  skipDocumentSync = false,
}) => {
  const [publishedConfig, setPublishedConfig] = useState<CmsConfig>(() => loadPublishedConfig());
  const [draftConfig, setDraftConfig] = useState<CmsConfig>(() =>
    loadDraftConfig(loadPublishedConfig())
  );
  const previewingDraft = useMemo(() => isPreviewMode(), []);

  // Listen to BroadcastChannel & storage events so live site tabs and /admin preview iframe stay synced
  useEffect(() => {
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(PREVIEW_CHANNEL) : null;
    if (channel) {
      channel.onmessage = (ev: MessageEvent) => {
        if (ev.data?.type === 'DRAFT_UPDATE' && ev.data.payload) {
          setDraftConfig(ev.data.payload as CmsConfig);
        } else if (ev.data?.type === 'PUBLISH_UPDATE' && ev.data.payload) {
          setPublishedConfig(ev.data.payload as CmsConfig);
          setDraftConfig(ev.data.payload as CmsConfig);
        }
      };
    }

    const onStorage = () => {
      const nextPub = loadPublishedConfig();
      setPublishedConfig(nextPub);
      setDraftConfig(loadDraftConfig(nextPub));
    };
    window.addEventListener('storage', onStorage);

    return () => {
      channel?.close();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const activeConfig = overrideConfig ?? (previewingDraft ? draftConfig : publishedConfig);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(draftConfig) !== JSON.stringify(publishedConfig),
    [draftConfig, publishedConfig]
  );

  const broadcast = (type: 'DRAFT_UPDATE' | 'PUBLISH_UPDATE', payload: CmsConfig) => {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      const ch = new BroadcastChannel(PREVIEW_CHANNEL);
      ch.postMessage({ type, payload });
      ch.close();
    } catch {
      // ignore channel failures
    }
  };

  const updateDraft = useCallback((updater: (prev: CmsConfig) => CmsConfig) => {
    setDraftConfig((prev) => {
      const next = updater(prev);
      saveDraftStorage(next);
      broadcast('DRAFT_UPDATE', next);
      return next;
    });
  }, []);

  const saveAndPublish = useCallback(
    (actor?: AdminSession | null) => {
      if (actor) {
        void import('./auth').then(({ recordConfigDiffAudit }) => {
          recordConfigDiffAudit(actor, publishedConfig, draftConfig);
        });
      }
      const ok = savePublishedStorage(draftConfig);
      const snapshot = structuredClone(draftConfig);
      setPublishedConfig(snapshot);
      broadcast('PUBLISH_UPDATE', snapshot);
      return ok;
    },
    [draftConfig, publishedConfig]
  );

  const discardDraft = useCallback(() => {
    clearDraftStorage();
    const reverted = structuredClone(publishedConfig);
    setDraftConfig(reverted);
    broadcast('DRAFT_UPDATE', reverted);
  }, [publishedConfig]);

  const resetToDefaults = useCallback(
    (actor?: AdminSession | null) => {
      const fresh = structuredClone(DEFAULT_CMS_CONFIG);
      if (actor) {
        void import('./auth').then(({ recordConfigDiffAudit }) => {
          recordConfigDiffAudit(actor, publishedConfig, fresh);
        });
      }
      clearAllCmsStorage();
      setDraftConfig(fresh);
      setPublishedConfig(fresh);
      broadcast('PUBLISH_UPDATE', fresh);
    },
    [publishedConfig]
  );

  const importConfig = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = safeJsonParse(rawJson);
      const merged = mergeWithDefaults(DEFAULT_CMS_CONFIG, parsed);
      saveDraftStorage(merged);
      setDraftConfig(merged);
      broadcast('DRAFT_UPDATE', merged);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Invalid JSON configuration file',
      };
    }
  }, []);

  // Synchronize design tokens and phone orientation attributes to :root cleanly
  useEffect(() => {
    if (skipDocumentSync) return;
    const { design, phoneUi } = activeConfig;
    const root = document.documentElement;
    root.style.setProperty('--color-brand', design.primaryBlue);
    root.style.setProperty('--color-secondary', design.primaryBlue);
    root.style.setProperty('--color-accent', design.accentOrange);
    root.style.setProperty('--color-green', design.brandGreen);
    root.style.setProperty('--color-ink', design.inkNavy);
    root.style.setProperty('--color-bg', design.pageBg);
    root.style.setProperty('--color-surface', design.cardBg);
    root.style.setProperty('--color-steel', design.cardBorder);
    root.style.setProperty('--font-display', design.displayFont);
    root.style.setProperty('--font-heading', design.displayFont);
    root.style.setProperty('--font-sans', design.bodyFont);
    root.style.setProperty('--font-mono', design.monoFont);
    root.style.setProperty('--cms-heading-case', design.headingCase);
    root.style.setProperty('--cms-font-scale', `${design.fontScalePercent / 100}`);
    root.style.setProperty('--cms-line-height', String(design.lineHeight));
    root.style.setProperty('--cms-card-radius', `${design.cardRadiusPx}px`);
    root.style.setProperty('--cms-card-border-w', `${design.cardBorderWidthPx}px`);
    const effectiveSec = design.animationSeconds ?? 0.7;
    root.style.setProperty('--cms-card-anim-speed', String(design.cardAnimationSpeed ?? 1));
    root.style.setProperty('--cms-anim-seconds', `${effectiveSec}s`);
    root.style.setProperty('--cms-card-transition-ms', `${Math.round(effectiveSec * 1000)}ms`);
    root.style.setProperty('--cms-mobile-font-scale', `${phoneUi.mobileFontScalePercent / 100}`);

    root.setAttribute('data-cms-heading-case', design.headingCase);
    root.setAttribute('data-cms-card-padding', design.cardPadding);
    root.setAttribute('data-cms-card-shadow', design.cardShadow);
    root.setAttribute('data-cms-card-stripe', design.cardAccentStripe);
    root.setAttribute('data-cms-grid-cols', String(design.desktopGridCols));
    root.setAttribute('data-cms-center-odd', design.centerOddCards === false ? 'false' : 'true');
    root.setAttribute('data-cms-spacing', design.sectionSpacing);
    root.setAttribute('data-cms-phone-layout', phoneUi.phoneLayout);
    root.setAttribute('data-cms-phone-orientation', phoneUi.phoneOrientation);
    root.setAttribute('data-cms-phone-header', phoneUi.phoneHeaderMode);
    root.setAttribute('data-cms-phone-compact', phoneUi.mobileCompactCards ? '1' : '0');
  }, [activeConfig, skipDocumentSync]);

  const value = useMemo<SiteConfigContextValue>(
    () => ({
      config: activeConfig,
      publishedConfig,
      draftConfig,
      hasUnsavedChanges,
      updateDraft,
      saveAndPublish,
      discardDraft,
      resetToDefaults,
      importConfig,
    }),
    [
      activeConfig,
      publishedConfig,
      draftConfig,
      hasUnsavedChanges,
      updateDraft,
      saveAndPublish,
      discardDraft,
      resetToDefaults,
      importConfig,
    ]
  );

  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
};

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside SiteConfigProvider');
  }
  return ctx;
}
