import React, { useState } from 'react';
import {
  History,
  KeyRound,
  UserPlus,
  Trash2,
  Download,
  ShieldCheck,
  Search,
  Check,
  AlertCircle,
} from 'lucide-react';
import {
  listAuditEntries,
  clearAuditEntries,
  listUsers,
  changeUserPassword,
  addUserAccount,
  deleteUserAccount,
  type AdminSession,
  type AdminRole,
} from '../../cms/auth';
import { SectionGroup } from './AdminControls';

interface AdminAuditAndUsersProps {
  session: AdminSession;
}

export const AdminAuditAndUsers: React.FC<AdminAuditAndUsersProps> = ({ session }) => {
  const [auditEntries, setAuditEntries] = useState(() => listAuditEntries());
  const [users, setUsers] = useState(() => listUsers());
  const [userFilter, setUserFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Change password state
  const [pwTarget, setPwTarget] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Add user state
  const [newUsername, setNewUsername] = useState('');
  const [newUserRole, setNewUserRole] = useState<AdminRole>('editor');
  const [newUserPass, setNewUserPass] = useState('');
  const [newUserPassConfirm, setNewUserPassConfirm] = useState('');

  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Strict access control: only admin role may view Audit Log & User Management
  if (session.role !== 'admin') {
    return null;
  }

  const flash = (text: string, type: 'ok' | 'err' = 'ok') => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4500);
  };

  const refreshData = () => {
    setAuditEntries(listAuditEntries());
    setUsers(listUsers());
  };

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwTarget) return;
    if (newPassword !== confirmPassword) {
      flash('New passwords do not match.', 'err');
      return;
    }
    const res = changeUserPassword(session, pwTarget, newPassword);
    if (!res.ok) {
      flash(res.error ?? 'Failed to update password.', 'err');
      return;
    }
    setPwTarget(null);
    setNewPassword('');
    setConfirmPassword('');
    refreshData();
    flash(`Password updated cleanly for "${pwTarget}".`);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserPass !== newUserPassConfirm) {
      flash('Initial passwords do not match.', 'err');
      return;
    }
    const res = addUserAccount(session, newUsername, newUserPass, newUserRole);
    if (!res.ok) {
      flash(res.error ?? 'Could not create user.', 'err');
      return;
    }
    setNewUsername('');
    setNewUserPass('');
    setNewUserPassConfirm('');
    setNewUserRole('editor');
    refreshData();
    flash(`User "${newUsername.trim()}" created successfully.`);
  };

  const handleDeleteUser = (id: string, label: string) => {
    if (!window.confirm(`Delete user "${label}"? They will immediately lose access to the admin studio.`)) {
      return;
    }
    const res = deleteUserAccount(session, id);
    if (!res.ok) {
      flash(res.error ?? 'Could not delete user.', 'err');
      return;
    }
    refreshData();
    flash(`Deleted user "${label}".`);
  };

  const handleClearLog = () => {
    if (!window.confirm('Clear all recorded change history entries?')) return;
    clearAuditEntries(session);
    refreshData();
    flash('Audit log cleared.');
  };

  const handleExportAudit = () => {
    const blob = new Blob([JSON.stringify(auditEntries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `3axial-audit-log-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const uniqueActors = Array.from(new Set(auditEntries.map((a) => a.username)));
  const filteredEntries = auditEntries.filter((entry) => {
    if (userFilter !== 'all' && entry.username !== userFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      return (
        entry.path.toLowerCase().includes(q) ||
        entry.fromValue.toLowerCase().includes(q) ||
        entry.toValue.toLowerCase().includes(q) ||
        entry.username.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {notice && (
        <div
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold ${
            notice.type === 'err'
              ? 'bg-red-50 border border-red-200 text-red-700'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
          }`}
        >
          {notice.type === 'err' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
          <span>{notice.text}</span>
        </div>
      )}

      {/* 1. Admin-Only Change Audit Log */}
      <SectionGroup
        groupId="admin-audit-log"
        title="Website Change Audit Log (Admin Only)"
        subtitle="Tracks who published edits, exact timestamp, field changed, and Before → After values."
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportAudit}
              disabled={auditEntries.length === 0}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-[11px] font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Log</span>
            </button>
            <button
              type="button"
              onClick={handleClearLog}
              disabled={auditEntries.length === 0}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 disabled:opacity-40 text-red-600 text-[11px] font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search section, field, old or new text..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#0099ff]"
            />
          </div>

          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:border-[#0099ff]"
          >
            <option value="all">All Users ({auditEntries.length})</option>
            {uniqueActors.map((u) => (
              <option key={u} value={u}>
                User: {u}
              </option>
            ))}
          </select>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200 flex flex-col items-center gap-2">
            <History className="w-5 h-5 text-slate-300" />
            <span>
              No changes logged yet. Any edit committed with <strong>Save &amp; Publish</strong> will record who changed what from what to what here.
            </span>
          </div>
        ) : (
          <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        entry.role === 'admin'
                          ? 'bg-[#f47106]/15 text-[#c25e00] border border-[#f47106]/30'
                          : 'bg-[#0099ff]/12 text-[#007acc] border border-[#0099ff]/25'
                      }`}
                    >
                      {entry.username}
                    </span>
                    <span className="font-mono font-semibold text-slate-800 break-all">
                      {entry.path}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 shrink-0">
                    {new Date(entry.timestamp).toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-red-50/80 border border-red-200/70 text-red-900 break-words">
                    <span className="block text-[10px] font-mono uppercase font-bold text-red-600 mb-0.5">
                      Changed From
                    </span>
                    <span className="text-[11px] leading-snug block">{entry.fromValue}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50/80 border border-emerald-200/70 text-emerald-950 break-words">
                    <span className="block text-[10px] font-mono uppercase font-bold text-emerald-700 mb-0.5">
                      Changed To
                    </span>
                    <span className="text-[11px] leading-snug block">{entry.toValue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionGroup>

      {/* 2. Admin-Only User Accounts & Password Controls */}
      <SectionGroup
        groupId="admin-users"
        title="Studio Users & Password Management (Admin Only)"
        subtitle="Manage account passwords and create additional editor or administrator logins."
      >
        <div className="space-y-2.5">
          {users.map((u) => {
            const isEditingPw = pwTarget === u.id;
            return (
              <div
                key={u.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className={`w-4 h-4 ${u.role === 'admin' ? 'text-[#f47106]' : 'text-[#0099ff]'}`}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono text-slate-900">{u.username}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            u.role === 'admin'
                              ? 'bg-[#f47106]/15 text-[#c25e00]'
                              : 'bg-[#0099ff]/12 text-[#007acc]'
                          }`}
                        >
                          {u.role === 'admin' ? 'Super Admin' : 'Editor'}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block">
                        Last login: {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPwTarget(isEditingPw ? null : u.id);
                        setNewPassword('');
                        setConfirmPassword('');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#0099ff]/10 text-[#0099ff] border border-slate-200 text-[11px] font-semibold cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{isEditingPw ? 'Cancel' : 'Change Password'}</span>
                    </button>

                    {!u.isPrimaryAdmin && u.id !== 'seed-adm' && u.username !== session.username && (
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(u.id, u.username)}
                        className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-500 border border-slate-200 cursor-pointer"
                        title={`Delete user ${u.username}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {isEditingPw && (
                  <form
                    onSubmit={handlePasswordChangeSubmit}
                    className="p-3 rounded-xl bg-white border border-[#0099ff]/30 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end"
                  >
                    <label className="block space-y-1">
                      <span className="block text-[11px] font-semibold text-slate-700">New Password</span>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min 8 chars"
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0099ff]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="block text-[11px] font-semibold text-slate-700">Confirm Password</span>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat password"
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0099ff]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-[#0099ff] hover:bg-[#007acc] text-white text-xs font-bold cursor-pointer"
                    >
                      Save Password
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>

        {/* Add New User Form */}
        <form
          onSubmit={handleCreateUser}
          className="mt-4 pt-4 border-t border-slate-100 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <UserPlus className="w-4 h-4 text-[#f47106]" />
            <span>Add New User Account</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-700">Username</span>
              <input
                type="text"
                required
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="e.g. karthik.m"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0099ff]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-700">Role</span>
              <select
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value as AdminRole)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0099ff]"
              >
                <option value="editor">Editor (Content &amp; UI only)</option>
                <option value="admin">Super Admin (Full + Audit &amp; Users)</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-700">Initial Password</span>
              <input
                type="password"
                required
                minLength={8}
                value={newUserPass}
                onChange={(e) => setNewUserPass(e.target.value)}
                placeholder="Min 8 characters"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0099ff]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-semibold text-slate-700">Confirm Password</span>
              <input
                type="password"
                required
                minLength={8}
                value={newUserPassConfirm}
                onChange={(e) => setNewUserPassConfirm(e.target.value)}
                placeholder="Repeat password"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0099ff]"
              />
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f47106] hover:bg-[#dc6000] text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Create User</span>
          </button>
        </form>
      </SectionGroup>
    </div>
  );
};
