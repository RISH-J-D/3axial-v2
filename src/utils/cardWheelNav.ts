import type React from 'react';

interface StepCardWheelOptions {
  currentIdx: number;
  maxIdx: number;
  lastWheelTime: React.MutableRefObject<number>;
  lastEdgeTime: React.MutableRefObject<number>;
  onStep: (nextIdx: number) => void;
  stepCooldownMs?: number;
  edgeSettleMs?: number;
  minDelta?: number;
}

/**
 * Handles scoped mouse-wheel / trackpad stepping across stacked card decks.
 * Prevents page scroll while stepping between cards, absorbs brief inertia
 * when reaching the first/last card, and releases cleanly to native page scroll.
 */
export function stepCardOnWheel(e: WheelEvent, options: StepCardWheelOptions): void {
  const {
    currentIdx,
    maxIdx,
    lastWheelTime,
    lastEdgeTime,
    onStep,
    stepCooldownMs = 260,
    edgeSettleMs = 120,
    minDelta = 6,
  } = options;

  const absX = Math.abs(e.deltaX);
  const absY = Math.abs(e.deltaY);
  const delta = absY >= absX ? e.deltaY : e.deltaX;
  if (Math.abs(delta) < 1.5) return;

  const now = performance.now();

  if (delta > 0) {
    if (currentIdx < maxIdx) {
      e.preventDefault();
      e.stopPropagation();
      if (now - lastWheelTime.current >= stepCooldownMs && Math.abs(delta) >= minDelta) {
        lastWheelTime.current = now;
        const nextIdx = currentIdx + 1;
        if (nextIdx === maxIdx) {
          lastEdgeTime.current = now;
        }
        onStep(nextIdx);
      }
    } else if (now - lastEdgeTime.current < edgeSettleMs) {
      e.preventDefault();
      e.stopPropagation();
    }
  } else if (delta < 0) {
    if (currentIdx > 0) {
      e.preventDefault();
      e.stopPropagation();
      if (now - lastWheelTime.current >= stepCooldownMs && Math.abs(delta) >= minDelta) {
        lastWheelTime.current = now;
        const prevIdx = currentIdx - 1;
        if (prevIdx === 0) {
          lastEdgeTime.current = now;
        }
        onStep(prevIdx);
      }
    } else if (now - lastEdgeTime.current < edgeSettleMs) {
      e.preventDefault();
      e.stopPropagation();
    }
  }
}
