import React, { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minus,
  Plus,
  ArrowDownRight,
} from 'lucide-react';
import { PageHeader } from './PageHeader';
import { ContactQuoteSection } from './ContactQuoteSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { smoothScrollTo } from './SmoothScrollController';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';

interface ContactPageProps {
  onNavigateHome: () => void;
  onShowToast: (msg: string) => void;
  onOpenBrochure: () => void;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
  onShowToast,
  onOpenBrochure
}) => {
  const { config } = useSiteConfig();
  const { contact } = config;
  const rawContactVideo = contact.videoUrl.startsWith('http') || contact.videoUrl.startsWith('data:') || contact.videoUrl.startsWith('idb://')
    ? contact.videoUrl
    : encodeURI(contact.videoUrl);
  const CONTACT_VIDEO_SRC = useResolvedMediaUrl(rawContactVideo);
  const videoRef = useRef<HTMLVideoElement>(null);
  const quoteSectionRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [speedIndex, setSpeedIndex] = useState<number>(2); // 1x default

  const currentSpeed = PLAYBACK_SPEEDS[speedIndex];

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const applySpeed = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(PLAYBACK_SPEEDS.length - 1, nextIdx));
    setSpeedIndex(clamped);
    if (videoRef.current) {
      videoRef.current.playbackRate = PLAYBACK_SPEEDS[clamped];
    }
  };

  const handleFullscreen = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.requestFullscreen) {
      void vid.requestFullscreen();
    }
  };

  const scrollToQuoteForm = () => {
    if (!quoteSectionRef.current) return;
    const top = quoteSectionRef.current.getBoundingClientRect().top + window.scrollY - 110;
    smoothScrollTo(top);
  };

  return (
    <Backdrop src="/steel-construction-bg.webp" opacity={0.20}>
      <div
        data-edit-section="contact"
        data-edit-group="contact-video"
        data-edit-label="Contact Page Header"
        data-edit-field="Header Badge, Title & Subtitle"
      >
        <PageHeader
          title={contact.header.title}
          subtitle={contact.header.subtitle}
          badge={contact.header.badge}
          currentTab="Contact Us"
          onNavigateHome={onNavigateHome}
        />
      </div>

      {/* Corporate Showcase Video Section */}
      <section
        data-edit-section="contact"
        data-edit-group="contact-video"
        data-edit-label="Brand Film Video Player & 3 Pillars"
        data-edit-field="Video Source (.mp4), Poster Thumbnail, Eyebrow, Title & Pillars"
        className="section pb-6 pt-8 sm:pt-10 bg-transparent"
      >
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

            {/* Exact 16:9 Video Card Fitting Flush Edge-to-Edge */}
            <ScrollReveal
              delay={0}
              className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-[#929da7]/45 bg-slate-950 shadow-[0_20px_50px_-15px_rgba(20,33,61,0.22)]"
            >
              <div className="logo-stripe h-1 w-full" />
              <div className="relative w-full aspect-video bg-slate-950 overflow-hidden">
                <video
                  key={CONTACT_VIDEO_SRC}
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  width={1280}
                  height={720}
                  poster={contact.videoPosterUrl}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className="w-full h-full object-cover block cursor-pointer"
                >
                  {CONTACT_VIDEO_SRC && <source src={CONTACT_VIDEO_SRC} type="video/mp4" />}
                  Your browser does not support HTML5 video.
                </video>

                {/* Minimal Frosted Icon-Only Studio Player Dock */}
                <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 inline-flex items-center gap-0.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 px-1.5 py-1 shadow-xl">
                  <button
                    type="button"
                    onClick={togglePlay}
                    title={isPlaying ? 'Pause' : 'Play'}
                    aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[0.5px]" />}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    title={isMuted ? 'Unmute sound' : 'Mute sound'}
                    aria-label={isMuted ? 'Unmute showcase audio' : 'Mute showcase audio'}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${isMuted ? 'text-slate-300 hover:text-white hover:bg-white/15' : 'text-[#38bdf8] bg-white/10 hover:bg-white/20'
                      }`}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <span className="h-4 w-px bg-white/20 mx-1" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => applySpeed(speedIndex - 1)}
                    disabled={speedIndex === 0}
                    title="Decrease playback speed"
                    aria-label="Decrease playback speed"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => applySpeed(2)}
                    title="Reset playback speed to 1x"
                    aria-label={`Current playback speed ${currentSpeed}x, click to reset to 1x`}
                    className="min-w-[2.4rem] px-1 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold normal-case text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    {currentSpeed}x
                  </button>

                  <button
                    type="button"
                    onClick={() => applySpeed(speedIndex + 1)}
                    disabled={speedIndex === PLAYBACK_SPEEDS.length - 1}
                    title="Increase playback speed"
                    aria-label="Increase playback speed"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  <span className="h-4 w-px bg-white/20 mx-1" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    title="Fullscreen"
                    aria-label="Fullscreen showcase video"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Editorial Companion Card */}
            <ScrollReveal
              delay={0.08}
              className="lg:col-span-4 bg-[#fdfdfe] border border-[#929da7]/40 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-[2.5px] bg-[#f47106]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#007acc]">
                    {contact.videoEyebrow}
                  </span>
                </div>

                <h2 className="display-sm text-xl sm:text-2xl text-slate-900 leading-snug">
                  {contact.videoTitle}<span className="text-[#0099ff]">.</span>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {contact.videoDescription}
                </p>
              </div>

              {/* Three Core Pillars */}
              <div className="space-y-2">
                {contact.videoPillars.map((vp) => (
                  <div
                    key={vp.id}
                    style={{ borderLeftColor: vp.color }}
                    className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 border-l-4"
                  >
                    <span style={{ color: vp.color }} className="font-mono text-[10px] font-bold uppercase tracking-wider block">
                      {vp.tag}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 block mt-0.5">
                      {vp.text}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToQuoteForm}
                className="btn btn-primary w-full justify-center py-3 text-xs sm:text-sm font-bold shadow-md"
              >
                <span>Submit Your Specs Below</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </ScrollReveal>

          </div>
        </div>
      </section>

      <div ref={quoteSectionRef}>
        <ContactQuoteSection onShowToast={onShowToast} onOpenBrochure={onOpenBrochure} />
      </div>
    </Backdrop>
  );
};
