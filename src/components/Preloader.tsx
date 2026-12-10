import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [animStage, setAnimStage] = useState<number>(1);
  const [isDone, setIsDone] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage.getItem('3axial_intro_seen') === '1';
    } catch {
      return false;
    }
  });

  const finishPreloader = () => {
    try {
      window.sessionStorage.setItem('3axial_intro_seen', '1');
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    setIsDone(true);
    onComplete?.();
  };

  useEffect(() => {
    if (isDone) {
      onComplete?.();
      return;
    }

    // Compressed crisp sequence (~1.15s total) on initial session load only
    const timer1 = setTimeout(() => setAnimStage(2), 180);
    const timer2 = setTimeout(() => setAnimStage(3), 460);
    const timer3 = setTimeout(() => setAnimStage(4), 760);
    const timer4 = setTimeout(finishPreloader, 1150);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isDone]);

  if (isDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeInOut' } }}
        onClick={finishPreloader}
        title="Click to skip intro"
        className="fixed inset-0 z-[100] bg-[#fdfdfe] flex flex-col items-center justify-center p-6 select-none overflow-hidden cursor-pointer"
      >
        {/* Pure HTML / SVG Vector Logo Precision Animation Stage */}
        <div className="relative z-10 flex flex-col items-center justify-center max-w-xl w-full text-center">

          {/* Pure HTML / SVG Logo Stage */}
          <div className="relative w-full max-w-[360px] sm:max-w-[450px] aspect-[450/195] flex items-center justify-center mb-4">

            <svg viewBox="0 0 450 190" className="w-full h-full overflow-visible select-none">

              {/* STAGE 1: Green Cartesian Axes (#2E8540) Spawn First */}
              <g id="cartesian-axes">
                {/* Horizontal Axis Line (y=116) */}
                <motion.line
                  x1="15"
                  y1="116"
                  x2="435"
                  y2="116"
                  stroke="#2E8540"
                  strokeWidth="4"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                />
                {/* Vertical Axis Line (x=136) */}
                <motion.line
                  x1="136"
                  y1="8"
                  x2="136"
                  y2="185"
                  stroke="#2E8540"
                  strokeWidth="4"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                />
              </g>

              {/* STAGE 2: Orange 'A' Roof Bracket Graph Drawn IN the Axes */}
              {animStage >= 2 && (
                <g id="orange-a-graph">
                  <motion.path
                    d="M 80 114 C 102 74 118 32 134 18 C 142 10 148 18 160 38 L 246 148 C 238 148 216 132 192 102 C 168 72 150 48 136 68 C 124 82 100 106 80 114 Z"
                    fill="#E66A00"
                    stroke="#E66A00"
                    strokeWidth="2"
                    initial={{ pathLength: 0, fillOpacity: 0, opacity: 0 }}
                    animate={{ pathLength: 1, fillOpacity: 1, opacity: 1 }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                  />
                </g>
              )}

              {/* STAGE 3: Blue '3' (left) and Blue 'xial' + Subtitle (right) Roll Out from 'A' */}
              {animStage >= 3 && (
                <g id="rollout-elements">

                  {/* Blue '3' sitting right on top of green line (y=116) */}
                  <motion.text
                    x="15"
                    y="112"
                    fill="#1A73E8"
                    fontSize="80"
                    fontWeight="800"
                    fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                    letterSpacing="-2"
                    initial={{ x: 60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    3
                  </motion.text>

                  {/* Blue 'xial' sitting right on top of green line (y=116) */}
                  <motion.text
                    x="214"
                    y="112"
                    fill="#1A73E8"
                    fontSize="80"
                    fontWeight="800"
                    fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                    letterSpacing="-1"
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    xial
                  </motion.text>

                  {/* Black Subtitle ('Steel Detailing Services Pvt. Ltd.') sitting cleanly BELOW green axis line (y=146) */}
                  <motion.text
                    x="148"
                    y="170"
                    fill="#1F2937"
                    fontSize="19"
                    fontWeight="500"
                    fontFamily="'Archivo', -apple-system, sans-serif"
                    initial={{ x: -40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Steel Detailing Services Pvt. Ltd.
                  </motion.text>

                </g>
              )}

            </svg>

          </div>

          {/* STAGE 4: Official Tagline Fading Up */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={animStage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-2 space-y-1"
          >
            <p className="text-xs sm:text-sm font-heading font-extrabold text-[#0099ff] tracking-[0.25em] uppercase">
              EXPERTISE • DEDICATION • QUALITY • PROGRESSION
            </p>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
};
