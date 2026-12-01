import { useRef } from 'react';
import { SKILL_GROUPS } from '../../data/skills';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassPanel } from '../../components/LiquidGlass';

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  return (
    <section id="skills" ref={sectionRef} className="section-block" aria-labelledby="skills-heading">
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div style={{ marginBottom: 'clamp(2.5rem, 5vh, 3.5rem)' }}>
          <p className="section-eyebrow" data-reveal data-build-node="text">
            <span className="section-eyebrow__index">05</span>
            <span className="section-eyebrow__rule" />
            <span>Technical Skills</span>
          </p>
          <h2 id="skills-heading" className="section-heading section-heading--silver" data-reveal data-build-node="text">
            Core languages, frameworks &amp; tooling.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
            gap: 'clamp(1rem, 2vw, 1.5rem)',
          }}
        >
          {SKILL_GROUPS.map((group, idx) => (
            <div key={group.id} data-reveal data-build-node="card">
              <LiquidGlassPanel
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
                  <h3
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: 'var(--highlight)',
                    }}
                  >
                    {group.category}
                  </h3>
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

                <p
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '0.82rem',
                    lineHeight: 1.55,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {group.subtitle}
                </p>

                <div
                  style={{
                    marginTop: '1.35rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 450,
                        padding: '0.38rem 0.82rem',
                        borderRadius: 'var(--radius-pill)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.11)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </LiquidGlassPanel>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
