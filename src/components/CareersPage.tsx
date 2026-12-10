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
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <PageHeader
        title={careers.header.title}
        subtitle={careers.header.subtitle}
        badge={careers.header.badge}
        currentTab="Careers"
        onNavigateHome={onNavigateHome}
      />

      <CareersSection onShowToast={onShowToast} />
    </Backdrop>
  );
};
