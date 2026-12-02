import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState } from '../../animations/scrollStore';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import {
  introState,
  markAllBuildNodesBuilt,
  markIntroSeen,
  notifyIntroListeners,
  replayIntroSequence,
  resetAllBuildNodesPending,
  skipIntroToRevealed,
  subscribeIntroState,
  toggleTourSpeed,
  type TourStatus,
} from './introStore';

gsap.registerPlugin(ScrollTrigger);

interface SwarmCursor {
  color: string;
  isBeam?: boolean;
}

const SWARM_CURSORS: SwarmCursor[] = [
  { color: '#FFFFFF' },
  { color: '#A31C1B' },
  { color: '#9EC0AE' },
  { color: '#CF2A28', isBeam: true },
  { color: '#78B097' },
  { color: '#F5F4F0' },
  { color: '#A31C1B' },
  { color: '#B2BCB6', isBeam: true },
  { color: '#9EC0AE' },
  { color: '#CF2A28' },
  { color: '#589477' },
  { color: '#F5F4F0' },
  { color: '#A31C1B', isBeam: true },
  { color: '#9EC0AE' },
];

const POOL_BOXES = [0, 1, 2, 3];

function CursorArrowSvg({ color }: { color: string }) {
  return (
    <svg
      width="15"
      height="17"
      viewBox="0 0 18 20"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.85))' }}
    >
      <path
        d="M2.2 1.8L15.6 10.1L9.1 11.4L6.1 17.5L2.2 1.8Z"
        fill={color}
        stroke="#06110C"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CursorBeamSvg({ color }: { color: string }) {
  return (
    <svg
      width="12"
      height="18"
      viewBox="0 0 12 20"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.85))' }}
    >
      <path
        d="M3 2H9M3 18H9M6 2V18"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function easeInOutCubic(x: number): number {
  const t = Math.min(1, Math.max(0, x));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function useAgenticTourSnapshot() {
  const [snap, setSnap] = useState<{
    status: TourStatus;
    settled: boolean;
    speed: 1 | 2;
    builtCount: number;
    totalCount: number;
  }>({
    status: introState.status,
    settled: introState.settled,
    speed: introState.speed,
    builtCount: introState.builtCount,
    totalCount: introState.totalCount,
  });

  useEffect(() => {
    return subscribeIntroState(() => {
      setSnap({
        status: introState.status,
        settled: introState.settled,
        speed: introState.speed,
        builtCount: introState.builtCount,
        totalCount: introState.totalCount,
      });
    });
  }, []);

  return snap;
}

export function MultiCursorAgenticBuild() {
  const { status, settled, speed, builtCount, totalCount } = useAgenticTourSnapshot();
  const { isMobile, prefersReducedMotion } = useDeviceCapabilities();
  const isTouring = !settled && status !== 'completed';

  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [showInitBadge, setShowInitBadge] = useState(false);
  const [swarmDismissed, setSwarmDismissed] = useState(false);
  const [elapsedText, setElapsedText] = useState('0.0s');
  const [showPostSummary, setShowPostSummary] = useState(false);

  const visibleCursorCount = isMobile ? 8 : SWARM_CURSORS.length;

  useEffect(() => {
    if (!isTouring || prefersReducedMotion) {
      markAllBuildNodesBuilt();
      scrollState.lenis?.start();
      return;
    }

    let cancelled = false;
    setSwarmDismissed(false);
    resetAllBuildNodesPending();
    scrollState.lenis?.stop();
    window.scrollTo(0, 0);
    scrollState.progress = 0;
    ScrollTrigger.update();

    const startTime = performance.now();
    const targets = SWARM_CURSORS.map((_, idx) => {
      const fromLeft = idx < visibleCursorCount / 2;
      return {
        x: fromLeft ? window.innerWidth * (0.18 + (idx % 3) * 0.06) : window.innerWidth * (0.76 - (idx % 3) * 0.05),
        y: window.innerHeight * (0.25 + ((idx % 5) * 0.11)),
        curX: fromLeft ? -40 : window.innerWidth + 40,
        curY: window.innerHeight * (0.2 + (idx % 5) * 0.14),
        vx: 0,
      };
    });

    // Continuous 60 FPS cursor interpolator
    let animRaf = 0;
    const renderCursors = () => {
      if (cancelled) return;
      for (let i = 0; i < visibleCursorCount; i++) {
        const el = cursorRefs.current[i];
        const t = targets[i];
        if (!el) continue;
        t.curX += (t.x - t.curX) * 0.22;
        t.curY += (t.y - t.curY) * 0.22;
        el.style.transform = `translate3d(${t.curX.toFixed(1)}px, ${t.curY.toFixed(1)}px, 0)`;
      }
      animRaf = window.requestAnimationFrame(renderCursors);
    };
    animRaf = window.requestAnimationFrame(renderCursors);

    // Allow manual interruption (wheel / touch swipe / arrow scroll) anytime after 300ms
    const interruptTour = () => {
      if (performance.now() - startTime < 350) return;
      cancelled = true;
      setShowInitBadge(false);
      setShowPostSummary(false);
      scrollState.lenis?.start();
      skipIntroToRevealed(false);
    };
    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space'].includes(e.code)) {
        interruptTour();
      }
    };
    window.addEventListener('wheel', interruptTour, { passive: true });
    window.addEventListener('touchmove', interruptTour, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt);

    const scaledWait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, Math.max(16, Math.round(ms / introState.speed)));
      });

    const smoothScrollTo = (targetY: number, durationMs: number) =>
      new Promise<void>((resolve) => {
        const startY = window.scrollY;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const clampedTarget = Math.min(maxScroll, Math.max(0, targetY));
        const delta = clampedTarget - startY;
        if (Math.abs(delta) < 6) {
          resolve();
          return;
        }
        const scaledDuration = Math.max(180, durationMs / introState.speed);
        const s0 = performance.now();

        const step = (now: number) => {
          if (cancelled) {
            resolve();
            return;
          }
          const alpha = easeInOutCubic(Math.min(1, (now - s0) / scaledDuration));
          const y = startY + delta * alpha;
          window.scrollTo(0, y);
          scrollState.progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
          ScrollTrigger.update();

          if (alpha < 1) {
            window.requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        window.requestAnimationFrame(step);
      });

    const hideBoxes = () => {
      for (const bIdx of POOL_BOXES) {
        const box = boxRefs.current[bIdx];
        if (box) box.style.opacity = '0';
      }
    };

    const runTour = async () => {
      // Phase 0: Initialization beat ("HG" badge + scanning swarm like Frame 1)
      setShowInitBadge(true);
      await scaledWait(680);
      if (cancelled) return;
      setShowInitBadge(false);

      // Gather all buildable nodes in exact DOM document order
      const allNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-build-node]')).sort(
        (a, b) =>
          a.getBoundingClientRect().top + window.scrollY - (b.getBoundingClientRect().top + window.scrollY)
      );

      introState.totalCount = allNodes.length;
      introState.builtCount = 0;
      notifyIntroListeners();

      // Group nodes into vertical bands so siblings in the same row build simultaneously
      const waves: HTMLElement[][] = [];
      for (const node of allNodes) {
        const absTop = node.getBoundingClientRect().top + window.scrollY;
        const prevWave = waves[waves.length - 1];
        if (
          prevWave &&
          prevWave.length < 3 &&
          Math.abs(absTop - (prevWave[0].getBoundingClientRect().top + window.scrollY)) < 90
        ) {
          prevWave.push(node);
        } else {
          waves.push([node]);
        }
      }

      for (let w = 0; w < waves.length; w++) {
        if (cancelled) return;
        const wave = waves[w];
        const firstNode = wave[0];
        const rectBefore = firstNode.getBoundingClientRect();
        const vh = window.innerHeight;

        // Smoothly scroll whenever the next wave lies outside comfortable central viewport zone
        if (rectBefore.bottom > vh * 0.78 || rectBefore.top < vh * 0.1) {
          const desiredAbsY = firstNode.getBoundingClientRect().top + window.scrollY - vh * 0.34;
          // While scrolling, make cursors sweep smoothly with the scroll movement
          for (let c = 0; c < visibleCursorCount; c++) {
            targets[c].y = vh * (0.28 + (c % 4) * 0.14);
          }
          await smoothScrollTo(desiredAbsY, 540);
          if (cancelled) return;
        }

        // Draw live wireframe selection boxes & dispatch cursors onto exact DOM rects
        hideBoxes();
        let cursorIdx = 0;

        wave.forEach((node, idx) => {
          const box = boxRefs.current[idx % POOL_BOXES.length];
          const dim = dimRefs.current[idx % POOL_BOXES.length];
          const rect = node.getBoundingClientRect();
          const pad = 4;

          if (box) {
            box.style.width = `${Math.max(24, Math.round(rect.width + pad * 2))}px`;
            box.style.height = `${Math.max(18, Math.round(rect.height + pad * 2))}px`;
            box.style.transform = `translate3d(${Math.round(rect.left - pad)}px, ${Math.round(rect.top - pad)}px, 0)`;
            box.style.opacity = '1';
          }
          if (dim) {
            dim.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
          }

          // Assign cursors to top-left corner, bottom-right handle, and I-beam sweep
          if (cursorIdx < visibleCursorCount) {
            targets[cursorIdx].x = rect.left - 4;
            targets[cursorIdx].y = rect.top - 4;
            cursorIdx++;
          }
          if (cursorIdx < visibleCursorCount) {
            targets[cursorIdx].x = rect.right - 2;
            targets[cursorIdx].y = rect.bottom - 2;
            cursorIdx++;
          }
          if (cursorIdx < visibleCursorCount) {
            targets[cursorIdx].x = rect.left + rect.width * 0.25;
            targets[cursorIdx].y = rect.top + rect.height * 0.5;
            cursorIdx++;
          }

          node.setAttribute('data-build-state', 'building');
        });

        // Remaining swarm cursors scout next wave / subtle perimeter motion
        const nextWave = waves[w + 1];
        const nextRect = nextWave?.[0]?.getBoundingClientRect();
        for (let c = cursorIdx; c < visibleCursorCount; c++) {
          if (nextRect && nextRect.top < vh * 1.1) {
            targets[c].x = nextRect.left + ((c * 73) % Math.max(80, nextRect.width));
            targets[c].y = Math.min(vh * 0.86, Math.max(50, nextRect.top + (c % 3) * 18));
          } else {
            targets[c].x = window.innerWidth * (0.12 + ((c * 19) % 76) / 100);
            targets[c].y = vh * (0.22 + ((c * 13) % 58) / 100);
          }
        }

        await scaledWait(120);
        if (cancelled) return;

        // Sweep I-beam / active cursors across the right edge as text finishes typing
        wave.forEach((node, idx) => {
          const rect = node.getBoundingClientRect();
          const sweepIdx = idx * 3 + 2;
          if (sweepIdx < visibleCursorCount) {
            targets[sweepIdx].x = Math.min(window.innerWidth - 24, rect.right + 6);
          }
        });

        await scaledWait(170);
        if (cancelled) return;

        wave.forEach((node) => node.setAttribute('data-build-state', 'built'));
        introState.builtCount = Math.min(allNodes.length, introState.builtCount + wave.length);
        notifyIntroListeners();
      }

      // Finale: Hide wireframes, sweep swarm cursors cleanly off-screen, dismiss all cursors, then return smoothly to Hero
      hideBoxes();
      const totalSec = ((performance.now() - startTime) / 1000).toFixed(1);
      setElapsedText(`${totalSec}s`);
      introState.status = 'finishing';
      notifyIntroListeners();

      await scaledWait(240);
      if (cancelled) return;

      for (let c = 0; c < visibleCursorCount; c++) {
        targets[c].x = window.innerWidth + 140;
        targets[c].y = window.innerHeight * (0.16 + (c % 6) * 0.12);
      }

      await scaledWait(540);
      if (cancelled) return;

      // Remove tour lock and unmount all swarm cursors before returning smoothly to top (y = 0)
      setSwarmDismissed(true);
      document.documentElement.classList.remove('agentic-tour-active');

      await smoothScrollTo(0, 1400);
      if (cancelled) return;

      window.scrollTo(0, 0);
      scrollState.progress = 0;
      ScrollTrigger.update();
      scrollState.lenis?.start();
      setShowPostSummary(true);
      introState.status = 'completed';
      introState.settled = true;
      markIntroSeen();
      notifyIntroListeners();
    };

    runTour();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animRaf);
      window.removeEventListener('wheel', interruptTour);
      window.removeEventListener('touchmove', interruptTour);
      window.removeEventListener('keydown', onKeyInterrupt);
      hideBoxes();
      scrollState.lenis?.start();
    };
  }, [isTouring, prefersReducedMotion, visibleCursorCount]);

  useEffect(() => {
    if (!showPostSummary) return;
    const timer = window.setTimeout(() => setShowPostSummary(false), 3800);
    return () => window.clearTimeout(timer);
  }, [showPostSummary]);

  const progressFraction = totalCount > 0 ? Math.min(1, builtCount / totalCount) : 0.04;
  const showBar = status !== 'completed' || showPostSummary;

  return (
    <>
      {/* Center Init Monogram Pulse (Frame 1 beat) */}
      <AnimatePresence>
        {showInitBadge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.35 }}
            aria-hidden="true"
            className="lg-surface lg-surface--elevated"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 62,
              width: '3.25rem',
              height: '3.25rem',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '0.95rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: 'var(--highlight)',
              pointerEvents: 'none',
            }}
          >
            HG
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Swarm + Pooled Live Selection Wireframes (Only while touring / finishing!) */}
      <AnimatePresence>
        {!swarmDismissed && status !== 'completed' && !prefersReducedMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 58,
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
          >
            {POOL_BOXES.map((bIdx) => (
              <div
                key={bIdx}
                ref={(el) => {
                  boxRefs.current[bIdx] = el;
                }}
                className="agentic-wireframe-box"
              >
                <span
                  ref={(el) => {
                    dimRefs.current[bIdx] = el;
                  }}
                  className="agentic-wireframe-dim"
                >
                  0 × 0
                </span>
                <span className="agentic-wireframe-handle agentic-wireframe-handle--tl" />
                <span className="agentic-wireframe-handle agentic-wireframe-handle--tr" />
                <span className="agentic-wireframe-handle agentic-wireframe-handle--bl" />
                <span className="agentic-wireframe-handle agentic-wireframe-handle--br" />
                <span className="agentic-wireframe-cross agentic-wireframe-cross--tl">+</span>
                <span className="agentic-wireframe-cross agentic-wireframe-cross--br">+</span>
              </div>
            ))}

            {SWARM_CURSORS.slice(0, visibleCursorCount).map((cursor, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  cursorRefs.current[idx] = el;
                }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  willChange: 'transform',
                }}
              >
                {cursor.isBeam ? (
                  <CursorBeamSvg color={cursor.color} />
                ) : (
                  <CursorArrowSvg color={cursor.color} />
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Touring / Post-Build Capsule (matches video bottom pill) */}
      <AnimatePresence>
        {showBar && !prefersReducedMotion && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="lg-surface lg-surface--elevated"
            style={{
              position: 'fixed',
              bottom: 'max(1.1rem, env(safe-area-inset-bottom))',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 64,
              borderRadius: 'var(--radius-pill)',
              padding: '0.45rem 0.65rem 0.45rem 0.9rem',
              maxWidth: 'calc(100vw - 1.5rem)',
            }}
          >
            <div
              className="lg-surface__content"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                flexWrap: 'nowrap',
              }}
            >
              {/* Colored Swarm Dots */}
              <span style={{ display: 'inline-flex', alignItems: 'center' }} aria-hidden="true">
                {['#171717', '#9EC0AE', '#F5F4F0', '#CF2A28', '#A31C1B'].map((dotColor, i) => (
                  <span
                    key={i}
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '999px',
                      background: dotColor,
                      border: '1px solid #06110C',
                      marginLeft: i === 0 ? 0 : '-2px',
                    }}
                  />
                ))}
              </span>

              <span
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.68rem',
                  color: 'var(--text-primary)',
                  whiteSpace: 'nowrap',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {status === 'completed'
                  ? `Rebuilt by ${visibleCursorCount} agents in ${elapsedText}`
                  : showInitBadge
                    ? 'Scanning page...'
                    : `${visibleCursorCount} agents · ${builtCount} / ${totalCount || '—'} layers`}
              </span>

              <span
                style={{
                  width: '44px',
                  height: '2px',
                  background: 'rgba(255,255,255,0.14)',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  display: isMobile ? 'none' : 'inline-block',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #9EC0AE 0%, #A31C1B 60%, #CF2A28 100%)',
                    transformOrigin: 'left center',
                    transform: `scaleX(${status === 'completed' ? 1 : progressFraction})`,
                    transition: 'transform 0.15s ease',
                  }}
                />
              </span>

              {status !== 'completed' ? (
                <>
                  <button
                    type="button"
                    onClick={toggleTourSpeed}
                    style={{
                      padding: '0.24rem 0.55rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.64rem',
                      color: 'var(--highlight)',
                    }}
                  >
                    {speed}x
                  </button>
                  <button
                    type="button"
                    onClick={() => skipIntroToRevealed(true)}
                    style={{
                      padding: '0.26rem 0.72rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(163, 28, 27, 0.34)',
                      border: '1px solid rgba(163, 28, 27, 0.72)',
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.64rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      color: '#FFFFFF',
                    }}
                  >
                    Skip
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPostSummary(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      padding: '0.26rem 0.68rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.64rem',
                      color: '#FFFFFF',
                    }}
                  >
                    Top ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPostSummary(false);
                      replayIntroSequence();
                    }}
                    style={{
                      padding: '0.26rem 0.68rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.64rem',
                      color: 'var(--metallic-silver)',
                    }}
                  >
                    Replay
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
