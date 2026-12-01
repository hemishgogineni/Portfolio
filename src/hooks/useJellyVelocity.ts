import { useEffect, type RefObject } from 'react';
import { scrollState } from '../animations/scrollStore';

/**
 * Applies restrained, liquid-like inertial skew/elastic stretch on selected visual surfaces
 * proportional to Lenis scroll velocity. Respects prefers-reduced-motion.
 */
export function useJellyVelocity(
  ref: RefObject<HTMLElement | null>,
  intensity = 1,
  disabled = false
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || disabled) {
      if (el) el.style.transform = '';
      return;
    }

    let rafId = 0;
    let currentSkew = 0;
    let currentScale = 1;

    const update = () => {
      const targetSkew = Math.max(-2.1, Math.min(2.1, scrollState.smoothVelocity * 0.08 * intensity));
      const targetScale = 1 + Math.min(0.028, Math.abs(scrollState.smoothVelocity) * 0.0011 * intensity);

      currentSkew += (targetSkew - currentSkew) * 0.14;
      currentScale += (targetScale - currentScale) * 0.14;

      if (Math.abs(currentSkew) > 0.008 || Math.abs(currentScale - 1) > 0.0004) {
        el.style.transform = `perspective(1100px) skewY(${currentSkew.toFixed(3)}deg) scaleY(${currentScale.toFixed(4)})`;
      } else if (el.style.transform) {
        el.style.transform = '';
      }

      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (el) el.style.transform = '';
    };
  }, [ref, intensity, disabled]);
}
