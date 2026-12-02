import { useEffect, useRef } from 'react';
import { NAV_SECTIONS, useActiveSection } from '../../hooks/useActiveSection';
import { scrollState, scrollToTarget } from '../../animations/scrollStore';
import './ScrollChapterRail.css';

/**
 * Pinned editorial chapter stepper along the left edge (video-referenced continuous scroll UI).
 * Scales the active chapter title into focus in sync with scroll progress and 3D camera staging.
 */
export function ScrollChapterRail() {
  const activeSection = useActiveSection();
  const trackFillRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    NAV_SECTIONS.findIndex((s) => s.id === activeSection)
  );

  useEffect(() => {
    let rafId = 0;
    const updateTrack = () => {
      if (trackFillRef.current) {
        const clamped = Math.min(1, Math.max(0.02, scrollState.progress));
        trackFillRef.current.style.transform = `scaleY(${clamped.toFixed(4)})`;
      }
      rafId = window.requestAnimationFrame(updateTrack);
    };
    rafId = window.requestAnimationFrame(updateTrack);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <aside className="scroll-chapter-rail" aria-label="Scroll chapter progression">
      <span className="scroll-chapter-rail__kicker">
        0{activeIndex + 1} / 0{NAV_SECTIONS.length}
      </span>

      <div className="scroll-chapter-rail__list-wrap">
        <div className="scroll-chapter-rail__track" aria-hidden="true">
          <div ref={trackFillRef} className="scroll-chapter-rail__track-fill" />
        </div>

        <ul className="scroll-chapter-rail__list">
          {NAV_SECTIONS.map((item, idx) => {
            const dist = Math.abs(idx - activeIndex);
            const proximity = dist === 0 ? 'active' : dist === 1 ? 'near' : 'far';

            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-proximity={proximity}
                  aria-current={dist === 0 ? 'step' : undefined}
                  className="scroll-chapter-rail__btn"
                  data-cursor-magnetic="true"
                  onClick={() => scrollToTarget(`#${item.id}`, item.id === 'hero' ? 0 : -16)}
                >
                  <span className="scroll-chapter-rail__dot" aria-hidden="true" />
                  <span className="scroll-chapter-rail__label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
