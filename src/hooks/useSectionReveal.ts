import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Staggered scroll-triggered reveal for manual visitors.
 * Yields automatically while the Agentic Build Tour controls `[data-build-node]` states.
 */
export function useSectionReveal(containerRef: RefObject<HTMLElement | null>, disabled = false): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (disabled || document.documentElement.classList.contains('agentic-tour-active')) {
      if (disabled) container.classList.add('section-agent-built');
      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        once: true,
        onEnter: () => container.classList.add('section-agent-built'),
      });
      return () => st.kill();
    }

    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]');
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        once: true,
        onEnter: () => container.classList.add('section-agent-built'),
      });

      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [containerRef, disabled]);
}
