import { useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import campusCorridorImg from '../../assets/photography/campus-corridor.jpg';
import { PROFILE } from '../../data/profile';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassButton, LiquidGlassPanel } from '../../components/LiquidGlass';
import { SocialLinksBar } from '../../components/SocialLinksBar';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="contact-heading"
      style={{ paddingBottom: 'clamp(5rem, 10vh, 8rem)' }}
    >
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div data-reveal data-build-node="card">
          <LiquidGlassPanel
            elevation="elevated"
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(2.25rem, 5vw, 4.5rem)',
              textAlign: 'center',
            }}
          >
            {/* Atmospheric Architectural Backdrop */}
            <img
              src={campusCorridorImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.12,
                filter: 'grayscale(1) contrast(1.15)',
                pointerEvents: 'none',
                maskImage: 'radial-gradient(circle at 50% 45%, black 5%, transparent 78%)',
                WebkitMaskImage: 'radial-gradient(circle at 50% 45%, black 5%, transparent 78%)',
              }}
            />

            <div style={{ position: 'relative', zIndex: 2 }}>
              <p className="section-eyebrow" style={{ justifyContent: 'center' }} data-build-node="text">
                <span className="section-eyebrow__index">08</span>
                <span className="section-eyebrow__rule" />
                <span>Contact</span>
              </p>

              <h2
                id="contact-heading"
                className="section-heading section-heading--silver"
                data-build-node="text"
                style={{
                  marginInline: 'auto',
                  maxWidth: '16ch',
                  fontSize: 'clamp(2.2rem, 1.5rem + 3vw, 4rem)',
                }}
              >
                {PROFILE.contact.headline}
              </h2>

              <p
                data-build-node="text"
                style={{
                  marginTop: '1.35rem',
                  marginInline: 'auto',
                  maxWidth: '38rem',
                  fontSize: 'var(--text-lg)',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {PROFILE.contact.description}
              </p>

              <div
                data-build-node="box"
                style={{
                  marginTop: '2.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.85rem',
                }}
              >
                <LiquidGlassButton
                  href={`mailto:${PROFILE.contact.email}`}
                  variant="primary"
                  size="lg"
                  cursorLabel="EMAIL"
                >
                  <Mail size={16} strokeWidth={1.75} />
                  <span>{PROFILE.contact.email}</span>
                </LiquidGlassButton>

                <LiquidGlassButton
                  variant="ghost"
                  size="lg"
                  cursorLabel={copied ? 'COPIED' : 'COPY'}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Email Copied' : 'Copy Address'}</span>
                </LiquidGlassButton>
              </div>

              <div
                style={{
                  marginTop: '2.25rem',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <SocialLinksBar socials={PROFILE.socials} />
              </div>
            </div>
          </LiquidGlassPanel>
        </div>
      </div>
    </section>
  );
}
