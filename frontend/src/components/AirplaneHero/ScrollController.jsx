import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function resolveScrollEndPx(scrollDistance) {
  if (typeof scrollDistance === 'number') {
    return Math.max(400, scrollDistance);
  }
  const trimmed = String(scrollDistance).trim().toLowerCase();
  const numeric = parseFloat(trimmed);
  if (Number.isNaN(numeric)) {
    return window.innerHeight * 3.0;
  }
  if (trimmed.endsWith('vh') || trimmed.endsWith('%')) {
    return Math.max(400, (window.innerHeight * numeric) / 100);
  }
  return Math.max(400, numeric);
}

/**
 * Coordinates the single master GSAP ScrollTrigger instance:
 * - Pins the hero viewport cleanly while scrubbing progress [0 -> 1]
 * - Reverses identically on upward scroll
 * - Unpins naturally at progress = 1 so scrolling continues into the next section
 */
export function ScrollController({
  enabled,
  triggerRef,
  pinRef,
  scrollDistance,
  animationDuration,
  scrollProgressRef,
  onProgressUpdate,
}) {
  const onProgressUpdateRef = useRef(onProgressUpdate);
  onProgressUpdateRef.current = onProgressUpdate;

  useEffect(() => {
    if (!enabled) return;
    const triggerEl = triggerRef.current;
    const pinEl = pinRef.current;
    if (!triggerEl || !pinEl) return;

    const syncProgress = (p) => {
      scrollProgressRef.current = p;
      onProgressUpdateRef.current?.(p);
    };

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      pin: pinEl,
      pinSpacing: true,
      start: 'top top',
      end: () => `+=${resolveScrollEndPx(scrollDistance)}`,
      scrub: Math.max(0.1, animationDuration),
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => syncProgress(self.progress),
      onRefresh: (self) => syncProgress(self.progress),
    });

    syncProgress(st.progress);

    return () => {
      st.kill();
    };
  }, [animationDuration, enabled, pinRef, scrollDistance, scrollProgressRef, triggerRef]);

  return null;
}
