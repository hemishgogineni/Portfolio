import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import orbitalBackdropImg from '../../assets/photography/personal-orbital.jpg';
import { RESEARCH_INTERESTS, type ResearchTopic } from '../../data/research';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassPanel } from '../../components/LiquidGlass';

export function ResearchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  const [activeTopic, setActiveTopic] = useState<ResearchTopic>(RESEARCH_INTERESTS[2]);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="research-heading"
    >
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'end',
            marginBottom: 'clamp(2.5rem, 5vh, 3.5rem)',
          }}
        >
          <div>
            <p className="section-eyebrow" data-reveal data-build-node="text">
              <span className="section-eyebrow__index">04</span>
              <span className="section-eyebrow__rule" />
              <span>Research Interests</span>
            </p>
            <h2 id="research-heading" className="section-heading section-heading--silver" data-reveal data-build-node="text">
              Privacy-preserving spatial intelligence.
            </h2>
            <p className="section-lead" data-reveal data-build-node="text">
              Exploring how distributed learning architectures, FedAvg, and edge computation enable adaptive intelligence across spatial computing and XR environments without sacrificing user privacy.
            </p>
          </div>

          <div data-reveal data-build-node="card">
            <LiquidGlassPanel
              elevation="elevated"
              style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 'var(--radius-md)',
                padding: 'clamp(1.35rem, 2.5vw, 1.85rem)',
              }}
            >
              {/* Subtle Cosmic Photographic Atmosphere */}
              <img
                src={orbitalBackdropImg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.22,
                  filter: 'grayscale(0.7) contrast(1.15)',
                  pointerEvents: 'none',
                  maskImage: 'radial-gradient(circle at 80% 35%, black 15%, transparent 82%)',
                  WebkitMaskImage: 'radial-gradient(circle at 80% 35%, black 15%, transparent 82%)',
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopic.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  style={{ position: 'relative', zIndex: 2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-editorial)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        color: 'var(--metallic-silver)',
                      }}
                    >
                      Active Focus · {activeTopic.code}
                    </span>
                  </div>
                  <h3
                    style={{
                      marginTop: '0.6rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-xl)',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {activeTopic.title}
                  </h3>
                  <p
                    style={{
                      marginTop: '0.55rem',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 1.65,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {activeTopic.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem' }}>
                    {activeTopic.pillars.map((pillar) => (
                      <span
                        key={pillar}
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.26rem 0.7rem',
                          borderRadius: 'var(--radius-pill)',
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          color: 'var(--metallic-silver)',
                        }}
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </LiquidGlassPanel>
          </div>
        </div>

        {/* 8 Interactive Research Domain Cells */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 245px), 1fr))',
            gap: '1rem',
          }}
        >
          {RESEARCH_INTERESTS.map((topic) => {
            const isSelected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                data-reveal
                data-build-node="card"
                data-cursor-label="FOCUS"
                onClick={() => setActiveTopic(topic)}
                className={`lg-surface ${isSelected ? 'lg-surface--elevated' : 'lg-surface--subtle'}`}
                style={{
                  textAlign: 'left',
                  padding: '1.35rem',
                  borderRadius: 'var(--radius-md)',
                  borderColor: isSelected ? 'rgba(255,255,255,0.28)' : undefined,
                  transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
                }}
              >
                <div className="lg-surface__content">
                  <span
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.2em',
                      color: isSelected ? 'var(--highlight)' : 'var(--text-muted)',
                    }}
                  >
                    {topic.code}
                  </span>
                  <h3
                    style={{
                      marginTop: '0.55rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-base)',
                      fontWeight: 500,
                      color: isSelected ? 'var(--highlight)' : 'var(--text-primary)',
                    }}
                  >
                    {topic.title}
                  </h3>
                  <p
                    style={{
                      marginTop: '0.45rem',
                      fontSize: '0.82rem',
                      lineHeight: 1.55,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {topic.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
