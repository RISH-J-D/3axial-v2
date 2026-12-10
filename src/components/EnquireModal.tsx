import React, { useState } from 'react';
import { X, ArrowUpRight, AlertCircle } from 'lucide-react';
import { sendMailViaResend } from '../utils/mailService';

interface EnquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const EnquireModal: React.FC<EnquireModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Pre-bid Estimations & ABM');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res = await sendMailViaResend({
      type: 'bid',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      scope: service,
      notes: details.trim(),
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      onShowToast(res.error);
      return;
    }

    onShowToast('Request submitted! Our engineering team will review your specifications and issue a quote shortly.');
    setName('');
    setPhone('');
    setEmail('');
    setService('Pre-bid Estimations & ABM');
    setDetails('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto shadow-2xl border border-slate-200 animate-fadeIn">
        <div className="p-6 sm:p-7 bg-slate-50/80 flex items-center justify-between border-b border-slate-100">
          <div>
            <span className="eyebrow block mb-1">Direct Engineering Desk</span>
            <h3 className="font-display font-medium text-lg sm:text-xl text-slate-900">Request a Project Bid</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          {error && (
            <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="label block mb-1.5 text-slate-600">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label block mb-1.5 text-slate-600">Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="label block mb-1.5 text-slate-600">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label className="label block mb-1.5 text-slate-600">Service Required</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-all"
            >
              <option>Pre-bid Estimations &amp; ABM</option>
              <option>Structural Steel Detailing</option>
              <option>Miscellaneous Steel Detailing</option>
              <option>Connection Design &amp; Stamping</option>
              <option>Joist &amp; Deck Layouts</option>
            </select>
          </div>

          <div>
            <label className="label block mb-1.5 text-slate-600">Project Details / Message</label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us about your project tonnage, timeline, and location..."
              className="w-full px-4 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0099ff] focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full justify-center mt-2 disabled:opacity-60"
          >
            {submitting ? (
              <span>Submitting Quote Request...</span>
            ) : (
              <>
                <span>Submit Bid Request</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
