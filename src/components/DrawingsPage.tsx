import React from 'react';
import { PageHeader } from './PageHeader';
import { SampleDrawingsSection } from './SampleDrawingsSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';

interface DrawingsPageProps {
  onNavigateHome: () => void;
}

export const DrawingsPage: React.FC<DrawingsPageProps> = ({
  onNavigateHome
}) => {
  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      <PageHeader
        title="Sample Tekla Shop Drawings & Erection Diagrams"
        subtitle="High-resolution sample drawing sheets for anchor bolt plans, assemblies, and miscellaneous metal details."
        badge="Technical Quality Check"
        currentTab="Sample Drawings"
        onNavigateHome={onNavigateHome}
      />

      <div className="section">
        <SampleDrawingsSection />

        {/* Quality Standard Note */}
        <div className="shell mt-8 sm:mt-10">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-7 sm:p-10 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-xs text-slate-600">
            <ScrollReveal delay={0} className="space-y-2">
              <strong className="text-slate-900 block font-display font-medium text-base">3-Tier Quality Control</strong>
              <p className="leading-relaxed">All shop drawing sheets are audited by Senior Checker, Project Manager, and PE Engineer before issuance to ensure zero shop floor rework.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.06} className="space-y-2">
              <strong className="text-slate-900 block font-display font-medium text-base">PE/SE Stamped Calculations</strong>
              <p className="leading-relaxed">Complete structural connection design packages with limit-state calculations, FEA reports, and PE stamps under AISC 360/341.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.12} className="space-y-2">
              <strong className="text-slate-900 block font-display font-medium text-base">CNC &amp; KSS Output Files</strong>
              <p className="leading-relaxed">Delivering DXF, NC1, DSTV, and KSS files formatted for direct loading into automated CNC beam lines and coping machines.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.18} className="space-y-2">
              <strong className="text-slate-900 block font-display font-medium text-base">Dual System Compatibility</strong>
              <p className="leading-relaxed">Fabrication packages strictly formatted for US AISC imperial (fractions/decimals) and Canadian CISC metric standards.</p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
