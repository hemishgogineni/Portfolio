import { useEffect, type RefObject } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

/**
 * Keeps all section content at 100% full opacity for instant legibility,
 * activating divider hairline calibration upon section entry.
 */
export function useSectionReveal(containerRef: RefObject<HTMLElement | null>, disabled = false): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (disabled) {
      container.classList.add('section-agent-built');
      return;
    }

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top 88%',
      once: true,
      onEnter: () => container.classList.add('section-agent-built'),
    });

    return () => st.kill();
  }, [containerRef, disabled]);
}
