import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import type { ExperienceEntry } from '../../data/experience';
import { LiquidGlassPanel } from '../LiquidGlass';

interface InteractiveTimelineProps {
  entries: ExperienceEntry[];
}

export function InteractiveTimeline({ entries }: InteractiveTimelineProps) {
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '');
  const selected = entries.find((item) => item.id === selectedId) ?? entries[0];

  const getIcon = (type: ExperienceEntry['type']) => {
    if (type === 'Internship') return <Briefcase size={15} />;
    if (type === 'Education') return <GraduationCap size={15} />;
    return <Layers size={15} />;
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: 'clamp(1.5rem, 3vw, 2.75rem)',
        alignItems: 'start',
      }}
    >
      {/* Left Interactive Spine */}
      <div style={{ position: 'relative', paddingLeft: '1.75rem' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '0.45rem',
            top: '0.5rem',
            bottom: '0.5rem',
            width: '1px',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(199,201,206,0.18) 65%, transparent 100%)',
          }}
        />

        <div style={{ display: 'grid', gap: '1rem' }}>
          {entries.map((entry, idx) => {
            const isSelected = entry.id === selected?.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedId(entry.id)}
                data-cursor-label="SELECT"
                className={`lg-surface ${isSelected ? 'lg-surface--elevated' : 'lg-surface--subtle'}`}
                style={{
                  position: 'relative',
                  width: '100%',
                  textAlign: 'left',
                  padding: '1.25rem 1.4rem',
                  borderRadius: 'var(--radius-md)',
                  borderColor: isSelected ? 'rgba(163, 28, 27, 0.62)' : undefined,
                }}
              >
                {/* Node Indicator */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-1.6rem',
                    top: '1.65rem',
                    width: isSelected ? '11px' : '9px',
                    height: isSelected ? '11px' : '9px',
                    borderRadius: '999px',
                    background: isSelected ? '#A31C1B' : '#9EC0AE',
                    boxShadow: isSelected
                      ? '0 0 18px rgba(163, 28, 27, 0.92), 0 0 6px #ffffff'
                      : '0 0 10px rgba(158, 192, 174, 0.45)',
                    border: '2px solid #06110C',
                    transition: 'all 0.3s ease',
                  }}
                />

                <div className="lg-surface__content">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontFamily: 'var(--font-editorial)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: isSelected ? 'var(--highlight)' : 'var(--metallic-silver)',
                      }}
                    >
                      {getIcon(entry.type)}
                      {entry.periodLabel}
                    </span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    style={{
                      marginTop: '0.55rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {entry.organization}
                  </h3>
                  <p
                    style={{
                      marginTop: '0.2rem',
                      fontSize: 'var(--text-sm)',
                      color: isSelected ? 'var(--metallic-silver)' : 'var(--text-secondary)',
                    }}
                  >
                    {entry.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Focused Liquid Glass Detail Stage */}
      {selected && (
        <LiquidGlassPanel
          elevation="elevated"
          style={{
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(1.5rem, 3vw, 2.4rem)',
            minHeight: '320px',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--metallic-silver)',
                }}
              >
                {selected.type}
                {selected.location ? ` · ${selected.location}` : ''}
              </span>

              <h3
                style={{
                  marginTop: '0.75rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-2xl)',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                }}
              >
                {selected.organization} — {selected.role}
              </h3>

              {selected.projectTitle && (
                <p
                  style={{
                    marginTop: '0.55rem',
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'var(--text-base)',
                    color: 'var(--highlight)',
                  }}
                >
                  Project: {selected.projectTitle}
                </p>
              )}

              <p
                style={{
                  marginTop: '1.1rem',
                  fontSize: 'var(--text-base)',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                }}
              >
                {selected.summary}
              </p>

              <div style={{ marginTop: '1.6rem' }}>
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
                  Key Capabilities
                </p>
                <ul
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: '0.6rem',
                    listStyle: 'none',
                  }}
                >
                  {selected.capabilities.map((cap) => (
                    <li
                      key={cap}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.55rem',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '999px',
                          background: 'var(--metallic-silver)',
                          flexShrink: 0,
                        }}
                      />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginTop: '1.65rem',
                  paddingTop: '1.15rem',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.74rem',
                      padding: '0.32rem 0.78rem',
                      borderRadius: 'var(--radius-pill)',
                      background: 'rgba(255,255,255,0.055)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--metallic-silver)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </LiquidGlassPanel>
      )}
    </div>
  );
}
