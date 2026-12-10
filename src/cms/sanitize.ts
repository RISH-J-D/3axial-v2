const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Strip prototype-pollution keys (`__proto__`, `constructor`, `prototype`) from JSON payloads.
 */
export function stripDangerousKeys<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripDangerousKeys(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const clean: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>)) {
      if (DANGEROUS_KEYS.has(key)) continue;
      clean[key] = stripDangerousKeys((value as Record<string, unknown>)[key]);
    }
    return clean as T;
  }
  return value;
}

/**
 * Parse a JSON string safely without allowing prototype pollution.
 */
export function safeJsonParse<T = unknown>(raw: string): T {
  const parsed = JSON.parse(raw, (key, val) => {
    if (DANGEROUS_KEYS.has(key)) return undefined;
    return val;
  });
  return stripDangerousKeys(parsed) as T;
}

/**
 * Validate navigation/link URLs against safe protocols only (`https:`, `http:`, `mailto:`, `tel:`,
 * local paths `/...`, fragment `#...`, `blob:`, `idb:`, and safe non-HTML data URLs).
 */
export function sanitizeHref(url: string | undefined | null, fallback = '#'): string {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;

  // Allow safe relative paths and anchors
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (trimmed.startsWith('#')) return trimmed;

  // Strip whitespace & ASCII control chars (<= 0x20) without triggering control-regex warnings
  let compact = '';
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed.charCodeAt(i) > 32) {
      compact += trimmed[i];
    }
  }
  compact = compact.toLowerCase();
  if (
    compact.startsWith('https://') ||
    compact.startsWith('http://') ||
    compact.startsWith('mailto:') ||
    compact.startsWith('tel:') ||
    compact.startsWith('blob:') ||
    compact.startsWith('idb:')
  ) {
    return trimmed;
  }

  // Allow safe image/PDF data URLs; reject data:text/html or scriptable SVG
  if (compact.startsWith('data:')) {
    const isSafeData =
      compact.startsWith('data:image/png;') ||
      compact.startsWith('data:image/jpeg;') ||
      compact.startsWith('data:image/jpg;') ||
      compact.startsWith('data:image/webp;') ||
      compact.startsWith('data:image/avif;') ||
      compact.startsWith('data:image/gif;') ||
      compact.startsWith('data:application/pdf;');
    return isSafeData ? trimmed : fallback;
  }

  return fallback;
}

/**
 * Check whether a decoded SVG string contains active script/event payloads.
 */
export function isSafeSvgText(svgText: string): boolean {
  const lower = svgText.toLowerCase();
  if (
    lower.includes('<script') ||
    lower.includes('<foreignobject') ||
    lower.includes('javascript:') ||
    lower.includes('vbscript:') ||
    /\son[a-z]+\s*=/.test(lower)
  ) {
    return false;
  }
  return true;
}
