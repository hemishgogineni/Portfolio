import { useRef } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import hemishPortrait from '../../assets/hemish-portrait.jpg';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useJellyVelocity } from '../../hooks/useJellyVelocity';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassPanel } from '../../components/LiquidGlass';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);
  useJellyVelocity(portraitRef, 0.75, prefersReducedMotion);

  return (
    <section id="about" ref={sectionRef} className="section-block" aria-labelledby="about-heading">
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2rem, 5vw, 4.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left Narrative Column */}
          <div>
            <p className="section-eyebrow" data-reveal data-build-node="text">
              <span className="section-eyebrow__index">01</span>
              <span className="section-eyebrow__rule" />
              <span>About</span>
            </p>

            <h2 id="about-heading" className="section-heading section-heading--silver" data-reveal data-build-node="text">
              Intelligence built with human restraint.
            </h2>

            <div
              data-reveal
              data-build-node="box"
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.85rem',
                marginTop: '1.65rem',
                padding: '0.65rem 1rem',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(23, 23, 23, 0.82)',
                border: '1px solid var(--border)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: 'var(--text-xs)',
                  letterSpacing: '0.04em',
                  color: 'var(--text-primary)',
                }}
              >
                <GraduationCap size={15} color="#A31C1B" />
                {PROFILE.education.degree} · {PROFILE.education.institution}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                }}
              >
                <MapPin size={13} />
                {PROFILE.education.location}
              </span>
            </div>

            <div style={{ marginTop: '1.85rem', display: 'grid', gap: '1.15rem' }}>
              {PROFILE.aboutParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  data-reveal
                  data-build-node="text"
                  style={{
                    fontSize: 'var(--text-base)',
                    lineHeight: 1.75,
                    color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                    maxWidth: '40rem',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Personal Pillars Matrix */}
            <div data-reveal data-build-node="card" style={{ marginTop: '2.25rem' }}>
              <LiquidGlassPanel
                elevation="subtle"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  padding: 'clamp(1.4rem, 2.8vw, 2rem)',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--metallic-silver)',
                  }}
                >
                  Beyond Engineering · Personal Pillars
                </p>

                <div
                  style={{
                    marginTop: '1.25rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '1rem 1.5rem',
                  }}
                >
                  {PROFILE.interests.map((interest, idx) => (
                    <div key={interest.title}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                        }}
                      >
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.94rem',
                            fontWeight: 500,
                            color: 'var(--text-primary)',
                          }}
                        >
                          {interest.title}
                        </h3>
                        <span
                          style={{
                            fontSize: '0.68rem',
                            color: 'var(--text-muted)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p
                        style={{
                          marginTop: '0.25rem',
                          fontSize: '0.82rem',
                          lineHeight: 1.55,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {interest.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </LiquidGlassPanel>
            </div>
          </div>

          {/* Right Campus Editorial Portrait */}
          <div data-reveal data-build-node="card">
            <div ref={portraitRef} className="jelly-surface">
              <LiquidGlassPanel
                elevation="elevated"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.85rem',
                }}
              >
                <div
                  className="about-portrait-frame"
                  style={{
                    position: 'relative',
                    aspectRatio: '3 / 4',
                    borderRadius: 'calc(var(--radius-lg) - 8px)',
                    overflow: 'hidden',
                    background: 'var(--surface)',
                  }}
                >
                  <img
                    src={hemishPortrait}
                    alt="Hemish Gogineni on campus in front of architectural glass"
                    loading="lazy"
                    decoding="async"
                    className="about-portrait-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, transparent 52%, rgba(6, 17, 12, 0.9) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: '1.25rem',
                      right: '1.25rem',
                      bottom: '1.15rem',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--metallic-silver)',
                        }}
                      >
                        {PROFILE.education.institution}
                      </p>
                      <p
                        style={{
                          marginTop: '0.25rem',
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.05rem',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {PROFILE.name}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--metallic-silver)',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {PROFILE.education.location}
                    </span>
                  </div>
                </div>
              </LiquidGlassPanel>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-portrait-img {
          filter: saturate(0.55) contrast(1.06) brightness(0.94);
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), filter 0.55s ease;
        }
        .about-portrait-frame:hover .about-portrait-img {
          transform: scale(1.03);
          filter: saturate(1) contrast(1.03) brightness(1);
        }
      `}</style>
    </section>
  );
}
