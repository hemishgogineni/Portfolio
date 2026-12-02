import { useEffect, useRef, useState } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import './CustomCursor.css';

/**
 * Optical Liquid Glass magnifying lens that glides smoothly behind the regular OS cursor.
 * Keeps the default system pointer intact at all times.
 */
export function CustomCursor() {
  const { isTouchDevice, prefersReducedMotion } = useDeviceCapabilities();
  const enabled = !isTouchDevice && !prefersReducedMotion;

  const lensRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.body.classList.remove('custom-cursor-active');
    if (!enabled) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let lensX = targetX;
    let lensY = targetY;
    let vx = 0;
    let vy = 0;
    let rafId = 0;
    let moving = false;

    const tick = () => {
      const dx = targetX - lensX;
      const dy = targetY - lensY;

      lensX += dx * 0.18;
      lensY += dy * 0.18;
      vx += (dx * 0.18 - vx) * 0.28;
      vy += (dy * 0.18 - vy) * 0.28;

      if (lensRef.current) {
        const speed = Math.min(28, Math.hypot(vx, vy));
        const stretch = 1 + speed * 0.0085;
        const squash = 1 - speed * 0.004;
        const angleRad = speed > 0.4 ? Math.atan2(vy, vx) : 0;

        lensRef.current.style.transform = `translate3d(${lensX.toFixed(1)}px, ${lensY.toFixed(1)}px, 0) rotate(${angleRad.toFixed(3)}rad) scale(${stretch.toFixed(3)}, ${squash.toFixed(3)})`;
      }

      if (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12 || Math.hypot(vx, vy) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        moving = false;
      }
    };

    const scheduleTick = () => {
      if (!moving) {
        moving = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      setVisible(true);
      targetX = e.clientX;
      targetY = e.clientY;
      scheduleTick();

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const interactive = el?.closest('a, button, [role="button"], [data-cursor-interactive="true"]');
      setIsHovering(Boolean(interactive));
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => setVisible(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <div
        ref={lensRef}
        className={`liquid-cursor-lens ${isHovering ? 'liquid-cursor-lens--hover' : ''} ${
          isPressed ? 'liquid-cursor-lens--down' : ''
        }`}
      />
    </div>
  );
}
