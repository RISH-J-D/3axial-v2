import type { CmsConfig } from './types';
import { acquireAdminLock, getActiveLockStatus } from './adminLock';
import { safeJsonParse } from './sanitize';

export type AdminRole = 'admin' | 'editor';

export interface AdminUserRecord {
  id: string;
  username: string;
  role: AdminRole;
  salt: string;
  passwordHash: string;
  userSalt?: string;
  userHash?: string;
  isPrimaryAdmin?: boolean;
  hashVersion?: 2;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AdminSession {
  username: string;
  role: AdminRole;
  loggedInAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  username: string;
  role: AdminRole;
  path: string;
  fromValue: string;
  toValue: string;
}

const USERS_KEY = '3axial_cms_users_v2';
const LEGACY_USERS_KEY = '3axial_cms_users_v1';
const LEGACY_SESSION_KEY = '3axial_cms_session_v1';
const AUDIT_KEY = '3axial_cms_audit_v1';
const RATE_LIMIT_KEY = '3axial_cms_rl_v1';
const HASH_ROUNDS = 2048;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60_000;

/** Pure TypeScript synchronous SHA-256 so credential verification works over HTTP, HTTPS, and local previews alike. */
export function sha256Hex(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const W = new Uint32Array(64);
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      W[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
      const s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H, (v) => v.toString(16).padStart(8, '0')).join('');
}

function stretchHash(salt: string, value: string, rounds = HASH_ROUNDS): string {
  let acc = `${salt}::${value}`;
  for (let i = 0; i < rounds; i++) {
    acc = sha256Hex(acc);
  }
  return acc;
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function makeSalt(): string {
  const arr = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Pre-hashed stretched digests only — zero plaintext usernames or passwords exist in the bundle.
 */
function buildSeedUsers(): AdminUserRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'seed-ed1',
      username: 'Editor Account #1',
      role: 'editor',
      userSalt: '3ax_u_74a1c9',
      userHash: '5f9592173f91b407f02c2978a33d5824aa908a866a34c0715685666eb5efd406',
      salt: '3ax_p_74a1c9',
      passwordHash: 'ed8b502712e6d150127bf1183765f26f08d06e7e8c4f1962077843852aa48486',
      hashVersion: 2,
      createdAt: now,
    },
    {
      id: 'seed-adm',
      username: 'Primary Studio Admin',
      isPrimaryAdmin: true,
      role: 'admin',
      userSalt: '3ax_u_98b2f1',
      userHash: 'eab2abae03a257807ebc71e3c32e0ed12d899e6073aa761aaea244c5b36d5356',
      salt: '3ax_adm_98b2f',
      passwordHash: '1526f60ad0d9a5f2530b4620b5756d75ffe38ca53c288ff0b738f6276a01b5ea',
      hashVersion: 2,
      createdAt: now,
    },
    {
      id: 'seed-ed2',
      username: 'Editor Account #2',
      role: 'editor',
      userSalt: '3ax_u_51d8e3',
      userHash: 'ed24308fb0053d26d19c4f5421cb71367267902cfc3fc88b8c22571da985c5cc',
      salt: '3ax_a_51d8e3',
      passwordHash: '4b2b5cb66e7d55517a4be96cb6d007565f306b656536f6df0fdab1de5773730a',
      hashVersion: 2,
      createdAt: now,
    },
  ];
}

