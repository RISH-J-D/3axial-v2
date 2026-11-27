import React from 'react';
import { PageHeader } from './PageHeader';
import { ServicesSection } from './ServicesSection';
import { ContactQuoteSection } from './ContactQuoteSection';
import { Backdrop } from './Backdrop';
import { ArrowUpRight, ShieldCheck, Award } from 'lucide-react';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenEnquire,
  onShowToast
}) => {
  const codeStandards = [
    { code: 'AISC 360-16', region: 'USA (Imperial / Metric)', desc: 'Specification for Structural Steel Buildings (LRFD & ASD design methods).' },
    { code: 'AISC 341-16', region: 'USA (Seismic Provisions)', desc: 'Seismic Design Manual for High-Risk Earthquake & Heavy Lateral Load Zones.' },
    { code: 'CISC S16', region: 'Canada (Metric Standard)', desc: 'Design of Steel Structures (Canadian Institute of Steel Construction).' },
    { code: 'BS EN 1993', region: 'Europe / UK (Eurocode 3)', desc: 'Design of Steel Structures for European Commercial & Industrial Assets.' },
    { code: 'AS 4100', region: 'Australia / NZ', desc: 'Steel Structures Code for High Tensile Bolting & Member Connections.' }
  ];

  const qualityTiers = [
    {
      tier: 'Tier 01',
      title: 'Automated Model Audit & Clash Scripts',
      desc: 'Custom Tekla C# Open API macros audit every beam, column, and plate against spatial clearances, minimum bolt edge distances, and 3D architectural clashes.',
      highlight: 'Tekla Open API Automation',
      color: '#1270F9'
    },
    {
      tier: 'Tier 02',
      title: 'Senior Peer Review & Fabrication Checker',
      desc: 'Independent seasoned checkers verify shop fit-up, assembly piece marks, weld throat callouts, paint masks, and shipping envelope transport limits.',
      highlight: 'Shop Fit-Up Verification',
      color: '#F47106'
    },
    {
      tier: 'Tier 03',
      title: 'Structural PE & PM Final Sign-Off',
      desc: 'Project Manager and Licensed Professional Engineers conduct final contract alignment audits and validate automated DSTV, NC1, and DXF machine data.',
      highlight: 'PE / SE Stamped Sign-Off',
      color: '#28A44A'
    }
  ];

  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      {/* Sub Header Banner */}
      <PageHeader
        title="Comprehensive Steel Detailing & Engineering Services"
        subtitle="PE stamped connection engineering, 3D Tekla BIM modeling, and fabrication shop drawings delivered with guaranteed zero clash tolerance."
        badge="Our Capabilities"
        currentTab="Services"
        onNavigateHome={onNavigateHome}
      />

      <div className="space-y-0">
        {/* Services Grid Section */}
        <ServicesSection onOpenEnquire={onOpenEnquire} />

        {/* 3-Tier Quality Assurance & Connection Engineering Spotlight */}
        <div className="section border-b border-[#929da7]/35 bg-transparent">
          <div className="shell space-y-8">
            <div className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#929da7]/25">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs uppercase tracking-widest font-bold text-[#28A44A] px-2.5 py-0.5 rounded bg-[#28A44A]/10 border border-[#28A44A]/25">
                      Quality Control Architecture
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest font-bold text-[#1270F9] px-2.5 py-0.5 rounded bg-[#1270F9]/10 border border-[#1270F9]/25">
                      PE / SE Stamped
                    </span>
                  </div>
                  <h2 className="display-sm text-slate-900">
                    Our 3-Tier Zero-Rework Quality Assurance Protocol<span className="text-[#28A44A]">.</span>
                  </h2>
                  <p className="text-slate-600 text-sm mt-2 max-w-3xl">
                    Every structural assembly drawing and calculation book undergoes rigorous three-stage independent auditing before issuance to guarantee 100% shop floor fit-up.
                  </p>
                </div>
                <button
                  onClick={onOpenEnquire}
                  className="btn btn-accent self-start shrink-0"
                >
                  <Award className="w-4 h-4" />
                  <span>Request Quality Brief</span>
                </button>
              </div>

              {/* 3 Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {qualityTiers.map((t, idx) => (
                  <div
                    key={idx}
                    style={{ borderTopColor: t.color }}
                    className="p-6 rounded-2xl bg-white border border-slate-200 border-t-4 shadow-xs flex flex-col justify-between text-left space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          style={{ color: t.color, backgroundColor: `${t.color}15`, borderColor: `${t.color}30` }}
                          className="font-mono text-xs font-bold px-2.5 py-0.5 rounded border"
                        >
                          {t.tier}
                        </span>
                        <ShieldCheck style={{ color: t.color }} className="w-4 h-4" />
                      </div>
                      <h3 className="font-display font-bold text-slate-900 text-lg leading-snug">
                        {t.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {t.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono font-semibold">
                      <span className="text-slate-400">Standard</span>
                      <span style={{ color: t.color }}>{t.highlight}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Design Code Standards Table */}
        <div className="section border-b border-[#929da7]/35 bg-transparent">
          <div className="shell">
            <div className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#929da7]/25">
                <div>
                  <p className="eyebrow mb-2">
                    Engineering Codes
                  </p>
                  <h2 className="display-sm text-slate-900">Global Structural Code Compliance<span className="dot">.</span></h2>
                </div>
                <button
                  onClick={onOpenEnquire}
                  className="btn btn-primary self-start"
                >
                  <span>Consult Engineering Lead</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50/90 border-b border-[#929da7]/30 text-slate-900">
                    <tr>
                      <th className="py-3.5 px-4 label text-slate-700">Design Code Standard</th>
                      <th className="py-3.5 px-4 label text-slate-700">Market Region</th>
                      <th className="py-3.5 px-4 label text-slate-700">Specification & Application</th>
                      <th className="py-3.5 px-4 text-center label text-slate-700">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#929da7]/20 font-normal">
                    {codeStandards.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 px-4 font-mono font-semibold text-[#0099ff]">{item.code}</td>
                        <td className="py-4 px-4 font-medium text-slate-900">{item.region}</td>
                        <td className="py-4 px-4 text-slate-600">{item.desc}</td>
                        <td className="py-4 px-4 text-center">
                          <span className="chip bg-emerald-50 border-emerald-200 text-emerald-800">
                            Active Standard
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Inquiries Section */}
        <ContactQuoteSection onShowToast={onShowToast} />
      </div>
    </Backdrop>
  );
};
