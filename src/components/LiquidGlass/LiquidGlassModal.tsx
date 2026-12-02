import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { scrollState } from '../../animations/scrollStore';
import { LiquidGlassIconButton } from './LiquidGlassIconButton';

export interface LiquidGlassModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
  fullViewport?: boolean;
}

export function LiquidGlassModal({
  open,
  onClose,
  title,
  children,
  maxWidth = '840px',
  fullViewport = false,
}: LiquidGlassModalProps) {
  useEffect(() => {
    if (!open) return;

    scrollState.lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      scrollState.lenis?.start();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title ?? 'Details dialog'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-modal)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: fullViewport ? 'clamp(0.75rem, 2.5vw, 2rem)' : 'clamp(1rem, 3vw, 2.5rem)',
            background: 'rgba(243, 238, 232, 0.82)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30, mass: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="lg-surface lg-surface--elevated"
            style={{
              width: '100%',
              maxWidth: fullViewport ? '1240px' : maxWidth,
              maxHeight: fullViewport ? '92vh' : '86vh',
              overflowY: 'auto',
              borderRadius: 'var(--radius-lg)',
              padding: fullViewport
                ? 'clamp(1rem, 2.5vw, 1.75rem)'
                : 'clamp(1.5rem, 3.5vw, 2.75rem)',
            }}
          >
            <span className="lg-refraction-sheen" aria-hidden="true" />
            <div className="lg-surface__content">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: title ? 'space-between' : 'flex-end',
                  gap: '1rem',
                  marginBottom: title ? '1.5rem' : '0.75rem',
                }}
              >
                {title && (
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-xl)',
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {title}
                  </h3>
                )}
                <LiquidGlassIconButton
                  label="Close dialog"
                  size="sm"
                  cursorLabel="CLOSE"
                  onClick={onClose}
                >
                  <X size={16} strokeWidth={1.75} />
                </LiquidGlassIconButton>
              </div>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
