import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface LiquidGlassTooltipProps {
  content: string;
  children: ReactNode;
  side?: 'top' | 'bottom';
}

export function LiquidGlassTooltip({
  content,
  children,
  side = 'top',
}: LiquidGlassTooltipProps) {
  const [visible, setVisible] = useState(false);

  const posStyle: React.CSSProperties =
    side === 'top'
      ? { bottom: 'calc(100% + 10px)', left: '50%', transform: 'translateX(-50%)' }
      : { top: 'calc(100% + 10px)', left: '50%', transform: 'translateX(-50%)' };

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: side === 'top' ? 6 : -6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: side === 'top' ? 4 : -4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="lg-surface lg-surface--elevated"
            style={{
              ...posStyle,
              position: 'absolute',
              zIndex: 70,
              padding: '0.38rem 0.78rem',
              borderRadius: '9999px',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
              color: 'var(--text-primary)',
            }}
          >
            <span className="lg-surface__content">{content}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
