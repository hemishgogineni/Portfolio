import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useJellyVelocity } from '../../hooks/useJellyVelocity';
import { useGlassPointer } from '../LiquidGlass/useGlassPointer';
import { ProjectMotif } from './ProjectMotif';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, featured = false, onInspect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const motifWrapRef = useRef<HTMLDivElement>(null);
  const { isTouchDevice, prefersReducedMotion } = useDeviceCapabilities();
  const pointer = useGlassPointer(cardRef, false);

  useJellyVelocity(motifWrapRef, featured ? 0.85 : 0.7, prefersReducedMotion);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointer.onPointerMove(e);
    if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    pointer.onPointerLeave();
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onInspect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(project);
        }
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor-label="INSPECT"
      className="lg-surface"
      style={{
        borderRadius: 'var(--radius-md)',
        padding: featured ? 'clamp(1.5rem, 3vw, 2.25rem)' : 'clamp(1.35rem, 2.5vw, 1.85rem)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition:
          'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, box-shadow 0.4s ease',
      }}
    >
      <span className="lg-refraction-sheen" aria-hidden="true" />
      <div
        className="lg-surface__content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          gap: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            PROJECT {project.index} · {project.category}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '2rem',
              height: '2rem',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'var(--metallic-silver)',
            }}
          >
            <ArrowUpRight size={14} />
          </span>
        </div>

        <div ref={motifWrapRef} className="jelly-surface">
          <ProjectMotif motif={project.visualMotif} />
        </div>

        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: featured ? 'clamp(1.25rem, 1.5vw, 1.6rem)' : 'clamp(1.1rem, 1.25vw, 1.32rem)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
              color: 'var(--text-primary)',
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              marginTop: '0.75rem',
              fontSize: 'var(--text-sm)',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
            }}
          >
            {project.summary}
          </p>

          {project.datasetOrAlgorithm && (
            <p
              style={{
                marginTop: '0.8rem',
                fontFamily: 'var(--font-editorial)',
                fontSize: '0.76rem',
                letterSpacing: '0.04em',
                color: 'var(--metallic-silver)',
              }}
            >
              {project.datasetOrAlgorithm}
            </p>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.45rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {project.stack.map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: '0.72rem',
                padding: '0.26rem 0.65rem',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(255, 255, 255, 0.045)',
                border: '1px solid rgba(255, 255, 255, 0.09)',
                color: 'var(--metallic-silver)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
