import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassButton } from '../../components/LiquidGlass';
import { PhotographyGallery } from '../../components/PhotographyGallery/PhotographyGallery';

export function PhotographySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  const instagram = PROFILE.socials.find((s) => s.id === 'instagram');

  return (
    <section
      id="photography"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="photography-heading"
    >
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: 'clamp(2.25rem, 4.5vh, 3.25rem)',
          }}
        >
          <div>
            <p className="section-eyebrow" data-reveal data-build-node="text">
              <span className="section-eyebrow__index">07</span>
              <span className="section-eyebrow__rule" />
              <span>Photography &amp; Interests</span>
            </p>
            <h2
              id="photography-heading"
              className="section-heading section-heading--silver"
              data-reveal
              data-build-node="text"
            >
              Light, stillness &amp; endurance.
            </h2>
          </div>

          <div data-reveal data-build-node="text" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.85rem', maxWidth: '30rem' }}>
            <p className="section-lead" style={{ marginTop: 0, fontSize: 'var(--text-base)' }}>
              Original frames captured across mountain ridgelines, campus symmetry, trail miles, and quiet moments. Hover any frame to reveal full color, or open the viewer to switch tones.
            </p>
            {instagram?.url && (
              <LiquidGlassButton
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="ghost"
                cursorLabel="INSTAGRAM"
              >
                <span>@hemish__clicks</span>
                <ArrowUpRight size={13} />
              </LiquidGlassButton>
            )}
          </div>
        </div>

        <div data-reveal data-build-node="card">
          <PhotographyGallery />
        </div>

        {/* Personal Interests Strip */}
        <div
          data-reveal
          style={{
            marginTop: '3.25rem',
            paddingTop: '1.75rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            Personal Pursuits
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {PROFILE.interests.map((item) => (
              <span
                key={item.title}
                style={{
                  fontSize: '0.78rem',
                  padding: '0.32rem 0.78rem',
                  borderRadius: 'var(--radius-pill)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  color: 'var(--metallic-silver)',
                }}
              >
                {item.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
