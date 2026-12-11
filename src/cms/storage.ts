import type { CmsConfig } from './types';
import { DEFAULT_CMS_CONFIG } from './defaults';
import { isSafeSvgText, safeJsonParse } from './sanitize';

const PUBLISHED_KEY = '3axial_cms_published_v1';
const DRAFT_KEY = '3axial_cms_draft_v1';

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

/** Deep-merge saved partial config cleanly onto factory defaults so new fields never break. */
export function mergeWithDefaults<T>(defaults: T, saved: unknown): T {
  if (!isRecord(defaults) || !isRecord(saved)) {
    return (saved === undefined ? defaults : (saved as T));
  }
  const result: Record<string, unknown> = { ...defaults };
  for (const key of Object.keys(defaults)) {
    const defVal = (defaults as Record<string, unknown>)[key];
    const savedVal = saved[key];
    if (savedVal === undefined) {
      result[key] = defVal;
    } else if (Array.isArray(defVal)) {
      result[key] = Array.isArray(savedVal) ? savedVal : defVal;
    } else if (isRecord(defVal) && isRecord(savedVal)) {
      result[key] = mergeWithDefaults(defVal, savedVal);
    } else {
      result[key] = savedVal;
    }
  }
  return result as T;
}

const LEGACY_HERO_VIDEOS = [
  '/uploads/2025/08/Untitled-1280-x-600-px.mp4',
  '/hero-banner.mp4',
  '/hero-banner-2026.mp4',
];
const LEGACY_HERO_POSTERS = [
  '/uploads/2025/07/Untitled-1280-x-600-px.webp',
  '/hero-banner-poster.webp',
  '/hero-banner-2026-poster.webp',
];
const LEGACY_JAMUNA_IMAGE = '/uploads/2025/07/Untitled-design-2-4.webp';
const NEXT_JAMUNA_IMAGE = '/uploads/2025/07/jamuna-kumar.webp';
const LEGACY_JAGATHEESH_IMAGE = '/uploads/2025/07/6.webp';
const NEXT_JAGATHEESH_IMAGE = '/uploads/2025/07/jagatheesh-r.webp';

function migrateLegacyAssets(config: CmsConfig): CmsConfig {
  if (config.home?.hero?.videoUrl && LEGACY_HERO_VIDEOS.includes(config.home.hero.videoUrl)) {
    config.home.hero.videoUrl = DEFAULT_CMS_CONFIG.home.hero.videoUrl;
  }
  if (config.home?.hero?.posterUrl && LEGACY_HERO_POSTERS.includes(config.home.hero.posterUrl)) {
    config.home.hero.posterUrl = DEFAULT_CMS_CONFIG.home.hero.posterUrl;
  }
  if (Array.isArray(config.team?.members)) {
    const defaultById = new Map(DEFAULT_CMS_CONFIG.team.members.map((dm) => [dm.id, dm]));
    config.team.members = config.team.members.map((m) => {
      let next = m;
      if (next.image === LEGACY_JAMUNA_IMAGE) next = { ...next, image: NEXT_JAMUNA_IMAGE };
      if (next.image === LEGACY_JAGATHEESH_IMAGE) next = { ...next, image: NEXT_JAGATHEESH_IMAGE };
      const isOldPlaceholderDesc =
        !next.description ||
        next.description.startsWith('Founded 3 Axial in 2018 after years of') ||
        next.description.startsWith('Oversees operations, planning, and global client') ||
        next.description.startsWith('Directs multi-shift production capacity') ||
        next.description.startsWith('Leads daily detailing execution') ||
        next.description.startsWith('Specializes in complex commercial towers') ||
        next.description.startsWith('Guides structural and miscellaneous steel teams') ||
        next.description.startsWith('Manages heavy industrial, conveyor');
      if (isOldPlaceholderDesc) {
        const def = defaultById.get(next.id);
        if (def?.description) next = { ...next, description: def.description };
      }
      return next;
    });
  }
  // Refresh unmodified legacy service copy to exact updated Services copy once
  if (Array.isArray(config.services?.services) && config.services.services.length === 6) {
    const srv5 = config.services.services[4];
    if (srv5?.paragraphs?.[1]?.includes('IDEA StatiCa 3D FEA')) {
      config.services.services = structuredClone(DEFAULT_CMS_CONFIG.services.services);
    }
  }
  // Ensure the 6 new testimonials (ts-3..ts-8) appear even when an older published snapshot is cached
  if (Array.isArray(config.home?.testimonials)) {
    const existingIds = new Set(config.home.testimonials.map((t) => t.id));
    const missing = DEFAULT_CMS_CONFIG.home.testimonials.filter((t) => !existingIds.has(t.id));
    if (missing.length > 0 && config.home.testimonials.length <= 2) {
      config.home.testimonials = [...config.home.testimonials, ...structuredClone(missing)];
    }
  }
  // Refresh unmodified legacy jobs copy in localStorage if unchanged
  if (Array.isArray(config.careers?.jobs) && config.careers.jobs.length > 0) {
    const firstDesc = config.careers.jobs[0]?.description ?? '';
    if (firstDesc.includes('drive growth by building client relationships')) {
      config.careers.jobs = structuredClone(DEFAULT_CMS_CONFIG.careers.jobs);
    }
  }
  return config;
}

export function loadPublishedConfig(): CmsConfig {
  try {
    const raw = window.localStorage.getItem(PUBLISHED_KEY);
    if (!raw) return structuredClone(DEFAULT_CMS_CONFIG);
    return migrateLegacyAssets(mergeWithDefaults(DEFAULT_CMS_CONFIG, safeJsonParse(raw)));
  } catch {
    return structuredClone(DEFAULT_CMS_CONFIG);
  }
}

export function loadDraftConfig(published: CmsConfig): CmsConfig {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return structuredClone(published);
    return migrateLegacyAssets(mergeWithDefaults(DEFAULT_CMS_CONFIG, safeJsonParse(raw)));
  } catch {
    return structuredClone(published);
  }
}

export function saveDraftStorage(draft: CmsConfig): boolean {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function savePublishedStorage(config: CmsConfig): boolean {
  try {
    window.localStorage.setItem(PUBLISHED_KEY, JSON.stringify(config));
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function clearDraftStorage(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // ignore storage errors
  }
}

export function clearAllCmsStorage(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
    window.localStorage.removeItem(PUBLISHED_KEY);
  } catch {
    // ignore storage errors
  }
}

/** Convert an uploaded local image file into a compact WebP Data URL for safe localStorage draft/publish persistence. */
export async function compressUploadedImage(file: File, maxWidth = 1100, quality = 0.82): Promise<string> {
  if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    const text = await file.text();
    if (!isSafeSvgText(text)) {
      throw new Error('SVG contains active scripts or unsafe event attributes.');
    }
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const webpUrl = canvas.toDataURL('image/webp', quality);
        resolve(webpUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
