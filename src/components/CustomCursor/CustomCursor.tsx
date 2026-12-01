import { useEffect, useRef, useState } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import './CustomCursor.css';

export function CustomCursor() {
  const { isTouchDevice, prefersReducedMotion } = useDeviceCapabilities();
  const enabled = !isTouchDevice && !prefersReducedMotion;

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let activeMagneticEl: HTMLElement | null = null;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      setVisible(true);
      targetX = e.clientX;
      targetY = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const interactive = el?.closest(
        'a, button, [role="button"], [data-cursor-interactive="true"], [data-cursor-label]'
      ) as HTMLElement | null;

      setIsHovering(Boolean(interactive));

      const labelSource = el?.closest('[data-cursor-label]') as HTMLElement | null;
      const nextLabel = labelSource?.getAttribute('data-cursor-label') ?? '';
      setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const magSource = el?.closest('[data-cursor-magnetic="true"]') as HTMLElement | null;
      activeMagneticEl = magSource;
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => setVisible(false);

    const animate = () => {
      let desiredRingX = targetX;
      let desiredRingY = targetY;

      if (activeMagneticEl) {
        const rect = activeMagneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        desiredRingX = targetX + (centerX - targetX) * 0.28;
        desiredRingY = targetY + (centerY - targetY) * 0.28;
      }

      ringX += (desiredRingX - ringX) * 0.16;
      ringY += (desiredRingY - ringY) * 0.16;
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${isHovering ? 'custom-cursor-ring--hover' : ''} ${
          isPressed ? 'custom-cursor-ring--down' : ''
        }`}
      />
      <div ref={dotRef} className="custom-cursor-dot" />
      <div
        ref={labelRef}
        className="custom-cursor-label"
        style={{ opacity: cursorLabel ? 1 : 0 }}
      >
        {cursorLabel}
      </div>
    </div>
  );
}
