import { MotionConfig } from 'motion/react';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useLenisScroll } from './hooks/useLenisScroll';
import { SpatialCanvas } from './components/ThreeScene/SpatialCanvas';
import { LiquidGlassNavigation } from './components/Navigation/LiquidGlassNavigation';
import { ScrollChapterRail } from './components/ScrollChapterRail/ScrollChapterRail';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { MultiCursorAgenticBuild } from './components/ParticleIntro/MultiCursorAgenticBuild';
import { Footer } from './components/Footer/Footer';
import { HeroSection } from './sections/Hero/HeroSection';
import { AboutSection } from './sections/About/AboutSection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { ExperienceSection } from './sections/Experience/ExperienceSection';
import { ResearchSection } from './sections/Research/ResearchSection';
import { SkillsSection } from './sections/Skills/SkillsSection';
import { CertificationsSection } from './sections/Certifications/CertificationsSection';
import { PhotographySection } from './sections/Photography/PhotographySection';
import { ContactSection } from './sections/Contact/ContactSection';

export function App() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  useLenisScroll(prefersReducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only"
        style={{ position: 'fixed', top: '0.5rem', left: '0.5rem', zIndex: 120 }}
      >
        Skip to main content
      </a>

      {/* Continuous Scroll-Synced 3D Environment */}
      <SpatialCanvas />

      {/* Subtle Atmospheric Vignette & Film Grain */}
      <div className="spatial-vignette" aria-hidden="true" />
      <div className="atmospheric-grain" aria-hidden="true" />

      {/* Continuous Scroll-Synchronized Multi-Cursor Agentic Build Choreography */}
      <MultiCursorAgenticBuild />

      {/* Floating Apple-Inspired Liquid Glass Navigation */}
      <LiquidGlassNavigation />

      {/* Editorial Left-Edge Scroll Chapter Stepper */}
      <ScrollChapterRail />

      {/* Desktop Magnetic Custom Cursor */}
      <CustomCursor />

      {/* Foreground Portfolio Architecture */}
      <main id="main-content" className="site-shell">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ResearchSection />
        <SkillsSection />
        <CertificationsSection />
        <PhotographySection />
        <ContactSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
