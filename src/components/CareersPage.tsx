import React from 'react';
import { PageHeader } from './PageHeader';
import { CareersSection } from './CareersSection';
import { Backdrop } from './Backdrop';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface CareersPageProps {
  onNavigateHome: () => void;
  onShowToast: (msg: string) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({
  onNavigateHome,
  onShowToast
}) => {
  const { config } = useSiteConfig();
  const { careers } = config;

  return (
    <Backdrop>
      <div
        data-edit-section="careers"
        data-edit-group="careers-header"
        data-edit-label="Careers Page Header Banner"
        data-edit-field="Header Badge, Title & Subtitle"
      >
        <PageHeader
          title={careers.header.title}
          subtitle={careers.header.subtitle}
          badge={careers.header.badge}
          currentTab="Careers"
          onNavigateHome={onNavigateHome}
        />
      </div>

      <CareersSection onShowToast={onShowToast} />
    </Backdrop>
  );
};
