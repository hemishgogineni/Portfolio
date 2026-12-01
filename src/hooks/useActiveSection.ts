import { useEffect, useState } from 'react';

export interface NavSectionDef {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSectionDef[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'photography', label: 'Photography' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Tracks the currently active section based on viewport center visibility.
 */
export function useActiveSection(): string {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const pickActive = () => {
      const viewportFocus = window.innerHeight * 0.38;
      let current = elements[0].id;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportFocus) {
          current = el.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    pickActive();
    window.addEventListener('scroll', pickActive, { passive: true });
    window.addEventListener('resize', pickActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', pickActive);
      window.removeEventListener('resize', pickActive);
    };
  }, []);

  return activeId;
}
