import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { SocialLink } from '../data/profile';
import { LiquidGlassButton, LiquidGlassTooltip } from './LiquidGlass';

function BrandGlyph({ id }: { id: SocialLink['id'] }) {
  if (id === 'github') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface SocialLinksBarProps {
  socials: SocialLink[];
  compact?: boolean;
}

export function SocialLinksBar({ socials, compact = false }: SocialLinksBarProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const showPlaceholderNotice = (social: SocialLink) => {
    setNotice(`${social.label} placeholder: edit url in src/data/profile.ts (${social.placeholderHandle})`);
    window.setTimeout(() => {
      setNotice((prev) =>
        prev?.startsWith(social.label) ? null : prev
      );
    }, 3600);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
        {socials.map((social) => {
          const hasUrl = Boolean(social.url && social.url.trim().length > 0);
          const content = (
            <>
              <BrandGlyph id={social.id} />
              <span>{social.label}</span>
              <ArrowUpRight size={13} strokeWidth={1.7} style={{ opacity: 0.65 }} />
            </>
          );

          if (hasUrl) {
            return (
              <LiquidGlassButton
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                size={compact ? 'sm' : 'md'}
                variant="ghost"
                cursorLabel="OPEN"
              >
                {content}
              </LiquidGlassButton>
            );
          }

          return (
            <LiquidGlassTooltip
              key={social.id}
              content={`Editable in src/data/profile.ts`}
            >
              <LiquidGlassButton
                size={compact ? 'sm' : 'md'}
                variant="ghost"
                cursorLabel="LINK"
                onClick={() => showPlaceholderNotice(social)}
              >
                {content}
              </LiquidGlassButton>
            </LiquidGlassTooltip>
          );
        })}
      </div>

      <AnimatePresence>
        {notice && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            role="status"
            style={{
              marginTop: '0.75rem',
              fontSize: '0.76rem',
              color: 'var(--metallic-silver)',
            }}
          >
            {notice}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
