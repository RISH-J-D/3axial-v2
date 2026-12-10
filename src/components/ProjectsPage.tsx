import React from 'react';
import { PageHeader } from './PageHeader';
import { ProjectsScrollStack } from './ProjectsScrollStack';
import { ArcWaveCarousel } from './ArcWaveCarousel';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface ProjectsPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigateHome,
  onOpenEnquire
}) => {
  const { config } = useSiteConfig();
  const { projects } = config;

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      {/* Consistent Page Header with White/Slate Surface matching Services, Drawings & About */}
      <div
        data-edit-section="projects"
        data-edit-group="projects-header"
        data-edit-label="Projects Page Header"
        data-edit-field="Header Badge, Header Title & Subtitle"
      >
        <PageHeader
          title={projects.header.title}
          subtitle={projects.header.subtitle}
          badge={projects.header.badge}
          currentTab="Projects"
          onNavigateHome={onNavigateHome}
        />
      </div>

      <div className="flex flex-col">
        {/* The Project Showcase Deck */}
        <div
          data-edit-section="projects"
          data-edit-group="projects-featured"
          data-edit-label="Featured Case Studies Stack"
          data-edit-field="Add / Edit / Delete Featured Case Studies & Sheet Photos"
          className="pt-6 sm:pt-10 pb-4 sm:pb-6"
        >
          <ProjectsScrollStack onOpenEnquire={onOpenEnquire} />
        </div>

        {/* Arc Wave 3D Carousel: Upcoming Fabrication & Tender Models Pipeline */}
        <div
          data-edit-section="projects"
          data-edit-group="projects-pipeline"
          data-edit-label="Upcoming Pipeline 3D Carousel"
          data-edit-field="Add / Edit / Delete Pipeline Cards & Photos"
        >
          <ArcWaveCarousel onOpenEnquire={onOpenEnquire} />
        </div>

        {/* Project Inquiry Banner at the bottom */}
        <div
          data-edit-section="projects"
          data-edit-group="projects-header"
          data-edit-label="Projects Bottom Inquiry Banner"
          data-edit-field="CTA Eyebrow, CTA Heading & CTA Button"
          className="pt-4 pb-10 sm:pb-12"
        >
          <div className="shell">
            <div className="cms-card bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5">
                <ScrollReveal delay={0} className="inline-flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#f47106]" />
                  <span className="text-xs font-mono uppercase tracking-[0.2em] font-extrabold text-[#f47106]">
                    {projects.ctaEyebrow}
                  </span>
                </ScrollReveal>
                <ScrollReveal delay={0.05}>
                  <h3 className="display-sm text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight">
                    {projects.ctaHeading}<span className="text-[#0099ff]">.</span>
                  </h3>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">
                    {projects.ctaSubtitle}
                  </p>
                </ScrollReveal>
              </div>
              <ScrollReveal delay={0.12} className="flex-shrink-0">
                <button
                  onClick={onOpenEnquire}
                  className="btn btn-primary cursor-pointer shadow-md inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs"
                >
                  <span>{projects.ctaButton}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
