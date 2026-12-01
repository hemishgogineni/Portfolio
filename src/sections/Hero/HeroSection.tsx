import { type MouseEvent, type TouchEvent } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { scrollState, scrollToTarget } from '../../animations/scrollStore';
import { LiquidGlassButton, LiquidGlassPanel } from '../../components/LiquidGlass';
import { SocialLinksBar } from '../../components/SocialLinksBar';
import { HeroIntroOverlay, useIntroPhase } from '../../components/ParticleIntro/HeroIntroOverlay';
import { triggerDispersionPulse } from '../../components/ParticleIntro/introStore';
import './HeroSection.css';

const HERO_FOCUS_TRACKS = [
  {
    index: '01',
    tag: 'APPLIED AI & FINTECH',
    title: 'Intelligent Expense Categorization',
    detail: 'React, Vite, FastAPI & ML transaction analytics pipeline.',
    target: '#projects',
  },
  {
    index: '02',
    tag: 'SPATIAL & PRIVACY AI',
    title: 'Federated Spatial Computing',
    detail: 'Decentralized FedAvg learning for Apple Vision Pro & XR edge devices.',
    target: '#research',
  },
  {
    index: '03',
    tag: 'ENDURANCE & URBAN ML',
    title: 'Traffic AI & 15,180-Lap Analytics',
    detail: 'Decision Tree traffic optimization and Backyard Ultra dropout modeling.',
    target: '#projects',
  },
];

export function HeroSection() {
  const { settled } = useIntroPhase();

  const handleHeroCanvasClick = (e: MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, [role="button"]')) {
      return;
    }
    const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
    const ndcY = -((e.clientY / window.innerHeight) * 2 - 1);
    triggerDispersionPulse(ndcX, ndcY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    scrollState.pointerX = (touch.clientX / window.innerWidth) * 2 - 1;
    scrollState.pointerY = -((touch.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="hero-section"
      data-cursor-label={settled ? 'PULSE' : undefined}
      onClick={handleHeroCanvasClick}
      onTouchMove={handleTouchMove}
    >
      <div className="hero-stage-scrim" aria-hidden="true" />
      <HeroIntroOverlay />

      <div className="section-container" style={{ position: 'relative', zIndex: 8 }}>
        {/* Monumental Architectural Header */}
        <div className="hero-display-header">
          <p className="hero-outlined-name" data-build-node="text" aria-hidden="true">
            PORTFOLIO
          </p>
          <h1 className="hero-name-lockup" data-build-node="text" aria-label={PROFILE.name}>
            <span className="hero-name-badge">{PROFILE.firstName}</span>
            <span className="hero-name-surname">{PROFILE.lastName}</span>
          </h1>
        </div>

        {/* Studio Multi-Column Split */}
        <div className="hero-studio-grid">
          <div>
            <div className="hero-role-pill" data-build-node="box">
              <span className="hero-role-dot" aria-hidden="true" />
              <span>{PROFILE.subtitle}</span>
            </div>

            <p className="hero-tagline" data-build-node="text">
              "{PROFILE.tagline}"
            </p>

            <p className="hero-description" data-build-node="text">
              {PROFILE.heroDescription}
            </p>

            <div
              data-build-node="box"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.85rem',
                marginTop: '1.65rem',
              }}
            >
              <LiquidGlassButton
                variant="primary"
                size="lg"
                cursorLabel="EXPLORE"
                onClick={() => scrollToTarget('#projects', -16)}
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={16} strokeWidth={1.75} />
              </LiquidGlassButton>

              <LiquidGlassButton
                variant="ghost"
                size="lg"
                cursorLabel="JOURNEY"
                onClick={() => scrollToTarget('#about', -16)}
              >
                <span>Discover My Journey</span>
              </LiquidGlassButton>
            </div>

            <div data-build-node="box" style={{ marginTop: '1.25rem' }}>
              <SocialLinksBar socials={PROFILE.socials} compact />
            </div>

            {/* Factual Identity Anchors */}
            <div className="hero-anchors-row" data-build-node="box">
              <div>
                <p className="hero-anchor-title">{PROFILE.education.institution}</p>
                <p className="hero-anchor-sub">{PROFILE.education.degree}</p>
              </div>
              <div>
                <p className="hero-anchor-title">L&amp;T EduTech</p>
                <p className="hero-anchor-sub">Summer Internship · FinTech AI</p>
              </div>
              <div>
                <p className="hero-anchor-title">{PROFILE.education.location}</p>
                <p className="hero-anchor-sub">AI · Spatial Computing · Systems</p>
              </div>
            </div>
          </div>

          {/* Right Liquid Glass Focus Architecture Stack */}
          <div data-build-node="card">
            <LiquidGlassPanel
              elevation="elevated"
              style={{
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(1.25rem, 2.4vw, 1.85rem)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '0.85rem',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--metallic-silver)',
                  }}
                >
                  Active Domains · 01—03
                </span>
                <span
                  style={{
                    fontSize: '0.66rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  Click space to pulse 3D
                </span>
              </div>

              <div style={{ marginTop: '0.9rem', display: 'grid', gap: '0.75rem' }}>
                {HERO_FOCUS_TRACKS.map((track) => (
                  <button
                    key={track.index}
                    type="button"
                    onClick={() => scrollToTarget(track.target, -16)}
                    data-cursor-label="JUMP"
                    style={{
                      textAlign: 'left',
                      width: '100%',
                      padding: '0.95rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 255, 255, 0.035)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'background 0.25s ease, border-color 0.25s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: '0.64rem',
                          letterSpacing: '0.18em',
                          color: 'var(--metallic-silver)',
                        }}
                      >
                        {track.index} // {track.tag}
                      </span>
                      <ArrowUpRight size={13} color="#A1A1AA" />
                    </div>
                    <h2
                      style={{
                        marginTop: '0.4rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.02rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {track.title}
                    </h2>
                    <p
                      style={{
                        marginTop: '0.28rem',
                        fontSize: '0.8rem',
                        lineHeight: 1.5,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {track.detail}
                    </p>
                  </button>
                ))}
              </div>
            </LiquidGlassPanel>
          </div>
        </div>

        <div
          style={{
            marginTop: 'clamp(1.75rem, 3.5vh, 2.5rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToTarget('#about', -16)}
            className="hero-scroll-cue"
            data-cursor-label="SCROLL"
          >
            <span className="hero-scroll-line" aria-hidden="true">
              <span className="hero-scroll-pulse" />
            </span>
            <span>Scroll to explore</span>
          </button>
        </div>
      </div>
    </section>
  );
}
