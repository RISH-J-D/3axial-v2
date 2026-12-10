import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Upload, X, AlertCircle } from 'lucide-react';
import type { JobOpening } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { sendMailViaResend, validatePdfResume } from '../utils/mailService';

interface CareersSectionProps {
  onShowToast: (msg: string) => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ onShowToast }) => {
  const { config } = useSiteConfig();
  const { careers } = config;
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetModalForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setExperience('');
    setResumeFile(null);
    setFileError(null);
    setSubmitError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleResumePicked = async (file: File | undefined) => {
    if (!file) return;
    setFileError(null);
    const check = await validatePdfResume(file);
    if (!check.ok) {
      setResumeFile(null);
      setFileError(check.error);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setResumeFile(file);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    setSubmitError(null);

    if (resumeFile) {
      const check = await validatePdfResume(resumeFile);
      if (!check.ok) {
        setFileError(check.error);
        return;
      }
    }

    setSubmitting(true);
    const res = await sendMailViaResend({
      type: 'career',
      jobTitle: selectedJob.title,
      department: selectedJob.department,
      location: selectedJob.location,
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      experience: experience.trim(),
      resumeFile,
    });
    setSubmitting(false);

    if (!res.ok) {
      setSubmitError(res.error);
      onShowToast(res.error);
      return;
    }

    onShowToast(`Application submitted successfully for ${selectedJob.title}! Sent to career@3axialsteeldetail.com.`);
    resetModalForm();
    setSelectedJob(null);
  };

  return (
    <div
      data-edit-section="careers"
      data-edit-group="careers-jobs"
      data-edit-label="Career Positions & Requirements"
      data-edit-field="Add New Career Position / Edit / Delete Openings"
      className="section border-b border-[#929da7]/35 bg-transparent"
    >
      <div className="shell">

        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <p className="eyebrow mb-2">
              {careers.sectionEyebrow}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display-md">
              {careers.sectionHeading}<span className="dot">.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede text-sm mt-3">
              {careers.sectionSubtitle}
            </p>
          </ScrollReveal>
        </div>

        {careers.jobs.length === 0 ? (
          <div className="cms-card bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-10 text-center text-slate-600 text-sm">
            No open engineering positions are currently listed. Check back soon or reach out via Contact Us.
          </div>
        ) : (
          <div className="ag-grid ag-gap-lg md:ag-cols-2">
            {careers.jobs.map((job, idx) => (
              <ScrollReveal
                key={job.id}
                delay={(idx % 2) * 0.14}
                data-drag-list="careers.jobs"
                data-drag-index={idx}
                data-drag-label={job.title}
                className={`cms-card bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs hover:border-[#0099ff] transition-all flex flex-col justify-between border-t-4 ${idx % 2 === 0 ? 'border-t-[#0099ff]' : 'border-t-[#f47106]'
                  }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="chip text-[#0099ff]">
                      {job.department}
                    </span>
                    <span className="label text-[#f47106]">
                      {job.location}
                    </span>
                  </div>

                  <h3 className="font-display font-medium text-xl text-slate-900 mb-3">
                    {job.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                    {job.description}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                    <span className="label text-slate-400 block mb-2">Requirements</span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {job.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0099ff]" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="label text-slate-500 font-mono">Full-Time · {job.location}</span>
                  <button
                    onClick={() => {
                      resetModalForm();
                      setSelectedJob(job);
                    }}
                    className="btn btn-primary"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Application Modal */}
        <AnimatePresence>
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md overflow-y-auto">
              <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92dvh] overflow-y-auto p-6 sm:p-8 border border-slate-200 shadow-2xl relative">
                <button
                  type="button"
                  onClick={() => {
                    resetModalForm();
                    setSelectedJob(null);
                  }}
                  className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  aria-label="Close application modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="eyebrow block mb-1">Career Application</span>
                <h3 className="font-display font-medium text-xl text-slate-900 mb-2 pr-8">{selectedJob.title}</h3>
                <p className="label text-slate-500 mb-6">{selectedJob.department} · {selectedJob.location}</p>

                {submitError && (
                  <div className="mb-4 flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="label block mb-1 text-slate-600">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label block mb-1 text-slate-600">Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="label block mb-1 text-slate-600">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90000 00000"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label block mb-1 text-slate-600">Years of Tekla Experience</label>
                    <input
                      type="text"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="e.g. 5 Years in Commercial Detailing"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="label block mb-1 text-slate-600">Attach Resume / CV (PDF Only)</label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => void handleResumePicked(e.target.files?.[0])}
                      className="hidden"
                    />

                    {!resumeFile ? (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          void handleResumePicked(e.dataTransfer.files?.[0]);
                        }}
                        className="border border-dashed border-slate-300 hover:border-[#0099ff] bg-slate-50 hover:bg-[#0099ff]/5 rounded-xl p-4 text-center cursor-pointer transition-colors"
                      >
                        <Upload className="w-4 h-4 text-[#0099ff] mx-auto mb-1" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0099ff] block mb-0.5">
                          PDF Upload Only (Max 5 MB)
                        </span>
                        <span className="label text-slate-500 block">
                          Click to browse or drop your .pdf resume
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{resumeFile.name}</p>
                            <p className="text-[10px] font-mono text-emerald-700">
                              {Math.max(1, Math.round(resumeFile.size / 1024))} KB · Verified PDF
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            setFileError(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-emerald-200 cursor-pointer shrink-0"
                          aria-label="Remove resume PDF"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {fileError && (
                      <p className="mt-1.5 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fileError}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full justify-center mt-2 disabled:opacity-60"
                  >
                    {submitting ? 'Sending Application...' : 'Send Application'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
