import { ArrowDown, ArrowRight, Compass, Cpu, Layers } from 'lucide-react';
import hemishCutoutImg from '../../assets/hemish-cutout.png';
import { PROFILE } from '../../data/profile';
import { scrollToTarget } from '../../animations/scrollStore';
import { LiquidGlassButton } from '../../components/LiquidGlass';
import { SocialLinksBar } from '../../components/SocialLinksBar';
import { HeroIntroOverlay } from '../../components/ParticleIntro/HeroIntroOverlay';
import './HeroSection.css';

const HERO_FOCUS_TRACKS = [
  {
    id: 'ai-fintech',
    title: 'Applied AI & FinTech',
    detail: 'ML expense analytics · FastAPI',
    target: '#projects',
    Icon: Cpu,
  },
  {
    id: 'spatial-ai',
    title: 'Spatial & Privacy AI',
    detail: 'Federated learning on Vision Pro',
    target: '#research',
    Icon: Layers,
  },
  {
    id: 'urban-endurance',
    title: 'Traffic & Endurance ML',
    detail: 'Decision trees & 15,180-lap models',
    target: '#projects',
    Icon: Compass,
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="hero-section"
    >
      <HeroIntroOverlay />

      <div className="section-container" style={{ position: 'relative', zIndex: 4 }}>
        <p className="hero-micro-nav" data-build-node="text">
          AI &amp; ML &nbsp;·&nbsp; SOFTWARE SYSTEMS &nbsp;·&nbsp; SPATIAL COMPUTING &nbsp;·&nbsp; DESIGN
        </p>

        <div className="hero-editorial-stage">
          {/* Towering Backdrop Typography Behind Subject Cutout */}
          <h1 className="hero-backdrop-display" data-build-node="text" aria-label={PROFILE.name}>
            {PROFILE.firstName} {PROFILE.lastName}
          </h1>

          {/* Triptych Foreground Stage */}
          <div className="hero-foreground-triptych">
            {/* Left Intro & Primary Coral CTA */}
            <div className="hero-triptych-left">
              <span className="hero-left-rule" aria-hidden="true" />
              <p className="hero-role-sub" data-build-node="text">
                {PROFILE.subtitle}
              </p>
              <p className="hero-tagline" data-build-node="text">
                “{PROFILE.tagline}”
              </p>
              <p className="hero-description" data-build-node="text">
                {PROFILE.heroDescription}
              </p>

              <div className="hero-actions-row" data-build-node="box">
                <LiquidGlassButton
                  variant="primary"
                  size="md"
                  onClick={() => scrollToTarget('#projects', -16)}
                >
                  <span>Explore Work</span>
                  <span className="hero-cta-badge" aria-hidden="true">
                    <ArrowRight size={12} strokeWidth={2.2} />
                  </span>
                </LiquidGlassButton>

                <LiquidGlassButton
                  variant="ghost"
                  size="md"
                  onClick={() => scrollToTarget('#about', -16)}
                >
                  <span>Discover Journey</span>
                </LiquidGlassButton>
              </div>
            </div>

            {/* Center Cutout Subject Layered in Front of Display Text */}
            <div className="hero-cutout-stage" data-build-node="box">
              <img
                src={hemishCutoutImg}
                alt="Hemish Gogineni portrait"
                className="hero-cutout-img"
                decoding="async"
              />
            </div>

            {/* Right Icon-Led Focus Domains */}
            <div className="hero-triptych-right" data-build-node="card">
              <div className="hero-domains-list">
                {HERO_FOCUS_TRACKS.map(({ id, title, detail, target, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className="hero-domain-btn"
                    onClick={() => scrollToTarget(target, -16)}
                  >
                    <span className="hero-domain-icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="hero-domain-title" style={{ display: 'block' }}>
                        {title}
                      </span>
                      <span className="hero-domain-sub" style={{ display: 'block' }}>
                        {detail}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-meta">
          <SocialLinksBar socials={PROFILE.socials} compact />

          <button
            type="button"
            onClick={() => scrollToTarget('#about', -16)}
            className="hero-scroll-cue"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={13} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  );
}
