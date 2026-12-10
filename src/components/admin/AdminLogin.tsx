import React, { useEffect, useState } from 'react';
import { Lock, Eye, EyeOff, ArrowRight, ArrowLeft, ShieldAlert, Clock } from 'lucide-react';
import { authenticateUser, getLoginRateLimit, type AdminSession } from '../../cms/auth';
import { subscribeAdminLock, type AdminLockStatus } from '../../cms/adminLock';

interface AdminLoginProps {
  onSuccess: (session: AdminSession) => void;
  onExitToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onExitToSite }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lockStatus, setLockStatus] = useState<AdminLockStatus>({
    lockedByOther: false,
    lockedBySelf: false,
    lock: null,
  });
  const [rateLimitSec, setRateLimitSec] = useState<number>(() => getLoginRateLimit().remainingSeconds);

  useEffect(() => {
    return subscribeAdminLock((status) => {
      setLockStatus(status);
      if (!status.lockedByOther) {
        setError((prev) =>
          prev && prev.includes('another window or session') ? null : prev
        );
      }
    });
  }, []);

  useEffect(() => {
    if (rateLimitSec <= 0) return;
    const timer = window.setInterval(() => {
      const rem = getLoginRateLimit().remainingSeconds;
      setRateLimitSec(rem);
      if (rem <= 0) {
        setError(null);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [rateLimitSec]);

  const isLockedOut = lockStatus.lockedByOther || rateLimitSec > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockStatus.lockedByOther) {
      setError(
        'Another session is actively editing right now. Parallel access is blocked until that user signs out or closes their studio.'
      );
      return;
    }
    const res = authenticateUser(username, password);
    if (!res.ok) {
      setError(res.error);
      setRateLimitSec(getLoginRateLimit().remainingSeconds);
      return;
    }
    setError(null);
    onSuccess(res.session);
  };

  return (
    <div className="admin-studio-root min-h-screen bg-slate-950 text-white relative flex items-center justify-center p-4 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(0,153,255,0.22),transparent_70%)] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-md bg-white text-slate-900 rounded-3xl border border-slate-200/80 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
        <div className="logo-stripe h-1.5 w-full" />

        <div className="p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <img
              src="/uploads/2025/06/3axial-logo.webp"
              alt="3 Axial Steel Detailing"
              className="h-10 w-auto object-contain"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-slate-900 text-white">
              <Lock className="w-3 h-3 text-[#f47106]" />
              Admin Gate
            </span>
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              3 Axial Studio Sign In
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter your authorized studio credentials to manage site content, UI styles, and assets.
            </p>
          </div>

          {lockStatus.lockedByOther && (
            <div className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold leading-relaxed">
              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <div>
                <p className="font-bold">Studio In Use — Concurrent Login Blocked</p>
                <p className="font-normal text-amber-800 mt-0.5">
                  An authorized editor is currently logged in ({lockStatus.lock?.roleLabel ?? 'Active Session'}). Only one studio session may run at a time. Sign-in unlocks automatically when that session ends.
                </p>
              </div>
            </div>
          )}

          {rateLimitSec > 0 && !lockStatus.lockedByOther && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Security cooldown active — retry in {rateLimitSec}s.</span>
            </div>
          )}

          {error && !lockStatus.lockedByOther && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">Username</span>
              <input
                type="text"
                name="username"
                autoComplete="username"
                required
                autoFocus={!isLockedOut}
                disabled={isLockedOut}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  required
                  disabled={isLockedOut}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3.5 py-2.5 pr-10 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  disabled={isLockedOut}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer disabled:opacity-40"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={isLockedOut}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#f47106] hover:bg-[#dc6000] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-bold shadow-md transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span>{lockStatus.lockedByOther ? 'Studio Busy — Access Locked' : 'Sign In to Admin Studio'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0099ff] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Website</span>
            </button>
            <span className="text-[11px] font-mono text-slate-400">Restricted Access</span>
          </div>
        </div>
      </div>
    </div>
  );
};
