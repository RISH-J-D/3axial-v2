import React from 'react';
import { PageHeader } from './PageHeader';
import { ServicesSection } from './ServicesSection';
import { StickySpiralStandards } from './StickySpiralStandards';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenEnquire,
}) => {
  const qualityTiers = [
    {
      tier: 'Model Audit',
      title: 'Automated Model Audit & Clash Scripts',
      desc: 'Custom Tekla C# Open API macros audit every beam, column, and plate against spatial clearances, minimum bolt edge distances, and 3D architectural clashes.',
      highlight: 'Tekla Open API Automation',
      color: '#1270F9'
    },
    {
      tier: 'Peer Review',
      title: 'Senior Peer Review & Fabrication Checker',
      desc: 'Independent seasoned checkers verify shop fit-up, assembly piece marks, weld throat callouts, paint masks, and shipping envelope transport limits.',
      highlight: 'Shop Fit-Up Verification',
      color: '#F47106'
    },
    {
      tier: 'Final Sign-Off',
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
        {/* Services Stacking Deck */}
        <ServicesSection onOpenEnquire={onOpenEnquire} />

        {/* 3-Tier Quality Assurance & Connection Engineering Spotlight */}
        <div className="section border-b border-[#929da7]/35 bg-transparent">
          <div className="shell space-y-8">
            <div className="bg-[#fdfdfe] border border-[#929da7]/35 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#929da7]/25">
                <div>
                  <ScrollReveal delay={0} className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="font-mono text-xs sm:text-[13px] uppercase tracking-widest font-bold text-[#28A44A] px-3 py-1 rounded bg-[#28A44A]/10 border border-[#28A44A]/25">
                      Quality Control Architecture
                    </span>
                    <span className="font-mono text-xs sm:text-[13px] uppercase tracking-widest font-bold text-[#1270F9] px-3 py-1 rounded bg-[#1270F9]/10 border border-[#1270F9]/25">
                      PE / SE Stamped
                    </span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.05}>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 leading-tight tracking-tight">
                      3-Tier Quality Assurance<span className="text-[#28A44A]">.</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <p className="text-slate-600 text-base sm:text-lg mt-2.5 max-w-3xl leading-relaxed">
                      Every structural assembly drawing and calculation book undergoes rigorous three-stage independent auditing before issuance to guarantee 100% shop floor fit-up.
                    </p>
                  </ScrollReveal>
                </div>
                <ScrollReveal delay={0.12} className="self-start shrink-0">
                  <button
                    onClick={onOpenEnquire}
                    className="btn btn-accent"
                  >
                    <span>Request Quality Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </ScrollReveal>
              </div>

              {/* 3 Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {qualityTiers.map((t, idx) => (
                  <ScrollReveal
                    key={idx}
                    delay={idx * 0.08}
                    style={{ borderTopColor: t.color }}
                    className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 border-t-4 shadow-xs flex flex-col justify-between text-left space-y-5"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span
                          style={{ color: t.color, backgroundColor: `${t.color}15`, borderColor: `${t.color}30` }}
                          className="font-mono text-xs sm:text-sm font-bold px-3 py-1 rounded border"
                        >
                          {t.tier}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-slate-900 text-xl sm:text-[22px] leading-snug">
                        {t.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {t.desc}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-[13px] font-mono font-semibold">
                      <span className="text-slate-400">Standard</span>
                      <span style={{ color: t.color }}>{t.highlight}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Structural Code Compliance — Sticky Spiral 3D Steps Component */}
        <StickySpiralStandards onOpenEnquire={onOpenEnquire} />
      </div>
    </Backdrop>
  );
};
