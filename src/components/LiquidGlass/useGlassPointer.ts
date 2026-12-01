import { useCallback, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';

export function useGlassPointer<T extends HTMLElement>(ref: RefObject<T | null>, magnetic = false) {
  const onPointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--glass-mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--glass-my', `${y.toFixed(1)}px`);
      el.style.setProperty('--glass-opacity', '1');

      if (magnetic && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const dx = (x / rect.width - 0.5) * 10;
        const dy = (y / rect.height - 0.5) * 7;
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
    },
    [ref, magnetic]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--glass-opacity', '0');
    if (magnetic) {
      el.style.transform = '';
    }
  }, [ref, magnetic]);

  return { onPointerMove, onPointerLeave };
}
