import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { introState, subscribeIntroState } from '../components/ParticleIntro/introStore';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed scene-by-scene choreography for manual browsing (video-referenced continuous scroll).
 * Yields automatically while the Agentic Multi-Cursor Build Tour owns `[data-build-node]`.
 */
export function useSectionReveal(containerRef: RefObject<HTMLElement | null>, disabled = false): void {
  const [tourSettled, setTourSettled] = useState<boolean>(() => introState.settled);

  useEffect(() => {
    return subscribeIntroState(() => {
      setTourSettled(introState.settled);
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (disabled || !tourSettled || document.documentElement.classList.contains('agentic-tour-active')) {
      if (disabled) container.classList.add('section-agent-built');
      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        once: true,
        onEnter: () => container.classList.add('section-agent-built'),
      });
      return () => st.kill();
    }

    const stageInner = container.querySelector<HTMLElement>('.section-container');
    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!stageInner && targets.length === 0) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top 82%',
        onEnter: () => container.classList.add('section-agent-built'),
        onEnterBack: () => container.classList.add('section-agent-built'),
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 95%',
          end: 'top 56%',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      if (stageInner) {
        tl.fromTo(
          stageInner,
          { opacity: 0.22, y: 42, scale: 0.982 },
          { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' },
          0
        );
      }

      if (targets.length > 0) {
        tl.fromTo(
          targets,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: 'power2.out',
          },
          0.08
        );
      }
    }, container);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 80);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [containerRef, disabled, tourSettled]);
}
