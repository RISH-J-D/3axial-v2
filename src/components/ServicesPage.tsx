import React from 'react';
import { PageHeader } from './PageHeader';
import { ServicesSection } from './ServicesSection';
import { Backdrop } from './Backdrop';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenEnquire,
}) => {
  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <div className="relative">
        <div
          data-edit-section="services"
          data-edit-group="services-header"
          data-edit-label="Services Page Header"
          style={{ top: 'var(--header-offset, 124px)' }}
          className="sticky z-30 shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
        >
          <PageHeader
            title="Services"
            badge="Services"
            currentTab="Services"
            onNavigateHome={onNavigateHome}
            compact
          />
        </div>

        <div
          data-edit-section="services"
          data-edit-group="services-cards"
          data-edit-label="Detailing Service Timeline"
          data-edit-field="Add / Edit / Delete Service Cards, Paragraphs & Photos"
          className="relative z-10"
        >
          <ServicesSection onOpenEnquire={onOpenEnquire} />
        </div>
      </div>
    </Backdrop>
  );
};
