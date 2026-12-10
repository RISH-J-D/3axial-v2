import React, { useLayoutEffect, useRef } from 'react';
import { useSiteConfig } from '../cms/SiteConfigContext';

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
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
const PREVIEW_CHANNEL = '3axial-cms-preview-v1';

// Shared passive scroll tracker, singleton observers, and preview replay registry
let activeInstances = 0;
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let scrollDirection: 'down' | 'up' = 'down';

type EntryCallback = (entry: IntersectionObserverEntry) => void;
const enterCallbacks = new WeakMap<Element, EntryCallback>();
const exitCallbacks = new WeakMap<Element, EntryCallback>();
const replayHandlers = new Set<() => void>();
let sharedEnterObserver: IntersectionObserver | null = null;
let sharedExitObserver: IntersectionObserver | null = null;
let previewChannel: BroadcastChannel | null = null;

function getSharedEnterObserver(): IntersectionObserver {
  if (!sharedEnterObserver) {
    sharedEnterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          enterCallbacks.get(entry.target)?.(entry);
        }
      },
      { rootMargin: '20px 0px 20px 0px', threshold: 0 }
    );
  }
  return sharedEnterObserver;
}

function getSharedExitObserver(): IntersectionObserver {
  if (!sharedExitObserver) {
    sharedExitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          exitCallbacks.get(entry.target)?.(entry);
        }
      },
      { rootMargin: '56px 0px 56px 0px', threshold: 0 }
    );
  }
  return sharedExitObserver;
}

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
    if (typeof BroadcastChannel !== 'undefined' && !previewChannel) {
      previewChannel = new BroadcastChannel(PREVIEW_CHANNEL);
      previewChannel.onmessage = (ev: MessageEvent) => {
        if (ev.data?.type === 'REPLAY_ANIMATIONS') {
          replayHandlers.forEach((fn) => fn());
        }
      };
    }
  }
  activeInstances += 1;
}

function detachScrollTracker() {
  activeInstances = Math.max(0, activeInstances - 1);
  if (activeInstances === 0 && typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleGlobalScroll);
    sharedEnterObserver?.disconnect();
    sharedEnterObserver = null;
    sharedExitObserver?.disconnect();
    sharedExitObserver = null;
    previewChannel?.close();
    previewChannel = null;
  }
}

/**
 * Bidirectional GPU-composited scroll-reveal wrapper driven directly by
 * CMS `animationSeconds` (supports 0.5s and 2s–5s smooth durations) and shared
 * singleton IntersectionObservers with direction-aware top/bottom entry.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 40,
  className = '',
  style,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { config } = useSiteConfig();
  const configuredSeconds = config.design.animationSeconds ?? 0.7;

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
      el.style.transitionProperty = IDLE_TRANSITION_PROPS;
      el.style.transitionDuration = '0.2s, 0.2s, 0.2s, 0.2s';
      el.style.transitionTimingFunction = 'ease, ease, ease, ease';
      el.style.transitionDelay = '0s, 0s, 0s, 0s';
      el.style.willChange = 'transform, opacity';
      el.style.opacity = '0';
      el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      state = side;
    };

    const scheduleTransition = () => {
      const targetDuration = duration !== 0.7 ? duration : configuredSeconds;
      const clampedDuration = Math.max(0.15, Number(targetDuration.toFixed(2)));
      const effectiveDelay = Math.min(Math.max(delay, 0) * 0.6, 0.22);
      const opacityDuration = Math.max(0.15, Number((clampedDuration * 0.85).toFixed(2)));

      raf1 = requestAnimationFrame(() => {
        raf1 = 0;
        if (state !== 'visible') return;
        el.style.transitionProperty = ACTIVE_TRANSITION_PROPS;
        el.style.transitionDuration = `${opacityDuration}s, ${clampedDuration}s, 0.2s, 0.2s, 0.2s, 0.2s`;
        el.style.transitionTimingFunction = `${EASE_TECTONIX}, ${EASE_TECTONIX}, ease, ease, ease, ease`;
        el.style.transitionDelay = `${effectiveDelay}s, ${effectiveDelay}s, 0s, 0s, 0s, 0s`;
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0, 0, 0)';

        settleTimer = window.setTimeout(() => {
          settleTimer = 0;
          if (state === 'visible') {
            el.style.willChange = 'auto';
          }
        }, Math.ceil((clampedDuration + effectiveDelay) * 1000) + 60);
      });
    };

    const revealFrom = (side: 'above' | 'below') => {
      clearPending();
      const needsReposition = state !== side;

      if (needsReposition) {
        const startY = side === 'above' ? -y : y;
        el.style.transitionProperty = IDLE_TRANSITION_PROPS;
        el.style.transitionDuration = '0.2s, 0.2s, 0.2s, 0.2s';
        el.style.transitionDelay = '0s, 0s, 0s, 0s';
        el.style.willChange = 'transform, opacity';
        el.style.opacity = '0';
        el.style.transform = `translate3d(0, ${startY}px, 0)`;
        state = 'visible';
        raf2 = requestAnimationFrame(() => {
          raf2 = 0;
          scheduleTransition();
        });
        return;
      }

      state = 'visible';
      scheduleTransition();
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

    const handleReplay = () => {
      if (state === 'visible') {
        parkOffscreen('below');
        raf2 = requestAnimationFrame(() => {
          raf2 = 0;
          revealFrom('below');
        });
      }
    };
    replayHandlers.add(handleReplay);

    enterCallbacks.set(el, (entry) => {
      if (!entry.isIntersecting || state === 'visible') return;

      const viewH = window.innerHeight || document.documentElement.clientHeight;
      const rect = entry.boundingClientRect;
      let fromSide: 'above' | 'below';

      if (state === 'above') {
        fromSide = rect.top > viewH * 0.65 && rect.bottom > viewH ? 'below' : 'above';
      } else if (state === 'below') {
        fromSide = rect.bottom < viewH * 0.35 && rect.top < 0 ? 'above' : 'below';
      } else {
        fromSide = scrollDirection === 'up' ? 'above' : 'below';
      }

      revealFrom(fromSide);
    });

    exitCallbacks.set(el, (entry) => {
      if (entry.isIntersecting || state !== 'visible') return;
      const rect = entry.boundingClientRect;
      parkOffscreen(rect.bottom <= 0 ? 'above' : 'below');
    });

    const enterObs = getSharedEnterObserver();
    const exitObs = getSharedExitObserver();
    enterObs.observe(el);
    exitObs.observe(el);

    return () => {
      clearPending();
      replayHandlers.delete(handleReplay);
      enterCallbacks.delete(el);
      exitCallbacks.delete(el);
      enterObs.unobserve(el);
      exitObs.unobserve(el);
      detachScrollTracker();
    };
  }, [delay, duration, y, configuredSeconds]);

  return (
    <div ref={ref} style={style} className={className} {...rest}>
      {children}
    </div>
  );
};
