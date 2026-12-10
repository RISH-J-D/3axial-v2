import React, { useState } from 'react';
import { ArrowUpRight, AlertCircle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { sanitizeHref } from '../cms/sanitize';
import { sendMailViaResend } from '../utils/mailService';

interface ContactQuoteSectionProps {
  onShowToast: (msg: string) => void;
  onOpenBrochure?: () => void;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({ onShowToast, onOpenBrochure }) => {
  const { config } = useSiteConfig();
  const { contact, chrome } = config;
  const telHref = `tel:${chrome.phone.replace(/[^+\d]/g, '')}`;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    scope: 'Structural Steel Detailing',
    standards: 'AISC 360-16 / AISC 341',
    tonnage: '500 - 1500 Tons',
    turnaround: 'Standard Milestone Plan',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    const res = await sendMailViaResend({
      type: 'contact',
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      scope: formData.scope,
      standards: formData.standards,
      notes: formData.notes.trim(),
    });
    setIsSubmitting(false);

    if (!res.ok) {
      setSubmitError(res.error);
      onShowToast(res.error);
      return;
    }

    setIsSuccess(true);
    onShowToast('Engineering inquiry sent to info@3axialsteeldetail.com! An estimation lead will review within 2 to 4 business hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      scope: 'Structural Steel Detailing',
      standards: 'AISC 360-16 / AISC 341',
      tonnage: '500 - 1500 Tons',
      turnaround: 'Standard Milestone Plan',
      notes: ''
    });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="section pt-4 pb-20 border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left Column: Direct Estimation Desk Form + Capabilities Deck Below */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            <ScrollReveal
              delay={0}
              data-edit-section="contact"
              data-edit-group="contact-desk"
              data-edit-label="Direct Estimation Form"
              data-edit-field="Quote Desk Eyebrow, Heading & Subtitle"
              className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-6 sm:p-9 shadow-sm relative flex-1 flex flex-col justify-between"
            >
              <div className="mb-6">
                <span className="eyebrow block mb-2">{contact.quoteEyebrow}</span>
                <h3 className="display-sm text-2xl sm:text-3xl text-slate-900">
                  {contact.quoteHeading}<span className="dot">.</span>
                </h3>
                <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                  {contact.quoteSubtitle}
                </p>
              </div>

              {submitError && (
                <div className="mb-5 flex items-start gap-2 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {isSuccess && (
                <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                  <h4 className="font-display font-bold text-sm text-slate-900">Inquiry Transmitted Successfully</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Our senior estimator will contact you within 2 to 4 business hours.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4.5 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Contact Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Company Name</label>
                    <input
                      type="text"
                      placeholder="Your steel or construction company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Service Needed</label>
                    <select
                      value={formData.scope}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                      className="field cursor-pointer"
                    >
                      <option value="Structural Steel Detailing">Structural Steel Detailing</option>
                      <option value="Miscellaneous Steel (Stairs & Rails)">Miscellaneous Steel (Stairs & Rails)</option>
                      <option value="Pre-Bid Estimation & ABM Takeoff">Pre-Bid Estimation & ABM Takeoff</option>
                      <option value="Connection Design & PE Stamping">Connection Design & PE Stamping</option>
                      <option value="Industrial Piping & Piperacks">Industrial Piping & Piperacks</option>
                      <option value="Full Turnkey Detailing Package">Full Turnkey Detailing Package</option>
                    </select>
                  </div>
                  <div>
                    <label className="label block mb-1.5 text-slate-700 font-bold">Building Standard</label>
                    <select
                      value={formData.standards}
                      onChange={(e) => setFormData({ ...formData, standards: e.target.value })}
                      className="field cursor-pointer"
                    >
                      <option value="AISC 360-16 / AISC 341">AISC 360-16 / AISC 341 (USA)</option>
                      <option value="CISC S16 Specification">CISC S16 (Canada)</option>
                      <option value="Eurocode 3 (EN 1993)">Eurocode 3 (Europe / UK)</option>
                      <option value="AS 4100 / AS/NZS 5131">AS 4100 / AS/NZS (Australia)</option>
                      <option value="Multi-Regional Specification">Other / Multiple Regions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label block mb-1.5 text-slate-700 font-bold">Project Details &amp; Timeline</label>
                  <textarea
                    rows={4}
                    placeholder="Share approximate steel tonnage, delivery schedule, or stamped connection needs..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="field resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full justify-center py-4 text-base font-bold shadow-lg mt-2"
                >
                  {isSubmitting ? (
                    <span>Sending Request...</span>
                  ) : (
                    <>
                      <span>{contact.quoteSubmitButton || 'Send Project Quote Request'}</span>
                      <ArrowUpRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </form>
            </ScrollReveal>

            {/* Download Corporate Brochure Card (Placed Below Direct Estimation Desk) */}
            <ScrollReveal
              delay={0.1}
              data-edit-section="contact"
              data-edit-group="contact-desk"
              data-edit-label="Capabilities Deck & Brochure Card"
              data-edit-field="Capabilities Deck Heading, Deck Button Label & Brochure PDF URL"
              className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="space-y-1.5">
                <span className="label text-[#0099ff] block font-bold">{contact.deckEyebrow}</span>
                <h4 className="font-display font-bold text-slate-900 text-base sm:text-lg">{contact.deckHeading}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-xl">
                  {contact.deckDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onOpenBrochure) {
                    onOpenBrochure();
                  } else {
                    window.open(contact.brochureUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="btn btn-ghost bg-white border border-[#929da7]/35 px-6 py-3.5 text-sm font-bold shrink-0"
              >
                <span>{contact.deckButtonLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#0099ff]" />
              </button>
            </ScrollReveal>
          </div>

          {/* Right Column: Office Locations + Direct Phone & Email */}
          <div
            data-edit-section="contact"
            data-edit-group="contact-offices"
            data-edit-label="Global Offices, Phone & Email Cards"
            data-edit-field="Global Offices (Add / Edit / Delete) & TopBar Phone/Email"
            className="lg:col-span-5 flex flex-col gap-5 h-full"
          >
            {contact.offices.map((office, idx) => (
              <ScrollReveal
                key={office.id}
                delay={idx * 0.06}
                data-drag-list="contact.offices"
                data-drag-index={idx}
                data-drag-label={office.title}
              >
                <a
                  href={sanitizeHref(office.mapUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ borderLeftColor: office.accentColor }}
                  className="cms-card group block bg-[#fdfdfe] border border-[#929da7]/35 hover:border-[#0099ff] rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all border-l-4"
                  title={`Open ${office.title} on Google Maps`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span style={{ color: office.accentColor }} className="label font-bold block text-[11px]">
                        {office.tag ?? office.title}
                      </span>
                      <h4 className="font-display font-bold text-slate-900 text-base sm:text-lg transition-colors mt-0.5">
                        {office.title}
                      </h4>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 transition-all shrink-0 mt-1" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mt-2">
                    {office.address}
                  </p>

                  <div style={{ color: office.accentColor }} className="mt-3 pt-3 border-t border-[#929da7]/20 flex items-center gap-1.5 text-xs font-mono font-bold">
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </ScrollReveal>
            ))}

            {/* Direct Phone & Email (Anchored Equal to Left Column Height) */}
            <ScrollReveal delay={0.14} className="cms-card bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-5 sm:p-6 shadow-xs flex-1 flex flex-col justify-center space-y-4">
              <div>
                <h4 className="font-display font-bold text-slate-900 text-sm">Direct Phone</h4>
                <a href={telHref} className="text-sm sm:text-base font-mono font-bold text-[#0099ff] hover:text-[#f47106] transition-colors block mt-0.5">
                  {chrome.phone}
                </a>
                <span className="text-xs text-slate-500 font-mono">24/7 dual-shift operations across US &amp; APAC hours</span>
              </div>

              <div className="pt-3 border-t border-[#929da7]/20">
                <h4 className="font-display font-bold text-slate-900 text-sm">Email Enquiries</h4>
                <a href={`mailto:${chrome.email}`} className="text-sm sm:text-base font-mono font-bold text-[#0099ff] hover:text-[#f47106] transition-colors block mt-0.5">
                  {chrome.email}
                </a>
                <span className="text-xs text-slate-500 font-mono">Drawing files &amp; RFQ submissions</span>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </div>
    </div>
  );
};
