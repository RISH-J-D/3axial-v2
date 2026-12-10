import React from 'react';
import { PageHeader } from './PageHeader';
import { SampleDrawingsSection } from './SampleDrawingsSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface DrawingsPageProps {
  onNavigateHome: () => void;
  onOpenBrochure?: () => void;
}

export const DrawingsPage: React.FC<DrawingsPageProps> = ({
  onNavigateHome,
  onOpenBrochure
}) => {
  const { config } = useSiteConfig();
  const { drawings } = config;

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <div
        data-edit-section="drawings"
        data-edit-group="drawings-header"
        data-edit-label="Sample Drawings Header"
        data-edit-field="Header Badge, Title & Subtitle"
      >
        <PageHeader
          title={drawings.header.title}
          subtitle={drawings.header.subtitle}
          badge={drawings.header.badge}
          currentTab="Sample Drawings"
          onNavigateHome={onNavigateHome}
        />
      </div>

      <div
        data-edit-section="drawings"
        data-edit-group="drawings-sheets"
        data-edit-label="Sample Drawings Gallery & Package Button"
        data-edit-field="Add / Edit / Delete Sample Drawings & Categories"
        className="section"
      >
        <SampleDrawingsSection onOpenBrochure={onOpenBrochure} />

        {/* Quality Standard Note */}
        <div className="shell mt-8 sm:mt-10">
          <div className="ag-grid ag-user-cols ag-gap-md bg-white border border-slate-200/80 rounded-3xl p-7 sm:p-10 shadow-xs sm:ag-cols-2 lg:ag-cols-4 text-xs text-slate-600">
            {drawings.qualityNotes.map((note, idx) => (
              <ScrollReveal
                key={note.id}
                delay={idx * 0.06}
                data-drag-list="drawings.qualityNotes"
                data-drag-index={idx}
                data-drag-label={note.value}
                className="space-y-2"
              >
                <strong className="text-slate-900 block font-display font-medium text-base">{note.value}</strong>
                <p className="leading-relaxed">{note.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
