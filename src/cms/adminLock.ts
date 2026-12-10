/**
 * Exclusive single-session Admin lock across browser tabs/windows on the same origin.
 *
 * Uses a short-lived heartbeat lease in localStorage paired with BroadcastChannel +
 * storage events + pagehide/beforeunload cleanup so:
 *  - While one person is logged in to /admin, any parallel tab attempting to open /admin
 *    is blocked from signing in until the first session signs out, exits, or closes.
 *  - Refreshing or closing the active /admin tab releases its lease immediately.
 */

import { safeJsonParse } from './sanitize';

const LOCK_STORAGE_KEY = '3axial_cms_lock_v1';
const LOCK_CHANNEL_NAME = '3axial-cms-lock-v1';
const LOCK_TTL_MS = 10_000;
export const LOCK_HEARTBEAT_MS = 2_500;

export interface AdminLockRecord {
  lockId: string;
  roleLabel: string;
  acquiredAt: number;
  expiresAt: number;
}

export interface AdminLockStatus {
  lockedByOther: boolean;
  lockedBySelf: boolean;
  lock: AdminLockRecord | null;
}

function generateTabId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tab_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

const TAB_LOCK_ID = generateTabId();

export function getTabLockId(): string {
  return TAB_LOCK_ID;
}

function readLockRecord(): AdminLockRecord | null {
  try {
    const raw = window.localStorage.getItem(LOCK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = safeJsonParse<Partial<AdminLockRecord>>(raw);
    if (
      !parsed ||
      typeof parsed.lockId !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      typeof parsed.acquiredAt !== 'number'
    ) {
      return null;
    }
    if (parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(LOCK_STORAGE_KEY);
      return null;
    }
    return {
      lockId: parsed.lockId,
      roleLabel: typeof parsed.roleLabel === 'string' ? parsed.roleLabel : 'Authorized User',
      acquiredAt: parsed.acquiredAt,
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
}

function notifyLockChanged(): void {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
    const ch = new BroadcastChannel(LOCK_CHANNEL_NAME);
    ch.postMessage({ type: 'LOCK_CHANGED', sender: TAB_LOCK_ID, at: Date.now() });
    ch.close();
  } catch {
    // ignore channel close race
  }
}

export function getActiveLockStatus(tabId = TAB_LOCK_ID): AdminLockStatus {
  const lock = readLockRecord();
  if (!lock) {
    return { lockedByOther: false, lockedBySelf: false, lock: null };
  }
  return {
    lockedByOther: lock.lockId !== tabId,
    lockedBySelf: lock.lockId === tabId,
    lock,
  };
}

export function acquireAdminLock(
  roleLabel = 'Studio User',
  tabId = TAB_LOCK_ID
): { ok: boolean; lock: AdminLockRecord | null } {
  const existing = readLockRecord();
  if (existing && existing.lockId !== tabId) {
    return { ok: false, lock: existing };
  }
  const now = Date.now();
  const next: AdminLockRecord = {
    lockId: tabId,
    roleLabel,
    acquiredAt: existing?.lockId === tabId ? existing.acquiredAt : now,
    expiresAt: now + LOCK_TTL_MS,
  };
  try {
    window.localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(next));
  } catch {
    return { ok: false, lock: null };
  }
  notifyLockChanged();
  return { ok: true, lock: next };
}

export function renewAdminLock(roleLabel = 'Studio User', tabId = TAB_LOCK_ID): boolean {
  const existing = readLockRecord();
  if (existing && existing.lockId !== tabId) {
    return false;
  }
  const now = Date.now();
  const next: AdminLockRecord = {
    lockId: tabId,
    roleLabel: existing?.roleLabel || roleLabel,
    acquiredAt: existing?.acquiredAt ?? now,
    expiresAt: now + LOCK_TTL_MS,
  };
  try {
    window.localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function releaseAdminLock(tabId = TAB_LOCK_ID): void {
  try {
    const existing = readLockRecord();
    if (existing && existing.lockId !== tabId) {
      return;
    }
    window.localStorage.removeItem(LOCK_STORAGE_KEY);
    notifyLockChanged();
  } catch {
    // ignore storage errors
  }
}

export function subscribeAdminLock(
  onUpdate: (status: AdminLockStatus) => void,
  tabId = TAB_LOCK_ID
): () => void {
  const emit = () => onUpdate(getActiveLockStatus(tabId));
  emit();

  let ch: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      ch = new BroadcastChannel(LOCK_CHANNEL_NAME);
      ch.onmessage = () => emit();
    } catch {
      ch = null;
    }
  }

  const handleStorage = (e: StorageEvent) => {
    if (e.key === LOCK_STORAGE_KEY || e.key === null) {
      emit();
    }
  };
  window.addEventListener('storage', handleStorage);
  const poll = window.setInterval(emit, 1500);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.clearInterval(poll);
    ch?.close();
  };
}
