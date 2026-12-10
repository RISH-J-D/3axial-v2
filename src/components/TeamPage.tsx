import React from 'react';
import { PageHeader } from './PageHeader';
import { TeamSection } from './TeamSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface TeamPageProps {
  onNavigateHome: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({
  onNavigateHome
}) => {
  const { config } = useSiteConfig();
  const { team } = config;

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <div
        data-edit-section="team"
        data-edit-group="team-header"
        data-edit-label="Team Page Header Banner"
        data-edit-field="Header Badge, Title & Subtitle"
      >
        <PageHeader
          title={team.header.title}
          subtitle={team.header.subtitle}
          badge={team.header.badge}
          currentTab="Our Team"
          onNavigateHome={onNavigateHome}
        />
      </div>

      <TeamSection />

      {team.highlights.length > 0 && (
        <div
          data-edit-section="team"
          data-edit-group="team-highlights"
          data-edit-label="Production Strength Highlights"
          data-edit-field="Add / Edit / Delete Team Highlights"
          className="py-8 sm:py-10"
        >
          <div className="shell">
            <div className="ag-grid ag-gap-md md:ag-cols-2 bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-xs">
              {team.highlights.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  delay={idx * 0.06}
                  data-drag-list="team.highlights"
                  data-drag-index={idx}
                  data-drag-label={item.value}
                  className="space-y-2"
                >
                  <span className="display-sm text-2xl font-display font-medium text-slate-900 block">{item.value}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      )}
    </Backdrop>
  );
};
