import React from 'react';
import { PageHeader } from './PageHeader';
import { ProjectsScrollStack } from './ProjectsScrollStack';
import { ArcWaveCarousel } from './ArcWaveCarousel';
import { Backdrop } from './Backdrop';
import { ArrowUpRight } from 'lucide-react';

interface ProjectsPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigateHome,
  onOpenEnquire
}) => {
  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      {/* Consistent Page Header with White/Slate Surface matching Services, Drawings & About */}
      <PageHeader
        title="You need the Best to get the Best!!"
        subtitle="At 3Axial, we take pride in being a trusted leader in structural steel services, known for our precision, integrity, and reliability. Our commitment to innovation and client satisfaction makes us the go-to choice for steel detailing and design solutions."
        badge="Our Projects"
        currentTab="Projects"
        onNavigateHome={onNavigateHome}
      />

      <div className="min-h-[calc(100vh-280px)] flex flex-col justify-between">
        {/* The Project Showcase Deck: Positioned cleanly with a generous gap below the header */}
        <div className="section pt-12 sm:pt-18 pb-10 sm:pb-14">
          <ProjectsScrollStack onOpenEnquire={onOpenEnquire} />
        </div>

        {/* Arc Wave 3D Carousel: Upcoming Fabrication & Tender Models Pipeline */}
        <div className="section py-6">
          <ArcWaveCarousel onOpenEnquire={onOpenEnquire} />
        </div>

        {/* Project Inquiry Banner at the bottom */}
        <div className="section pt-4 pb-16">
          <div className="shell">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#f47106]" />
                  <span className="text-xs font-mono uppercase tracking-[0.2em] font-extrabold text-[#f47106]">
                    Have a Similar Project?
                  </span>
                </div>
                <h3 className="display-sm text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight">
                  Submit Your Structural Drawings for a Bid Estimate<span className="text-[#0099ff]">.</span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">
                  Our estimation team turns around preliminary Tekla tender models and ABM mark lists in 24 to 48 hours.
                </p>
              </div>
              <button
                onClick={onOpenEnquire}
                className="btn btn-primary flex-shrink-0 cursor-pointer shadow-md inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs"
              >
                <span>Request Bid Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
