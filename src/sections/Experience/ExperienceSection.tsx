import { useRef } from 'react';
import { EXPERIENCE } from '../../data/experience';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { InteractiveTimeline } from '../../components/Timeline/InteractiveTimeline';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        <div className="silver-divider" style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }} />

        <div style={{ marginBottom: 'clamp(2.5rem, 5vh, 3.5rem)' }}>
          <p className="section-eyebrow" data-reveal data-build-node="text">
            <span className="section-eyebrow__index">03</span>
            <span className="section-eyebrow__rule" />
            <span>Experience</span>
          </p>
          <h2 id="experience-heading" className="section-heading section-heading--silver" data-reveal data-build-node="text">
            Applied engineering &amp; craft.
          </h2>
          <p className="section-lead" data-reveal data-build-node="text">
            Select any milestone along the timeline to inspect technical focus, deliverables, and stack architecture.
          </p>
        </div>

        <div data-reveal data-build-node="card">
          <InteractiveTimeline entries={EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
