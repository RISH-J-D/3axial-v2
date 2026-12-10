import { useEffect, useState } from 'react';

const DB_NAME = '3axial-cms-media-v1';
const STORE_NAME = 'blobs';
const objectUrlCache = new Map<string, string>();

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open media database'));
  });
}

/** Persist an uploaded video or PDF binary blob in IndexedDB and return an `idb://` reference URL. */
export async function saveMediaBlob(file: File): Promise<string> {
  const key = `media-${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save uploaded media'));
  });
  const ref = `idb://${key}`;
  objectUrlCache.set(ref, URL.createObjectURL(file));
  return ref;
}

async function resolveIdbUrl(ref: string): Promise<string> {
  const cached = objectUrlCache.get(ref);
  if (cached) return cached;
  const key = ref.slice('idb://'.length);
  const db = await openMediaDb();
  const blob = await new Promise<Blob | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => resolve(req.result as Blob | undefined);
    req.onerror = () => reject(req.error ?? new Error('Failed to load uploaded media'));
  });
  if (!blob) return '';
  const url = URL.createObjectURL(blob);
  objectUrlCache.set(ref, url);
  return url;
}

/** Resolve either a standard path/URL synchronously or an IndexedDB `idb://` media reference cleanly. */
export function useResolvedMediaUrl(src: string | undefined): string {
  const value = src ?? '';
  const isIdb = value.startsWith('idb://');
  const cached = isIdb ? objectUrlCache.get(value) : value;
  const [resolved, setResolved] = useState<string>(cached ?? '');

  useEffect(() => {
    if (!isIdb) {
      setResolved(value);
      return;
    }
    const existing = objectUrlCache.get(value);
    if (existing) {
      setResolved(existing);
      return;
    }
    let cancelled = false;
    resolveIdbUrl(value)
      .then((url) => {
        if (!cancelled) setResolved(url);
      })
      .catch(() => {
        if (!cancelled) setResolved('');
      });
    return () => {
      cancelled = true;
    };
  }, [value, isIdb]);

  return isIdb ? (cached ?? resolved) : value;
}

export function formatMediaDisplayLabel(value: string): string {
  if (!value) return '';
  if (value.startsWith('idb://')) {
    const rawName = value.slice('idb://'.length).replace(/^media-\d+-[a-z0-9]+-/, '');
    return `Uploaded file: ${rawName}`;
  }
  if (value.startsWith('data:image/')) return 'Uploaded Image (Optimized WebP)';
  if (value.startsWith('data:video/')) return 'Uploaded Video';
  if (value.startsWith('data:application/pdf')) return 'Uploaded PDF Document';
  return value;
}
