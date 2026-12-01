import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

interface HeroVideoBannerProps {
  onOpenEnquire: () => void;
  onExploreProjects: () => void;
}

const STANDARDS_TICKER = [
  'PE/SE Stamped Connection Design',
  '3-Tier Zero-Rework QA/QC Protocol',
  'IDEA StatiCa 3D Joint FEA',
  'AISC 303 & 360',
  'AISC 341 Seismic Connections',
  'CISC S16 Standards',
  'Tekla Structures 3D BIM',
  'ADSC Connection Calculations',
  'Clash-Free Shop Drawings',
  'Advance Bill of Materials (ABM)',
  'Zero Shop Floor Rework',
  'DSTV & NC1 Automated CNC Files',
  'Eurocode 3 & AS 4100',
];

export const HeroVideoBanner: React.FC<HeroVideoBannerProps> = ({ onOpenEnquire, onExploreProjects }) => {
  return (
    <div className="relative w-full min-h-[calc(100svh-98px)] sm:min-h-[calc(100svh-124px)] overflow-x-clip flex flex-col justify-between border-b border-[#929da7]/30 bg-slate-950">
      {/* Autoplay Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/Untitled-1280-x-600-px.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-50 z-0 pointer-events-none"
      >
        <source src="https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Untitled-1280-x-600-px.mp4" type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>

      {/* Professional Dark Overlay for High-Contrast Technical Text */}
      <div className="absolute inset-0 bg-slate-950/80 z-10 pointer-events-none" />

      {/* Hero Content Container - Vertically Centered with Generous Spacing */}
      <div className="relative z-20 max-w-5xl w-full mx-auto px-4 sm:px-8 text-center flex-grow flex flex-col items-center justify-center py-6 sm:py-8">
        
        {/* Prominent Quality & Connection Design Trust Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-mono font-bold tracking-wide shadow-lg mb-4 sm:mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse hidden sm:inline-block" />
          <span className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-emerald-400 inline shrink-0" />
            <span>PE/SE Stamped Connection Design</span>
          </span>
          <span className="text-slate-500 hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5 text-blue-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0099ff] inline shrink-0" />
            <span>3-Tier Zero-Rework QA/QC</span>
          </span>
        </motion.div>

        {/* Hero Title with Larger, Bold, Crisp Typography */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          className="display-xl text-white mb-3 sm:mb-5 drop-shadow-xl text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] break-words"
        >
          Precision steel detailing,<br />
          <span className="text-[#0099ff]">engineered for fabrication</span>
          <span className="text-[#f47106]">.</span>
        </motion.h1>

        {/* Subtitle with Increased Readability */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm sm:text-lg md:text-xl text-slate-100 max-w-3xl mb-5 sm:mb-8 leading-relaxed font-normal"
        >
          Licensed connection engineering, 3D Tekla BIM modeling, pre-bid estimation, and clash-free shop drawings with guaranteed zero shop-floor rework across North America, Europe and Australia.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-5 sm:mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <button
            onClick={onOpenEnquire}
            className="btn btn-accent px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold shadow-2xl"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onExploreProjects}
            className="btn btn-secondary px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold shadow-xl"
          >
            <span>View Our Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Key Stats Row - Directly Highlighting Quality & Connection Design */}
        <motion.div
          className="w-full max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 pt-3 sm:pt-6 border-t border-white/20"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="p-3 sm:p-4 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-center shadow-lg">
            <span className="display-sm block text-white font-bold text-xl sm:text-2xl lg:text-3xl">1200+</span>
            <span className="text-[11px] sm:text-xs text-slate-200 font-mono font-medium block mt-1">Projects Delivered</span>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-center shadow-lg">
            <span className="display-sm block text-emerald-400 font-bold text-lg sm:text-xl lg:text-2xl">PE / SE</span>
            <span className="text-[11px] sm:text-xs text-slate-200 font-mono font-medium block mt-1">Stamped Connections</span>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-center shadow-lg">
            <span className="display-sm block text-[#0099ff] font-bold text-xl sm:text-2xl lg:text-3xl">0% Rework</span>
            <span className="text-[11px] sm:text-xs text-slate-200 font-mono font-medium block mt-1">3-Tier QA/QC Protocol</span>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-center shadow-lg">
            <span className="display-sm block text-[#f47106] font-bold text-xl sm:text-2xl lg:text-3xl">24/7</span>
            <span className="text-[11px] sm:text-xs text-slate-200 font-mono font-medium block mt-1">Dual-Shift Support</span>
          </div>
        </motion.div>
      </div>

      {/* Marquee Standards / Software Ticker Docked at Bottom */}
      <div className="relative z-20 w-full shrink-0 bg-slate-950/95 backdrop-blur-md border-t border-[#929da7]/30 py-4 overflow-hidden marquee-wrap">
        <div className="animate-marquee-ltr gap-12 pr-12 items-center">
          {[...STANDARDS_TICKER, ...STANDARDS_TICKER].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3.5 text-base sm:text-lg font-mono font-semibold text-slate-200 tracking-wider uppercase whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0099ff] shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
