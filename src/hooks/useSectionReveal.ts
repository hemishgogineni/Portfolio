import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean, lightweight one-shot reveal on section entry so Lenis scrolling stays razor smooth.
 */
export function useSectionReveal(containerRef: RefObject<HTMLElement | null>, disabled = false): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (disabled) {
      container.classList.add('section-agent-built');
      return;
    }

    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]');
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top 84%',
        once: true,
        onEnter: () => container.classList.add('section-agent-built'),
      });

      if (targets.length > 0) {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: container,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [containerRef, disabled]);
}
