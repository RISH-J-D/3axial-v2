import React, { useState, useRef, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  X,
  ZoomIn,
} from 'lucide-react';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';
import type { CmsProjectStackItem } from '../cms/types';

type ProjectItem = CmsProjectStackItem;

interface ProjectsScrollStackProps {
  onOpenEnquire: () => void;
}

type GalleryMode = 'cover' | 'grid' | 'zoom';

const ResolvedImg: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = '' }) => {
  const resolved = useResolvedMediaUrl(src);
  return (
    <img
      src={resolved || src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
};

function getProjectImages(project: ProjectItem | undefined): string[] {
  if (!project) return [];
  return Array.from(new Set([project.previewImage, ...(project.sheets ?? [])].filter(Boolean)));
}

const ScrollSyncedContentCard: React.FC<{
  project: ProjectItem;
  idx: number;
  totalCards: number;
  isActive: boolean;
  smoothIndex: MotionValue<number>;
  onToggleGallery: () => void;
  onOpenEnquire: () => void;
}> = ({
  project,
  idx,
  totalCards,
  isActive,
  smoothIndex,
  onToggleGallery,
  onOpenEnquire,
}) => {
  const opacity = useTransform(
    smoothIndex,
    [idx - 0.62, idx - 0.18, idx, idx + 0.18, idx + 0.62],
    [0, 1, 1, 1, 0]
  );
  const y = useTransform(smoothIndex, [idx - 0.65, idx, idx + 0.65], [44, 0, -44]);
  const scale = useTransform(smoothIndex, [idx - 0.65, idx, idx + 0.65], [0.96, 1, 0.96]);

  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        pointerEvents: isActive ? 'auto' : 'none',
        zIndex: isActive ? 20 : 10,
      }}
      data-drag-list="projects.featuredProjects"
      data-drag-index={idx}
      data-drag-label={project.title}
      onClick={onToggleGallery}
      role="button"
      tabIndex={isActive ? 0 : -1}
      onKeyDown={(e) => {
        if (isActive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onToggleGallery();
        }
      }}
      className="col-start-1 row-start-1 w-full cursor-pointer select-none"
    >
      <div className="w-full bg-transparent py-1 sm:py-3 lg:py-5 px-0.5 text-left">
        {/* Number & Sector Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: project.accentColor }}
              className="font-mono text-xs sm:text-sm lg:text-base font-bold tracking-tight"
            >
              {project.num}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/80 border border-slate-300/80 text-slate-800">
              {project.sector}
            </span>
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] text-slate-500 font-semibold">
            {idx + 1} / {totalCards}
          </span>
        </div>

        {/* Fluid Adaptive Project Title */}
        <h3 className="text-[clamp(1.15rem,2.5vw,2rem)] font-display font-bold text-slate-950 leading-tight tracking-tight mb-2 sm:mb-3">
          {project.title}
        </h3>

        {/* Fluid Adaptive Project Narrative */}
        <p className="text-[clamp(0.8125rem,1.2vw,1.0625rem)] text-slate-800 font-medium leading-snug sm:leading-relaxed mb-3 sm:mb-5 line-clamp-4 sm:line-clamp-none">
          {project.description}
        </p>

        {/* Adaptive Spec Chips */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10.5px] sm:text-xs font-mono mb-3 sm:mb-5">
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg bg-white/85 border border-slate-300/80 text-slate-900 font-semibold">
            {project.tonnage}
          </span>
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg bg-white/85 border border-slate-300/80 text-slate-800">
            {project.standard}
          </span>
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg bg-white/85 border border-slate-300/80 text-slate-800">
            {project.location}
          </span>
        </div>

        {/* Scope CTA Row */}
        <div className="pt-1 flex items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenEnquire();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-bold cursor-pointer transition-colors shadow-xs"
          >
            <span>Request Scope Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ScrollSyncedImageLayer: React.FC<{
  project: ProjectItem;
  idx: number;
  isActive: boolean;
  smoothIndex: MotionValue<number>;
  onToggleGallery: () => void;
}> = ({ project, idx, isActive, smoothIndex, onToggleGallery }) => {
  const opacity = useTransform(
    smoothIndex,
    [idx - 0.6, idx - 0.16, idx, idx + 0.16, idx + 0.6],
    [0, 1, 1, 1, 0]
  );
  const y = useTransform(smoothIndex, [idx - 0.65, idx, idx + 0.65], [36, 0, -36]);
  const scale = useTransform(smoothIndex, [idx - 0.65, idx, idx + 0.65], [0.95, 1, 0.95]);

  return (
    <motion.button
      type="button"
      onClick={onToggleGallery}
      tabIndex={isActive ? 0 : -1}
      style={{
        opacity,
        y,
        scale,
        pointerEvents: isActive ? 'auto' : 'none',
        zIndex: isActive ? 20 : 10,
      }}
      className="col-start-1 row-start-1 w-full h-full flex items-center justify-center cursor-pointer bg-transparent border-0 p-1 sm:p-2 focus:outline-none group"
    >
      <ResolvedImg
        src={project.previewImage}
        alt={project.title}
        className="max-w-full max-h-full object-contain rounded-2xl drop-shadow-[0_14px_34px_rgba(15,23,42,0.2)] transition-transform duration-500 group-hover:scale-[1.025]"
      />
    </motion.button>
  );
};

export const ProjectsScrollStack: React.FC<ProjectsScrollStackProps> = ({ onOpenEnquire }) => {
  const { config } = useSiteConfig();
  const projects: ProjectItem[] = config.projects.featuredProjects;
  const totalCards = projects.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = totalCards > 0 ? Math.min(activeIndex, totalCards - 1) : 0;
  const activeProject = projects[safeIndex];

  const [galleryMode, setGalleryMode] = useState<GalleryMode>('cover');
  const [zoomIndex, setZoomIndex] = useState(0);

  const runwayRef = useRef<HTMLDivElement>(null);

  // Continuous scroll progress across ALL screen sizes (no arrow navigation anywhere)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 24,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const smoothIndex = useTransform(
    smoothProgress,
    [0, 1],
    [0, Math.max(0, totalCards - 1)]
  );
  const lineProgressPct = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(smoothIndex, 'change', (latest) => {
    const rounded = Math.min(totalCards - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((prev) => {
      if (prev !== rounded) {
        setGalleryMode('cover');
        setZoomIndex(0);
      }
      return rounded;
    });
  });

  const activeImages = useMemo(() => getProjectImages(activeProject), [activeProject]);

  const handleSelectStep = (idx: number) => {
    const runway = runwayRef.current;
    if (!runway || totalCards <= 1) return;

    const headerOffset =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-offset') || '110'
      ) || 110;

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
    const targetRatio = idx / (totalCards - 1);
    const targetY = runwayTop + targetRatio * travel - headerOffset * 0.15;

    setGalleryMode('cover');
    setZoomIndex(0);
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  const toggleRightGallery = () => {
    setGalleryMode((prev) => (prev === 'cover' ? 'grid' : 'cover'));
  };

  if (totalCards === 0) {
    return null;
  }

  return (
    <section className="relative bg-transparent overflow-visible">
      {/* UNIFIED ADAPTIVE SCROLL STAGE (Works identically on Mobile, Tablet & Desktop — Scroll Only) */}
      <div
        ref={runwayRef}
        style={{ height: `${Math.max(2, totalCards) * 60}svh` }}
        className="relative w-full max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-10"
      >
        <div
          style={{
            top: 'var(--header-offset, 108px)',
            height: 'calc(100svh - var(--header-offset, 108px))',
          }}
          className="sticky flex items-center py-2.5 sm:py-4 lg:py-5 overflow-y-auto md:overflow-visible"
        >
          <div className="w-full h-full max-h-[760px] md:max-h-[640px] grid grid-cols-[26px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 sm:gap-x-5 sm:gap-y-4 md:grid-cols-[minmax(0,0.95fr)_38px_minmax(0,1.08fr)] md:grid-rows-1 md:gap-6 lg:grid-cols-[minmax(0,0.95fr)_44px_minmax(0,1.1fr)] lg:gap-8 xl:gap-12 items-center">
            {/* ZONE 1: Frameless Content (Top-Right on Mobile, Left on Tablet Landscape / Desktop) */}
            <div className="col-start-2 row-start-1 md:col-start-1 md:row-start-1 min-w-0 grid items-center">
              {projects.map((proj, idx) => (
                <ScrollSyncedContentCard
                  key={proj.id}
                  project={proj}
                  idx={idx}
                  totalCards={totalCards}
                  isActive={idx === safeIndex}
                  smoothIndex={smoothIndex}
                  onToggleGallery={toggleRightGallery}
                  onOpenEnquire={onOpenEnquire}
                />
              ))}
            </div>

            {/* ZONE 2: Vertical Scroll Progress Stepper Rail (Left Rail on Phone, Middle Between Content & Image on Tablet/Desktop) */}
            <div className="col-start-1 row-start-1 row-span-2 md:col-start-2 md:row-start-1 md:row-span-1 relative h-[min(320px,62svh)] md:h-[min(320px,64svh)] lg:h-[340px] flex flex-col justify-between items-center py-1 select-none self-center">
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-[2px] bg-slate-300/90 rounded-full overflow-hidden"
              >
                <motion.div
                  style={{
                    height: lineProgressPct,
                    backgroundColor: activeProject.accentColor,
                  }}
                  className="w-full rounded-full"
                />
              </div>

              {projects.map((proj, idx) => {
                const isActive = idx === safeIndex;
                const isPassed = idx <= safeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    title={`${proj.num} · ${proj.title}`}
                    aria-label={`Jump to ${proj.title}`}
                    style={{
                      borderColor: isPassed ? activeProject.accentColor : '#cbd5e1',
                    }}
                    className={`relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 bg-white flex items-center justify-center cursor-pointer transition-transform duration-200 ${
                      isActive ? 'scale-125 shadow-sm' : 'hover:scale-110'
                    }`}
                  >
                    <motion.span
                      animate={{
                        scale: isPassed ? 1 : 0,
                        backgroundColor: activeProject.accentColor,
                      }}
                      transition={{ duration: 0.2 }}
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full block"
                    />
                  </button>
                );
              })}
            </div>

            {/* ZONE 3: Frameless Showcase Image / Morphing Sub-Images Grid (Bottom on Phone, Right on Tablet/Desktop) */}
            <div className="col-start-2 row-start-2 md:col-start-3 md:row-start-1 h-full min-h-[160px] sm:min-h-[210px] md:max-h-[56svh] lg:max-h-[580px] min-w-0 flex items-center justify-center bg-transparent">
              <AnimatePresence mode="wait">
                {galleryMode === 'cover' ? (
                  <motion.div
                    key="cover-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full grid items-center justify-items-center bg-transparent"
                  >
                    {projects.map((proj, idx) => (
                      <ScrollSyncedImageLayer
                        key={proj.id}
                        project={proj}
                        idx={idx}
                        isActive={idx === safeIndex}
                        smoothIndex={smoothIndex}
                        onToggleGallery={toggleRightGallery}
                      />
                    ))}
                  </motion.div>
                ) : galleryMode === 'grid' ? (
                  <motion.div
                    key={`grid-${activeProject.id}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full flex flex-col bg-transparent"
                  >
                    <div className="pb-2 sm:pb-3 mb-1.5 flex items-center justify-between gap-2 shrink-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          style={{ backgroundColor: activeProject.accentColor }}
                          className="px-2 py-0.5 rounded-full text-white text-[11px] font-mono font-bold shrink-0"
                        >
                          {activeProject.num}
                        </span>
                        <h4 className="font-display font-bold text-slate-900 text-xs sm:text-sm lg:text-base truncate">
                          {activeProject.title} ({activeImages.length})
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGalleryMode('cover')}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center shadow-xs cursor-pointer transition-colors shrink-0"
                        aria-label="Close gallery"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1">
                      <div
                        className={`grid gap-2.5 sm:gap-4 ${
                          activeImages.length <= 4 ? 'grid-cols-2' : 'grid-cols-2 xl:grid-cols-3'
                        }`}
                      >
                        {activeImages.map((imgSrc, imgIdx) => (
                          <motion.button
                            key={`${activeProject.id}-${imgIdx}`}
                            type="button"
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.25, delay: imgIdx * 0.04 }}
                            onClick={() => {
                              setZoomIndex(imgIdx);
                              setGalleryMode('zoom');
                            }}
                            className="group relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-transparent flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
                          >
                            <ResolvedImg
                              src={imgSrc}
                              alt={`${activeProject.title} image ${imgIdx + 1}`}
                              className="w-full h-full object-contain rounded-xl sm:rounded-2xl drop-shadow-[0_10px_24px_rgba(15,23,42,0.18)]"
                            />
                            <span className="hidden sm:flex absolute right-2.5 top-2.5 w-7 h-7 rounded-lg bg-slate-950/70 text-white opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                              <ZoomIn className="w-3.5 h-3.5" />
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`zoom-${activeProject.id}-${zoomIndex}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24 }}
                    className="w-full h-full flex flex-col bg-transparent"
                  >
                    <div className="pb-2 sm:pb-3 flex items-center justify-between gap-2 shrink-0">
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-800 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200">
                        {activeProject.num} · {zoomIndex + 1} / {activeImages.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGalleryMode('grid')}
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-slate-200 text-slate-800 border border-slate-200 flex items-center justify-center cursor-pointer"
                          aria-label="Back to grid"
                        >
                          <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setGalleryMode('cover')}
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center cursor-pointer"
                          aria-label="Close gallery"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="relative flex-1 min-h-0 flex items-center justify-center bg-transparent">
                      <ResolvedImg
                        src={activeImages[zoomIndex] || activeProject.previewImage}
                        alt={`${activeProject.title} sheet ${zoomIndex + 1}`}
                        className="max-w-full max-h-full object-contain rounded-2xl drop-shadow-[0_18px_42px_rgba(15,23,42,0.22)]"
                      />

                      {activeImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setZoomIndex((z) => (z - 1 + activeImages.length) % activeImages.length)
                            }
                            className="absolute left-1.5 sm:left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center shadow-lg cursor-pointer"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setZoomIndex((z) => (z + 1) % activeImages.length)}
                            className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center shadow-lg cursor-pointer"
                            aria-label="Next image"
                          >
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