function clearLegacyStorageArtifacts(): void {
  try {
    window.localStorage.removeItem(LEGACY_USERS_KEY);
    window.sessionStorage.removeItem(LEGACY_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export function listUsers(): AdminUserRecord[] {
  clearLegacyStorageArtifacts();
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      const seeded = buildSeedUsers();
      window.localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = safeJsonParse<AdminUserRecord[]>(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = buildSeedUsers();
      window.localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return parsed;
  } catch {
    return buildSeedUsers();
  }
}

function saveUsers(users: AdminUserRecord[]): void {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore quota issues
  }
}

interface RateLimitRecord {
  failures: number;
  lockedUntil: number;
}

export function getLoginRateLimit(): { locked: boolean; remainingSeconds: number; failures: number } {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return { locked: false, remainingSeconds: 0, failures: 0 };
    const parsed = safeJsonParse<Partial<RateLimitRecord>>(raw);
    const failures = typeof parsed.failures === 'number' ? parsed.failures : 0;
    const lockedUntil = typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0;
    const now = Date.now();
    if (lockedUntil > now) {
      return {
        locked: true,
        remainingSeconds: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
        failures,
      };
    }
    if (lockedUntil > 0 && lockedUntil <= now) {
      window.localStorage.removeItem(RATE_LIMIT_KEY);
      return { locked: false, remainingSeconds: 0, failures: 0 };
    }
    return { locked: false, remainingSeconds: 0, failures };
  } catch {
    return { locked: false, remainingSeconds: 0, failures: 0 };
  }
}

function recordFailedAttempt(): { locked: boolean; remainingSeconds: number; failures: number } {
  const current = getLoginRateLimit();
  const nextFailures = current.failures + 1;
  const lockedUntil = nextFailures >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  try {
    window.localStorage.setItem(
      RATE_LIMIT_KEY,
      JSON.stringify({ failures: nextFailures, lockedUntil })
    );
  } catch {
    // ignore storage errors
  }
  return {
    locked: lockedUntil > 0,
    remainingSeconds: lockedUntil > 0 ? Math.ceil(LOCKOUT_DURATION_MS / 1000) : 0,
    failures: nextFailures,
  };
}

function clearRateLimit(): void {
  try {
    window.localStorage.removeItem(RATE_LIMIT_KEY);
  } catch {
    // ignore storage errors
  }
}

function matchesUserIdentifier(user: AdminUserRecord, candidateUsername: string): boolean {
  if (user.userSalt && user.userHash) {
    return timingSafeEqual(stretchHash(user.userSalt, candidateUsername), user.userHash);
  }
  return user.username.toLowerCase() === candidateUsername.toLowerCase();
}

export function authenticateUser(
  usernameInput: string,
  passwordInput: string
): { ok: true; session: AdminSession } | { ok: false; error: string } {
  clearLegacyStorageArtifacts();

  const rl = getLoginRateLimit();
  if (rl.locked) {
    return {
      ok: false,
      error: `Too many failed sign-in attempts. Please wait ${rl.remainingSeconds}s before trying again.`,
    };
  }

  const lockState = getActiveLockStatus();
  if (lockState.lockedByOther) {
    return {
      ok: false,
      error:
        'Admin Studio is currently active in another window or session. Concurrent access is blocked until that user signs out or ends their session.',
    };
  }

  const username = usernameInput.trim();
  if (!username || !passwordInput) {
    return { ok: false, error: 'Enter both username and password.' };
  }

  const users = listUsers();
  const idx = users.findIndex((u) => matchesUserIdentifier(u, username));
  if (idx === -1) {
    // Burn comparable hash work before rejecting so timing stays uniform
    stretchHash('3ax_dummy_salt', passwordInput);
    const updatedRl = recordFailedAttempt();
    return {
      ok: false,
      error: updatedRl.locked
        ? `Too many failed sign-in attempts. Locked for ${updatedRl.remainingSeconds}s.`
        : 'Invalid username or password.',
    };
  }

  const user = users[idx];
  const candidateHash = stretchHash(user.salt, passwordInput);
  if (!timingSafeEqual(candidateHash, user.passwordHash)) {
    const updatedRl = recordFailedAttempt();
    return {
      ok: false,
      error: updatedRl.locked
        ? `Too many failed sign-in attempts. Locked for ${updatedRl.remainingSeconds}s.`
        : 'Invalid username or password.',
    };
  }

  // Acquire exclusive single-session lock before admitting user
  const lockAcquired = acquireAdminLock(user.role === 'admin' ? 'Studio Admin' : 'Studio Editor');
  if (!lockAcquired.ok) {
    return {
      ok: false,
      error:
        'Another Admin session is already active. Wait until the current session signs out or exits.',
    };
  }

  clearRateLimit();
  const now = new Date().toISOString();
  users[idx] = { ...user, lastLoginAt: now };
  saveUsers(users);

  // Security requirement: NEVER persist auth session in sessionStorage or localStorage.
  // Keeping session strictly in React state guarantees any page refresh returns directly to Login.
  const session: AdminSession = {
    username,
    role: user.role,
    loggedInAt: now,
  };
  return { ok: true, session };
}

/** Sessions are strictly memory-only and never restored across page reloads. */
export function getCurrentSession(): AdminSession | null {
  clearLegacyStorageArtifacts();
  return null;
}

export function logoutSession(): void {
  clearLegacyStorageArtifacts();
}

export function changeUserPassword(
  actor: AdminSession,
  targetIdOrUsername: string,
  newPassword: string
): { ok: boolean; error?: string } {
  if (actor.role !== 'admin') {
    return { ok: false, error: 'Only admin can change user passwords.' };
  }
  if (newPassword.trim().length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters.' };
  }
  const users = listUsers();
  const idx = users.findIndex(
    (u) => u.id === targetIdOrUsername || u.username === targetIdOrUsername
  );
  if (idx === -1) {
    return { ok: false, error: 'User not found.' };
  }
  const newSalt = makeSalt();
  users[idx] = {
    ...users[idx],
    salt: newSalt,
    passwordHash: stretchHash(newSalt, newPassword),
    hashVersion: 2,
  };
  saveUsers(users);
  appendCustomAuditEntry(
    actor.username,
    actor.role,
    `users.${users[idx].username}.password`,
    '********',
    'Password updated by admin'
  );
  return { ok: true };
}

export function addUserAccount(
  actor: AdminSession,
  usernameRaw: string,
  password: string,
  role: AdminRole
): { ok: boolean; error?: string } {
  if (actor.role !== 'admin') {
    return { ok: false, error: 'Only admin can add new users.' };
  }
  const username = usernameRaw.trim();
  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
    return { ok: false, error: 'Username must be 3–32 characters (letters, numbers, . _ -).' };
  }
  if (password.trim().length < 8) {
    return { ok: false, error: 'Initial password must be at least 8 characters.' };
  }
  const users = listUsers();
  if (users.some((u) => matchesUserIdentifier(u, username))) {
    return { ok: false, error: `Username "${username}" already exists.` };
  }
  const salt = makeSalt();
  const userSalt = makeSalt();
  const created: AdminUserRecord = {
    id: `usr-${Date.now().toString(36)}-${makeSalt().slice(0, 6)}`,
    username,
    role,
    userSalt,
    userHash: stretchHash(userSalt, username),
    salt,
    passwordHash: stretchHash(salt, password),
    hashVersion: 2,
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, created]);
  appendCustomAuditEntry(
    actor.username,
    actor.role,
    `users.${username}`,
    '(none)',
    `Created ${role} user "${username}"`
  );
  return { ok: true };
}

