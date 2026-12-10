import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { CmsTestimonial } from '../cms/types';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface TestimonialsCarouselProps {
  eyebrow: string;
  heading: string;
  testimonials: CmsTestimonial[];
}

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  eyebrow,
  testimonials,
}) => {
  const { config } = useSiteConfig();
  const animSeconds = config.design.animationSeconds ?? 0.7;
  const [activeIdx, setActiveIdx] = useState(0);

  const safeIdx = testimonials.length > 0 ? activeIdx % testimonials.length : 0;

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  const current = testimonials[safeIdx];
  const transitionDuration = Math.min(0.55, Math.max(0.25, Number(animSeconds.toFixed(2))));

  return (
    <section
      data-edit-section="home"
      data-edit-group="home-testimonials"
      data-edit-label="Client Testimonials"
      data-edit-field="Client Testimonials (Add / Edit / Delete)"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 scroll-mt-28 border-b border-[#d45a00]/40 bg-gradient-to-br from-[#f47106] via-[#eb6800] to-[#d65700]"
    >
      {/* Subtle architectural radial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.16),transparent_62%)]"
      />

      <div className="shell relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Circular Quote Badge */}
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white text-[#f47106] mx-auto mb-5 flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(15,23,42,0.3)] ring-4 ring-white/20">
            <Quote className="w-6 h-6 fill-current" />
          </div>

          {/* Eyebrow */}
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-white/90 mb-7">
            {eyebrow || 'Client Testimonials'}
          </p>

          {/* Auto-Scrolling Testimonial Slide */}
          <div className="min-h-[160px] sm:min-h-[150px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-${safeIdx}`}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: transitionDuration, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <blockquote className="font-display italic font-semibold text-lg sm:text-xl md:text-[24px] text-white leading-relaxed tracking-[-0.01em] drop-shadow-xs">
                  “{current.quote}”
                </blockquote>

                <div className="w-10 h-px bg-white/45 mx-auto my-6" />

                <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-white">
                  {current.author}
                  {current.role ? (
                    <span className="text-white/80 font-semibold"> — {current.role}</span>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pill / Dot Indicators */}
          {testimonials.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-9 px-4" role="tablist" aria-label="Testimonials">
              {testimonials.map((t, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View testimonial ${idx + 1} from ${t.author}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-7 bg-white shadow-xs' : 'w-1.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
