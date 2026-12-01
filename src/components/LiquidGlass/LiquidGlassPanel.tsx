import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import { useGlassPointer } from './useGlassPointer';

export interface LiquidGlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevation?: 'subtle' | 'standard' | 'elevated';
  refraction?: boolean;
  className?: string;
}

export function LiquidGlassPanel({
  children,
  elevation = 'standard',
  refraction = true,
  className = '',
  onPointerMove,
  onPointerLeave,
  ...rest
}: LiquidGlassPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pointer = useGlassPointer(panelRef, false);

  const elevationClass =
    elevation === 'elevated'
      ? 'lg-surface--elevated'
      : elevation === 'subtle'
        ? 'lg-surface--subtle'
        : '';

  return (
    <div
      ref={panelRef}
      className={`lg-surface ${elevationClass} ${className}`.trim()}
      onPointerMove={(e) => {
        pointer.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        pointer.onPointerLeave();
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {refraction && <span className="lg-refraction-sheen" aria-hidden="true" />}
      <div className="lg-surface__content">{children}</div>
    </div>
  );
}
