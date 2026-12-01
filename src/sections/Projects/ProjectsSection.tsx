import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { LiquidGlassButton, LiquidGlassModal, LiquidGlassPanel } from '../../components/LiquidGlass';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { ProjectMotif } from '../../components/ProjectCard/ProjectMotif';

type ProjectFilter = 'All Systems (5)' | 'AI & ML' | 'Systems & Algorithms' | 'Data & Research';

const FILTER_OPTIONS: ProjectFilter[] = [
  'All Systems (5)',
  'AI & ML',
  'Systems & Algorithms',
  'Data & Research',
];

type FlagshipTab = 'overview' | 'capabilities' | 'stack';

function matchesFilter(project: ProjectItem, filter: ProjectFilter): boolean {
  if (filter === 'All Systems (5)') return true;
  if (filter === 'AI & ML') {
    return (
      project.id === 'intelligent-expense-categorization' ||
      project.id === 'smarter-cities-smoother-traffic'
    );
  }
  if (filter === 'Systems & Algorithms') {
    return project.id === 'campus-navigation-system';
  }
  return (
    project.id === 'backyard-ultra-endurance-analytics' ||
    project.id === 'federated-learning-spatial-computing'
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  useSectionReveal(sectionRef, prefersReducedMotion);

  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Systems (5)');
  const [flagshipTab, setFlagshipTab] = useState<FlagshipTab>('overview');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [linkNote, setLinkNote] = useState<string | null>(null);

  const flagship = PROJECTS[0];
  const matrixProjects = PROJECTS.slice(1).filter((p) => matchesFilter(p, activeFilter));

  const handleLinkAction = (label: string, url: string) => {
    if (url.trim().length > 0) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setLinkNote(`${label} placeholder — add URL in src/data/projects.ts when ready.`);
  };

  return (
    <section id="projects" ref={sectionRef} className="section-block" aria-labelledby="projects-heading">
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
              <span className="section-eyebrow__index">02</span>
              <span className="section-eyebrow__rule" />
              <span>Projects</span>
            </p>
            <h2
              id="projects-heading"
              className="section-heading section-heading--silver"
              data-reveal
              data-build-node="text"
            >
              Selected systems &amp; applied research.
            </h2>
          </div>

          <p
            className="section-lead"
            data-reveal
            data-build-node="text"
            style={{ marginTop: 0, maxWidth: '30rem', fontSize: 'var(--text-base)' }}
          >
            Engineering work spanning machine learning inference, adaptive simulation, algorithmic graphs, endurance data analytics, and federated spatial computing.
          </p>
        </div>

        {/* Flagship Architecture Showcase (Project 01 with Interactive Layer Switcher) */}
        <div data-reveal data-build-node="card" style={{ marginBottom: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
          <LiquidGlassPanel
            elevation="elevated"
            style={{
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(1.5rem, 3.2vw, 2.4rem)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                gap: 'clamp(1.5rem, 3vw, 2.5rem)',
                alignItems: 'center',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--metallic-silver)',
                  }}
                >
                  FLAGSHIP SYSTEM · PROJECT {flagship.index} · {flagship.category}
                </span>

                <h3
                  style={{
                    marginTop: '0.65rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.4rem, 1.15rem + 1.2vw, 2rem)',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {flagship.title}
                </h3>

                {/* Interactive Layer Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Flagship project layers"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginTop: '1.15rem',
                  }}
                >
                  {([
                    ['overview', '01 · Overview'],
                    ['capabilities', '02 · Capabilities'],
                    ['stack', '03 · Stack'],
                  ] as const).map(([key, label]) => {
                    const active = flagshipTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFlagshipTab(key)}
                        className={`lg-surface lg-btn lg-btn--sm ${active ? 'lg-btn--primary' : 'lg-btn--ghost'}`}
                        style={{ color: active ? '#FFFFFF' : 'var(--text-secondary)' }}
                      >
                        <span className="lg-surface__content">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ marginTop: '1.15rem', minHeight: '96px' }}>
                  {flagshipTab === 'overview' && (
                    <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                      {flagship.extendedDescription}
                    </p>
                  )}
                  {flagshipTab === 'capabilities' && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: '0.5rem',
                      }}
                    >
                      {flagship.highlights.map((item) => (
                        <div
                          key={item}
                          style={{
                            padding: '0.55rem 0.8rem',
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            fontSize: '0.8rem',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                  {flagshipTab === 'stack' && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {flagship.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontSize: '0.78rem',
                            padding: '0.35rem 0.85rem',
                            borderRadius: 'var(--radius-pill)',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            color: 'var(--metallic-silver)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <LiquidGlassButton
                    variant="ghost"
                    size="sm"
                    cursorLabel="INSPECT"
                    onClick={() => {
                      setLinkNote(null);
                      setSelectedProject(flagship);
                    }}
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight size={14} />
                  </LiquidGlassButton>
                </div>
              </div>

              <ProjectMotif motif={flagship.visualMotif} />
            </div>
          </LiquidGlassPanel>
        </div>

        {/* Systems Matrix Header & Category Filter */}
        <div
          data-reveal
          data-build-node="box"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--metallic-silver)',
              }}
            >
              ENGINEERING INDEX
            </p>
            <h3
              style={{
                marginTop: '0.35rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-xl)',
                fontWeight: 500,
                color: 'var(--text-primary)',
              }}
            >
              The Systems Matrix
            </h3>
          </div>

          <div role="tablist" aria-label="Filter projects" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {FILTER_OPTIONS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`lg-surface lg-btn lg-btn--sm ${active ? 'lg-btn--primary' : 'lg-btn--ghost'}`}
                  style={{ color: active ? '#FFFFFF' : 'var(--text-secondary)' }}
                >
                  <span className="lg-surface__content">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Matrix Grid (Projects 02–05 or filtered subset) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(1.15rem, 2vw, 1.65rem)',
          }}
        >
          {(activeFilter === 'All Systems (5)' ? PROJECTS.slice(1) : matrixProjects).map((project) => (
            <div key={project.id} data-reveal data-build-node="card">
              <ProjectCard
                project={project}
                onInspect={(p) => {
                  setLinkNote(null);
                  setSelectedProject(p);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Inspector Modal */}
      <LiquidGlassModal
        open={selectedProject !== null}
        onClose={() => {
          setSelectedProject(null);
          setLinkNote(null);
        }}
        title={selectedProject ? `PROJECT ${selectedProject.index} · ${selectedProject.title}` : undefined}
      >
        {selectedProject && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <ProjectMotif motif={selectedProject.visualMotif} />

            <div>
              <span
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--metallic-silver)',
                }}
              >
                {selectedProject.category}
              </span>
              <p
                style={{
                  marginTop: '0.75rem',
                  fontSize: 'var(--text-base)',
                  lineHeight: 1.72,
                  color: 'var(--text-primary)',
                }}
              >
                {selectedProject.extendedDescription}
              </p>
              {selectedProject.datasetOrAlgorithm && (
                <p
                  style={{
                    marginTop: '0.75rem',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--metallic-silver)',
                  }}
                >
                  Scope: {selectedProject.datasetOrAlgorithm}
                </p>
              )}
            </div>

            <div>
              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.75rem',
                }}
              >
                Capabilities &amp; Focus Areas
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '0.65rem',
                }}
              >
                {selectedProject.highlights.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: '0.7rem 0.9rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255,255,255,0.035)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.65rem',
                }}
              >
                Technology Stack
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.76rem',
                      padding: '0.32rem 0.8rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: 'var(--metallic-silver)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <LiquidGlassButton
                variant="primary"
                size="sm"
                cursorLabel="REPO"
                onClick={() => handleLinkAction('Repository', selectedProject.repositoryUrl)}
              >
                <span>{selectedProject.repositoryUrl ? 'View Repository' : 'Repository (Placeholder)'}</span>
                <ArrowUpRight size={14} />
              </LiquidGlassButton>

              <LiquidGlassButton
                variant="ghost"
                size="sm"
                cursorLabel="DEMO"
                onClick={() => handleLinkAction('Live Demo', selectedProject.demoUrl)}
              >
                <span>{selectedProject.demoUrl ? 'Open Overview' : 'Overview (Placeholder)'}</span>
                <ArrowUpRight size={14} />
              </LiquidGlassButton>
            </div>

            {linkNote && (
              <p style={{ fontSize: '0.78rem', color: 'var(--metallic-silver)' }}>{linkNote}</p>
            )}
          </div>
        )}
      </LiquidGlassModal>
    </section>
  );
}
