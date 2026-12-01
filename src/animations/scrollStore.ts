import type Lenis from 'lenis';

export interface SpatialScrollState {
  progress: number;
  velocity: number;
  smoothVelocity: number;
  pointerX: number;
  pointerY: number;
  lenis: Lenis | null;
}

export const scrollState: SpatialScrollState = {
  progress: 0,
  velocity: 0,
  smoothVelocity: 0,
  pointerX: 0,
  pointerY: 0,
  lenis: null,
};

export function scrollToTarget(target: string | number, offset = 0): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (scrollState.lenis && !prefersReduced) {
    scrollState.lenis.scrollTo(target, {
      offset,
      duration: 1.25,
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior: prefersReduced ? 'auto' : 'smooth' });
    return;
  }

  const id = target.startsWith('#') ? target.slice(1) : target;
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
  }
}
