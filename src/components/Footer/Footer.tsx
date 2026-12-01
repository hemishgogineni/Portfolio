import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { NAV_SECTIONS } from '../../hooks/useActiveSection';
import { scrollToTarget } from '../../animations/scrollStore';
import { LiquidGlassIconButton } from '../LiquidGlass';

export function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 'var(--z-content)',
        paddingBottom: 'clamp(2.5rem, 6vh, 4rem)',
      }}
    >
      <div className="section-container">
        <div className="silver-divider" />

        <div
          data-build-node="box"
          style={{
            marginTop: '2.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.92rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
              }}
            >
              {PROFILE.name}
            </p>
            <p
              style={{
                marginTop: '0.35rem',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
              }}
            >
              {PROFILE.education.location} · Technology should disappear into experience.
            </p>
          </div>

          <nav aria-label="Footer navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem' }}>
            {NAV_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToTarget(`#${sec.id}`, sec.id === 'hero' ? 0 : -16)}
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  transition: 'color 0.2s ease',
                }}
              >
                {sec.label}
              </button>
            ))}
          </nav>

          <LiquidGlassIconButton
            label="Return to top"
            size="sm"
            cursorLabel="TOP"
            onClick={() => scrollToTarget('#hero', 0)}
          >
            <ArrowUp size={15} />
          </LiquidGlassIconButton>
        </div>
      </div>
    </footer>
  );
}
