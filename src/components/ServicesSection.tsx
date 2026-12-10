import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';

interface ServicesSectionProps {
  onOpenEnquire?: () => void;
}

type ServiceDetail = ReturnType<typeof useSiteConfig>['config']['services']['services'][number];

const ServiceVisualCard: React.FC<{
  src: string;
  alt: string;
  onInspect: (resolvedSrc: string, title: string) => void;
}> = ({ src, alt, onInspect }) => {
  const resolved = useResolvedMediaUrl(src);
  return (
    <button
      type="button"
      onClick={() => onInspect(resolved || src, alt)}
      style={{ boxShadow: '0 8px 30px rgba(15, 23, 42, 0.10)' }}
      className="group relative w-full h-52 min-[420px]:h-64 sm:h-72 md:h-[clamp(300px,44svh,440px)] rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/80 p-3 sm:p-6 flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_16px_42px_rgba(15,23,42,0.16)] focus:outline-none focus:ring-2 focus:ring-[#0099ff]"
      title={`Inspect ${alt}`}
    >
      <img
        src={resolved || src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </button>
  );
};

const TimelineMilestone: React.FC<{
  srv: ServiceDetail;
  idx: number;
  isLast: boolean;
  animSec: number;
  onInspect: (src: string, title: string) => void;
}> = ({ srv, idx, isLast, animSec, onInspect }) => {
  // Alternate sides across the center timeline spine:
  // Even (01, 03, 05): Image Left | Spine | Content Right
  // Odd  (02, 04, 06): Content Left | Spine | Image Right
  const isContentRight = idx % 2 === 0;

  return (
    <div
      data-drag-list="services.services"
      data-drag-index={idx}
      data-drag-label={srv.title}
      className={`relative flex flex-row-reverse ${
        isContentRight ? 'md:flex-row-reverse' : 'md:flex-row'
      } items-start md:items-center gap-2.5 sm:gap-6 lg:gap-12 py-3 sm:py-5 md:min-h-[calc(100svh-var(--header-offset,124px)-140px)] ${
        isLast ? 'mb-0' : 'mb-6 sm:mb-12'
      }`}
    >
      {/* Mobile Stack (< md): Image + Content together; Desktop (md+): Content Side */}
      <motion.div
        initial={{ opacity: 0, x: isContentRight ? 44 : -44, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{
          duration: animSec,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex-1 min-w-0 space-y-4 sm:space-y-5 md:space-y-0"
      >
        {/* Mobile/Tablet Image Preview */}
        <div className="md:hidden">
          <ServiceVisualCard src={srv.image} alt={srv.title} onInspect={onInspect} />
        </div>

        <article
          style={{
            boxShadow: '0 8px 30px rgba(15, 23, 42, 0.10)',
          }}
          className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 min-[400px]:p-5 sm:p-8 lg:p-10 border border-slate-200/80 transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)]"
        >
          <span className="text-xs sm:text-base font-mono font-bold text-[#858585] block mb-2 sm:mb-2.5 tracking-tight leading-none">
            {srv.num}
          </span>

          <h3 className="text-xl min-[400px]:text-2xl sm:text-3xl lg:text-[32px] font-display font-bold text-slate-950 tracking-tight leading-[1.18] mb-3 sm:mb-5">
            {srv.title}
          </h3>

          <div className="space-y-3 sm:space-y-3.5 text-sm min-[400px]:text-[15px] sm:text-[17px] lg:text-[18px] font-normal text-slate-700 leading-[1.68]">
            {srv.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="whitespace-pre-wrap break-words">
                {p}
              </p>
            ))}
          </div>
        </article>
      </motion.div>

      {/* Center Milestone Node */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0.35 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: Math.max(0.28, animSec * 0.75),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-7 sm:w-9 md:w-auto flex flex-col items-center justify-center shrink-0 mt-5 md:mt-0"
      >
        <div
          style={{
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
          }}
          className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-slate-950 border-2 border-[#d9d9d9]"
        />
      </motion.div>

      {/* Desktop Opposite Side: Dedicated Service Image */}
      <motion.div
        initial={{ opacity: 0, x: isContentRight ? -44 : 44, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{
          duration: animSec,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="hidden md:flex md:flex-1 min-w-0 items-center"
      >
        <ServiceVisualCard src={srv.image} alt={srv.title} onInspect={onInspect} />
      </motion.div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = () => {
  const { config } = useSiteConfig();
  const services: ServiceDetail[] = config.services.services;
  const animSec = Math.max(0.35, config.design.animationSeconds ?? 0.65);
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 82%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      <section className="py-3 sm:py-6 px-3 sm:px-8 lg:px-10 bg-transparent relative">
        <div ref={timelineRef} className="max-w-[1380px] mx-auto relative">
          {/* Vertical Track Spine + Animated Scroll Progress Fill */}
          <div
            aria-hidden="true"
            className="absolute left-[13px] sm:left-[17px] md:left-1/2 top-6 bottom-8 w-[2px] bg-slate-300 md:-translate-x-1/2 overflow-hidden rounded-full"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-slate-950"
            />
          </div>

          <div className="relative z-10">
            {services.map((srv, idx) => (
              <TimelineMilestone
                key={srv.id}
                srv={srv}
                idx={idx}
                isLast={idx === services.length - 1}
                animSec={animSec}
                onInspect={(src, title) => setPreviewImage({ src, title })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal when clicking a Service image */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl p-4 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100 mb-4">
                <h4 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                  {previewImage.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="w-full max-h-[75vh] flex items-center justify-center bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={previewImage.src}
                  alt={previewImage.title}
                  className="max-w-full max-h-[72vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
