import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, useActiveSection } from '../../hooks/useActiveSection';
import { scrollState, scrollToTarget } from '../../animations/scrollStore';
import { useGlassPointer } from '../LiquidGlass/useGlassPointer';
import { LiquidGlassIconButton } from '../LiquidGlass/LiquidGlassIconButton';
import './Navigation.css';

export function LiquidGlassNavigation() {
  const activeSection = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pillRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pointer = useGlassPointer(pillRef, false);

  const navBuilt = true;

  const activeLabel =
    NAV_SECTIONS.find((item) => item.id === activeSection)?.label ?? 'Home';

  useEffect(() => {
    let rafId = 0;
    const syncBar = () => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${scrollState.progress.toFixed(4)})`;
      }
      rafId = window.requestAnimationFrame(syncBar);
    };
    rafId = window.requestAnimationFrame(syncBar);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    scrollToTarget(`#${id}`, id === 'hero' ? 0 : -16);
  };

  return (
    <>
      {/* Desktop Floating Liquid Glass Pill */}
      <motion.div
        className="nav-desktop-wrap"
        initial={false}
        animate={navBuilt ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.2, y: -10, scale: 0.96 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          ref={pillRef}
          aria-label="Primary navigation"
          className="lg-surface lg-surface--elevated nav-pill"
          onPointerMove={pointer.onPointerMove}
          onPointerLeave={pointer.onPointerLeave}
        >
          <button
            type="button"
            className="nav-monogram"
            aria-label="Scroll to top"
            data-cursor-magnetic="true"
            data-cursor-label="TOP"
            onClick={() => handleNavigate('hero')}
          >
            HG
          </button>

          <ul className="nav-links">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-link-btn ${isActive ? 'nav-link-btn--active' : ''}`}
                    data-cursor-magnetic="true"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="nav-progress-track" aria-hidden="true">
            <div ref={progressBarRef} className="nav-progress-bar" style={{ transform: 'scaleX(0)' }} />
          </div>
        </nav>
      </motion.div>

      {/* Mobile Floating Glass Pill + Drawer Toggle */}
      <motion.div
        className="nav-mobile-wrap"
        initial={false}
        animate={navBuilt ? { opacity: 1, y: 0 } : { opacity: 0.25, y: -8 }}
        transition={{ duration: 0.45 }}
      >
        <button
          type="button"
          className="lg-surface lg-surface--elevated nav-mobile-pill"
          onClick={() => handleNavigate('hero')}
          aria-label="Hemish Gogineni — scroll to top"
        >
          <span className="nav-monogram" style={{ marginRight: 0 }}>
            HG
          </span>
          <span
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '0.76rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
            }}
          >
            {activeLabel}
          </span>
        </button>

        <div className="nav-mobile-toggle">
          <LiquidGlassIconButton
            label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            magnetic={false}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </LiquidGlassIconButton>
        </div>
      </motion.div>

      {/* Mobile Glass Drawer Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="nav-mobile-drawer-backdrop"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="lg-surface lg-surface--elevated nav-mobile-drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lg-surface__content">
                <p
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    padding: '0.35rem 1rem 0.75rem',
                  }}
                >
                  Spatial Navigation
                </p>
                <ul className="nav-mobile-list">
                  {NAV_SECTIONS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleNavigate(item.id)}
                          className={`nav-mobile-item ${isActive ? 'nav-mobile-item--active' : ''}`}
                        >
                          <span>{item.label}</span>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              color: isActive ? 'var(--metallic-silver)' : 'var(--text-muted)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            0{idx + 1}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
