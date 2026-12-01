import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import {
  introState,
  replayIntroSequence,
  subscribeIntroState,
  type TourStatus,
} from './introStore';

export function useIntroPhase(): {
  status: TourStatus;
  settled: boolean;
  pulseCount: number;
} {
  const [snapshot, setSnapshot] = useState<{
    status: TourStatus;
    settled: boolean;
    pulseCount: number;
  }>({
    status: introState.status,
    settled: introState.settled,
    pulseCount: introState.pulseCount,
  });

  useEffect(() => {
    return subscribeIntroState(() => {
      setSnapshot({
        status: introState.status,
        settled: introState.settled,
        pulseCount: introState.pulseCount,
      });
    });
  }, []);

  return snapshot;
}

export function HeroIntroOverlay() {
  const { settled } = useIntroPhase();

  return (
    <AnimatePresence>
      {settled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          style={{
            position: 'absolute',
            top: 'clamp(4.75rem, 9vh, 6rem)',
            right: 'var(--gutter)',
            zIndex: 18,
          }}
        >
          <button
            type="button"
            onClick={replayIntroSequence}
            className="lg-surface lg-btn lg-btn--ghost lg-btn--sm"
            data-cursor-label="REPLAY"
            style={{
              padding: '0.45rem 0.9rem',
              fontSize: '0.66rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--metallic-silver)',
            }}
          >
            <span
              className="lg-surface__content"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <RotateCcw size={12} />
              Replay Build Tour
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
