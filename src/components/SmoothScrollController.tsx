import React from 'react';

/**
 * Scrolls cleanly to a vertical offset using the browser's native compositor.
 */
export function smoothScrollTo(y: number, instant = false): void {
  window.scrollTo({
    top: Math.max(0, y),
    behavior: instant ? 'auto' : 'smooth',
  });
}

/**
 * Retained as a lightweight no-op coordinator so native GPU compositor
 * scrolling runs unhindered without main-thread wheel lockups.
 */
export const SmoothScrollController: React.FC = () => null;