export function deleteUserAccount(
  actor: AdminSession,
  targetIdOrUsername: string
): { ok: boolean; error?: string } {
  if (actor.role !== 'admin') {
    return { ok: false, error: 'Only admin can delete users.' };
  }
  const users = listUsers();
  const victim = users.find(
    (u) => u.id === targetIdOrUsername || u.username === targetIdOrUsername
  );
  if (!victim) {
    return { ok: false, error: 'User not found.' };
  }
  if (victim.isPrimaryAdmin || victim.id === 'seed-adm' || matchesUserIdentifier(victim, actor.username)) {
    return { ok: false, error: 'Cannot delete the active or primary admin account.' };
  }
  const next = users.filter((u) => u.id !== victim.id);
  saveUsers(next);
  appendCustomAuditEntry(
    actor.username,
    actor.role,
    `users.${victim.username}`,
    `Active account "${victim.username}"`,
    '(deleted)'
  );
  return { ok: true };
}

export function listAuditEntries(): AuditLogEntry[] {
  try {
    const raw = window.localStorage.getItem(AUDIT_KEY);
    if (!raw) return [];
    const parsed = safeJsonParse<AuditLogEntry[]>(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearAuditEntries(actor: AdminSession): boolean {
  if (actor.role !== 'admin') return false;
  try {
    window.localStorage.removeItem(AUDIT_KEY);
    return true;
  } catch {
    return false;
  }
}

export function appendCustomAuditEntry(
  username: string,
  role: AdminRole,
  path: string,
  fromValue: string,
  toValue: string
): void {
  const existing = listAuditEntries();
  const entry: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    username,
    role,
    path,
    fromValue,
    toValue,
  };
  const capped = [entry, ...existing].slice(0, 500);
  try {
    window.localStorage.setItem(AUDIT_KEY, JSON.stringify(capped));
  } catch {
    // ignore storage cap
  }
}

function formatAuditValue(val: unknown): string {
  if (val === undefined) return '(none)';
  if (val === null) return '(null)';
  if (typeof val === 'string') {
    if (val.startsWith('data:image/')) {
      return `[Uploaded Image (${Math.max(1, Math.round(val.length / 1024))} KB)]`;
    }
    return val.length > 180 ? `${val.slice(0, 180)}...` : val || '(empty)';
  }
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  try {
    const str = JSON.stringify(val);
    return str.length > 180 ? `${str.slice(0, 180)}...` : str;
  } catch {
    return String(val);
  }
}

function itemLabel(item: unknown): string {
  if (typeof item === 'object' && item !== null) {
    const o = item as Record<string, unknown>;
    const candidate = o.title ?? o.name ?? o.label ?? o.author ?? o.tier ?? o.tag;
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
  }
  return formatAuditValue(item);
}

export interface AuditDiffItem {
  path: string;
  fromValue: string;
  toValue: string;
}

/** Deep-compare previous published CMS config vs new config to produce exact Before -> After audit diffs. */
export function diffCmsConfigs(
  prev: unknown,
  next: unknown,
  prefix = ''
): AuditDiffItem[] {
  if (prev === next) return [];
  const diffs: AuditDiffItem[] = [];

  if (Array.isArray(prev) && Array.isArray(next)) {
    const maxLen = Math.max(prev.length, next.length);
    for (let i = 0; i < maxLen; i++) {
      if (i >= prev.length) {
        diffs.push({
          path: `${prefix} [Added #${i + 1}]`,
          fromValue: '(none)',
          toValue: itemLabel(next[i]),
        });
      } else if (i >= next.length) {
        diffs.push({
          path: `${prefix} [Removed #${i + 1}]`,
          fromValue: itemLabel(prev[i]),
          toValue: '(deleted)',
        });
      } else {
        const label = itemLabel(next[i]);
        const seg =
          typeof next[i] === 'object' && next[i] !== null
            ? `${prefix} [${label}]`
            : `${prefix}[${i}]`;
        diffs.push(...diffCmsConfigs(prev[i], next[i], seg));
      }
    }
    return diffs;
  }

  if (
    typeof prev === 'object' &&
    prev !== null &&
    typeof next === 'object' &&
    next !== null &&
    !Array.isArray(prev) &&
    !Array.isArray(next)
  ) {
    const keys = new Set([
      ...Object.keys(prev as Record<string, unknown>),
      ...Object.keys(next as Record<string, unknown>),
    ]);
    for (const k of keys) {
      const pVal = (prev as Record<string, unknown>)[k];
      const nVal = (next as Record<string, unknown>)[k];
      const nextPath = prefix ? `${prefix}.${k}` : k;
      diffs.push(...diffCmsConfigs(pVal, nVal, nextPath));
    }
    return diffs;
  }

  const f = formatAuditValue(prev);
  const t = formatAuditValue(next);
  if (f !== t) {
    diffs.push({ path: prefix || 'config', fromValue: f, toValue: t });
  }
  return diffs;
}

export function recordConfigDiffAudit(
  actor: AdminSession,
  prevConfig: CmsConfig,
  nextConfig: CmsConfig
): number {
  const diffs = diffCmsConfigs(prevConfig, nextConfig);
  if (diffs.length === 0) return 0;
  const now = new Date().toISOString();
  const newEntries: AuditLogEntry[] = diffs.map((d, i) => ({
    id: `aud-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: now,
    username: actor.username,
    role: actor.role,
    path: d.path,
    fromValue: d.fromValue,
    toValue: d.toValue,
  }));
  const existing = listAuditEntries();
  try {
    window.localStorage.setItem(AUDIT_KEY, JSON.stringify([...newEntries, ...existing].slice(0, 500)));
  } catch {
    // ignore storage quota errors
  }
  return diffs.length;
}
