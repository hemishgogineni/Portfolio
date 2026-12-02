import type { ProjectItem } from '../../data/projects';

interface ProjectMotifProps {
  motif: ProjectItem['visualMotif'];
}

export function ProjectMotif({ motif }: ProjectMotifProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: '140px',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        background:
          'linear-gradient(145deg, rgba(23,23,23,0.92) 0%, rgba(6,17,12,0.96) 100%)',
        border: '1px solid rgba(158,192,174,0.22)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 360 140"
        fill="none"
        style={{ width: '100%', height: '100%', opacity: 0.9 }}
      >
        <defs>
          <linearGradient id={`silver-${motif}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9ec0ae" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f5f4f0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a31c1b" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {motif === 'finance-lattice' && (
          <g stroke={`url(#silver-${motif})`} strokeWidth="1">
            {[28, 56, 84, 112].map((y) => (
              <line key={y} x1="20" y1={y} x2="340" y2={y} strokeOpacity="0.22" />
            ))}
            <polyline
              points="24,104 78,86 122,94 172,56 226,64 274,32 336,42"
              strokeWidth="1.6"
              stroke="#f5f5f7"
            />
            {[
              [78, 86],
              [172, 56],
              [274, 32],
              [336, 42],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="3.5" fill="#ffffff" />
                <circle cx={cx} cy={cy} r="9" stroke="#c7c9ce" strokeOpacity="0.35" />
              </g>
            ))}
          </g>
        )}

        {motif === 'traffic-grid' && (
          <g stroke={`url(#silver-${motif})`} strokeWidth="1.1">
            <line x1="180" y1="12" x2="180" y2="128" strokeOpacity="0.35" />
            <line x1="24" y1="70" x2="336" y2="70" strokeOpacity="0.35" />
            <rect x="148" y="38" width="64" height="64" rx="10" strokeOpacity="0.55" />
            <circle cx="180" cy="70" r="14" stroke="#ffffff" strokeOpacity="0.7" />
            <rect x="76" y="65" width="18" height="10" rx="2" fill="#c7c9ce" fillOpacity="0.55" />
            <rect x="242" y="65" width="22" height="10" rx="2" fill="#ffffff" fillOpacity="0.85" />
            <rect x="175" y="18" width="10" height="14" rx="2" fill="#c7c9ce" fillOpacity="0.45" />
            <rect x="175" y="108" width="10" height="14" rx="2" fill="#c7c9ce" fillOpacity="0.45" />
          </g>
        )}

        {motif === 'endurance-telemetry' && (
          <g stroke={`url(#silver-${motif})`} strokeWidth="1.2">
            <path
              d="M20 105 C65 102, 85 52, 130 58 C170 64, 195 34, 240 42 C280 50, 305 88, 342 96"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <path
              d="M20 116 C80 112, 120 84, 180 82 C240 80, 290 108, 342 114"
              strokeDasharray="4 4"
              strokeOpacity="0.45"
            />
            {[44, 88, 132, 176, 220, 264, 308].map((x, idx) => (
              <line
                key={x}
                x1={x}
                y1={124}
                x2={x}
                y2={124 - ((idx * 13) % 34 + 14)}
                strokeOpacity="0.4"
              />
            ))}
          </g>
        )}

        {motif === 'graph-routing' && (
          <g stroke={`url(#silver-${motif})`} strokeWidth="1.15">
            <line x1="56" y1="96" x2="128" y2="42" strokeOpacity="0.3" />
            <line x1="128" y1="42" x2="220" y2="46" stroke="#ffffff" strokeWidth="1.6" />
            <line x1="56" y1="96" x2="148" y2="102" stroke="#ffffff" strokeWidth="1.6" />
            <line x1="148" y1="102" x2="220" y2="46" stroke="#ffffff" strokeWidth="1.6" />
            <line x1="220" y1="46" x2="306" y2="86" stroke="#ffffff" strokeWidth="1.6" />
            <line x1="148" y1="102" x2="306" y2="86" strokeOpacity="0.25" />
            {[
              [56, 96, true],
              [128, 42, false],
              [148, 102, true],
              [220, 46, true],
              [306, 86, true],
            ].map(([cx, cy, active], i) => (
              <circle
                key={i}
                cx={cx as number}
                cy={cy as number}
                r={active ? 5 : 3.5}
                fill={active ? '#ffffff' : '#696970'}
              />
            ))}
          </g>
        )}

        {motif === 'federated-spatial' && (
          <g stroke={`url(#silver-${motif})`} strokeWidth="1.1">
            <circle cx="180" cy="70" r="44" strokeDasharray="3 5" strokeOpacity="0.45" />
            <circle cx="180" cy="70" r="24" strokeOpacity="0.65" />
            <circle cx="180" cy="70" r="6" fill="#ffffff" />
            {[
              [94, 34],
              [266, 34],
              [82, 104],
              [278, 104],
              [180, 18],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="180" y1="70" x2={x} y2={y} strokeOpacity="0.45" />
                <circle cx={x} cy={y} r="4" fill="#c7c9ce" />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
