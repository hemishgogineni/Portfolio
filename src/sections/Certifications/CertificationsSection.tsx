import { useRef } from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassPanel } from '../../components/LiquidGlass';

export function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="certifications-heading"
    >
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div style={{ marginBottom: 'clamp(2.25rem, 4.5vh, 3.25rem)' }}>
          <p className="section-eyebrow" data-reveal data-build-node="text">
            <span className="section-eyebrow__index">06</span>
            <span className="section-eyebrow__rule" />
            <span>Certifications</span>
          </p>
          <h2
            id="certifications-heading"
            className="section-heading section-heading--silver"
            data-reveal
            data-build-node="text"
          >
            Verified foundations &amp; credentials.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(1rem, 2vw, 1.5rem)',
          }}
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <div key={cert.id} data-reveal data-build-node="card">
              <LiquidGlassPanel
                elevation="subtle"
                style={{
                  borderRadius: 'var(--radius-md)',
                  padding: 'clamp(1.4rem, 2.5vw, 1.9rem)',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--metallic-silver)',
                    }}
                  >
                    <Award size={14} />
                    {cert.issuer}
                  </span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3
                  style={{
                    marginTop: '1rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 500,
                    lineHeight: 1.3,
                    color: 'var(--text-primary)',
                  }}
                >
                  {cert.title}
                </h3>

                <p
                  style={{
                    marginTop: '0.45rem',
                    fontSize: '0.78rem',
                    letterSpacing: '0.04em',
                    color: 'var(--metallic-silver)',
                  }}
                >
                  {cert.domain}
                </p>

                <p
                  style={{
                    marginTop: '0.85rem',
                    fontSize: 'var(--text-sm)',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {cert.description}
                </p>
              </LiquidGlassPanel>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
