import React, { useLayoutEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

type RevealState = 'visible' | 'above' | 'below';

const EASE_TECTONIX = 'cubic-bezier(0.21, 0.47, 0.32, 0.98)';
const IDLE_TRANSITION_PROPS = 'border-color, background-color, box-shadow, color';
const ACTIVE_TRANSITION_PROPS = 'opacity, transform, border-color, background-color, box-shadow, color';

// Single shared passive scroll-direction tracker (zero React re-renders)
let activeInstances = 0;
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let scrollDirection: 'down' | 'up' = 'down';

const handleGlobalScroll = () => {
  const currentY = window.scrollY;
  if (Math.abs(currentY - lastScrollY) > 1) {
    scrollDirection = currentY >= lastScrollY ? 'down' : 'up';
    lastScrollY = currentY;
  }
};

function attachScrollTracker() {
  if (activeInstances === 0 && typeof window !== 'undefined') {
    lastScrollY = window.scrollY;
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
  }
  activeInstances += 1;
}

function detachScrollTracker() {
  activeInstances = Math.max(0, activeInstances - 1);
  if (activeInstances === 0 && typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleGlobalScroll);
  }
}

/**
 * Bidirectional GPU-composited scroll-reveal wrapper inspired by Tectonix's
 * exponential ease-out motion (`cubic-bezier(0.21, 0.47, 0.32, 0.98)`, 40px glide):
 * - Scrolling down: content rises smoothly from below (`+y -> 0`) and settles.
 * - Scrolling up: content glides smoothly from above (`-y -> 0`) and settles.
 * Uses imperative compositor inline styles so utility hover classes like
 * `transition-all` never fight or stall transform/opacity frames.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 40,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    attachScrollTracker();

    let state: RevealState = 'visible';
    let raf1 = 0;
    let raf2 = 0;
    let settleTimer = 0;

    const clearPending = () => {
      if (raf1) {
        cancelAnimationFrame(raf1);
        raf1 = 0;
      }
      if (raf2) {
        cancelAnimationFrame(raf2);
        raf2 = 0;
      }
      if (settleTimer) {
        window.clearTimeout(settleTimer);
        settleTimer = 0;
      }
    };

    const parkOffscreen = (side: 'above' | 'below') => {
      clearPending();
      const offsetY = side === 'above' ? -y : y;
      // Disable transitions on opacity/transform so offscreen repositioning is instant
      el.style.transitionProperty = IDLE_TRANSITION_PROPS;
      el.style.transitionDuration = '0.2s, 0.2s, 0.2s, 0.2s';
      el.style.transitionTimingFunction = 'ease, ease, ease, ease';
      el.style.transitionDelay = '0s, 0s, 0s, 0s';
      el.style.willChange = 'transform, opacity';
      el.style.opacity = '0';
      el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      state = side;
    };

    const revealFrom = (side: 'above' | 'below') => {
      clearPending();
      const startY = side === 'above' ? -y : y;

      // Ensure start position matches actual entry direction before animating
      if (state !== side) {
        el.style.transitionProperty = IDLE_TRANSITION_PROPS;
        el.style.transitionDuration = '0.2s, 0.2s, 0.2s, 0.2s';
        el.style.transitionDelay = '0s, 0s, 0s, 0s';
        el.style.willChange = 'transform, opacity';
        el.style.opacity = '0';
        el.style.transform = `translate3d(0, ${startY}px, 0)`;
        void el.offsetWidth;
      }

      state = 'visible';
      const effectiveDelay = Math.min(Math.max(delay, 0) * 0.6, 0.18);
      const opacityDuration = Math.max(0.48, Number((duration * 0.82).toFixed(2)));

      raf1 = requestAnimationFrame(() => {
        raf1 = 0;
        if (state !== 'visible') return;
        el.style.transitionProperty = ACTIVE_TRANSITION_PROPS;
        el.style.transitionDuration = `${opacityDuration}s, ${duration}s, 0.2s, 0.2s, 0.2s, 0.2s`;
        el.style.transitionTimingFunction = `${EASE_TECTONIX}, ${EASE_TECTONIX}, ease, ease, ease, ease`;
        el.style.transitionDelay = `${effectiveDelay}s, ${effectiveDelay}s, 0s, 0s, 0s, 0s`;
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0, 0, 0)';

        settleTimer = window.setTimeout(() => {
          settleTimer = 0;
          if (state === 'visible') {
            el.style.willChange = 'auto';
          }
        }, Math.ceil((duration + effectiveDelay) * 1000) + 60);
      });
    };

    // Synchronously classify initial viewport position before first paint
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const initialRect = el.getBoundingClientRect();

    if (initialRect.bottom <= 0) {
      parkOffscreen('above');
    } else if (initialRect.top >= vh) {
      parkOffscreen('below');
    } else {
      parkOffscreen('below');
      raf2 = requestAnimationFrame(() => {
        raf2 = 0;
        revealFrom('below');
      });
    }

    // Enter observer triggers once 20px of element overlaps viewing window
    const enterObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || state === 'visible') return;

        const viewH = window.innerHeight || document.documentElement.clientHeight;
        const rect = entry.boundingClientRect;
        let fromSide: 'above' | 'below';

        if (state === 'above') {
          // Came back down from above unless user jumped cleanly below it
          fromSide = rect.top > viewH * 0.65 && rect.bottom > viewH ? 'below' : 'above';
        } else if (state === 'below') {
          // Came up from below unless user jumped past it and scrolled back down
          fromSide = rect.bottom < viewH * 0.35 && rect.top < 0 ? 'above' : 'below';
        } else {
          fromSide = scrollDirection === 'up' ? 'above' : 'below';
        }

        revealFrom(fromSide);
      },
      { rootMargin: '20px 0px 20px 0px', threshold: 0 }
    );

    // Exit observer only resets after clearing 56px (>40px offset) to guarantee zero oscillation
    const exitObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || state !== 'visible') return;
        const rect = entry.boundingClientRect;
        parkOffscreen(rect.bottom <= 0 ? 'above' : 'below');
      },
      { rootMargin: '56px 0px 56px 0px', threshold: 0 }
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      clearPending();
      enterObserver.disconnect();
      exitObserver.disconnect();
      detachScrollTracker();
    };
  }, [delay, duration, y]);

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
};
