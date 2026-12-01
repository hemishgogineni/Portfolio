import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState } from '../animations/scrollStore';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis inertial smooth scrolling, GSAP ScrollTrigger camera sync,
 * and subtle damped jelly velocity physics without triggering React re-renders.
 */
export function useLenisScroll(disabled: boolean): void {
  useEffect(() => {
    const updateFallbackProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (disabled) {
      scrollState.lenis = null;
      scrollState.velocity = 0;
      scrollState.smoothVelocity = 0;
      updateFallbackProgress();
      window.addEventListener('scroll', updateFallbackProgress, { passive: true });

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('scroll', updateFallbackProgress);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    scrollState.lenis = lenis;

    lenis.on('scroll', (e: { progress?: number; velocity?: number }) => {
      if (typeof e.progress === 'number' && !Number.isNaN(e.progress)) {
        scrollState.progress = Math.min(1, Math.max(0, e.progress));
      } else {
        updateFallbackProgress();
      }
      scrollState.velocity = typeof e.velocity === 'number' ? e.velocity : 0;
      ScrollTrigger.update();
    });

    const masterTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
      scrollState.smoothVelocity += (scrollState.velocity - scrollState.smoothVelocity) * 0.12;
      if (Math.abs(scrollState.velocity) < 0.01) {
        scrollState.velocity = 0;
      }
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimeout);
      window.removeEventListener('pointermove', handlePointerMove);
      gsap.ticker.remove(tick);
      masterTrigger.kill();
      lenis.destroy();
      scrollState.lenis = null;
      scrollState.velocity = 0;
      scrollState.smoothVelocity = 0;
    };
  }, [disabled]);
}
