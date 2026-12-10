import React from 'react';
import { PageHeader } from './PageHeader';
import { ServicesSection } from './ServicesSection';
import { Backdrop } from './Backdrop';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenEnquire,
}) => {
  const { config } = useSiteConfig();
  const { services } = config;

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <div className="relative">
        <div
          data-edit-section="services"
          data-edit-group="services-header"
          data-edit-label="Services Page Header"
          data-edit-field="Header Badge, Header Title & Subtitle"
        >
          <PageHeader
            title="Services"
            subtitle={services.header.subtitle}
            badge={services.header.badge}
            currentTab="Services"
            onNavigateHome={onNavigateHome}
          />
        </div>

        <div
          data-edit-section="services"
          data-edit-group="services-cards"
          data-edit-label="Detailing Service Showcase"
          data-edit-field="Add / Edit / Delete Service Cards, Paragraphs & Photos"
          className="pt-4 sm:pt-8 pb-6 sm:pb-10 relative z-10"
        >
          <ServicesSection onOpenEnquire={onOpenEnquire} />
        </div>
      </div>
    </Backdrop>
  );
};
