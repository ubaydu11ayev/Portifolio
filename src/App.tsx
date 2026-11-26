import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SideIndex } from './components/SideIndex';
import { CustomCursor } from './components/CustomCursor';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer } from './components/ToastContainer';
import { ProjectModal } from './components/ProjectModal';
import { Footer } from './components/Footer';

import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { JourneySection } from './sections/JourneySection';
import { ContactSection } from './sections/ContactSection';

import { Project, projectsData } from './data/projects';
import { useKonamiCode } from './hooks/useKonamiCode';
import { useReducedMotion } from './hooks/useReducedMotion';

import './styles/global.css';

const MainAppContent: React.FC = () => {
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loadingFinished, setLoadingFinished] = useState(false);
  const { addToast } = useToast();
  const prefersReducedMotion = useReducedMotion();

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  // Check URL Hash for deep linking (#project-slug)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const match = projectsData.find((p) => p.slug === hash);
      if (match) {
        setSelectedProject(match);
      }
    }
  }, []);

  // Cmd+K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Konami Code Trigger Callback
  useKonamiCode(() => {
    addToast('🏆 UNLOCKED SECRET KONAMI GOLD CONFETTI!', 'gold');
  });

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Background Grid & Noise Textures */}
      <div className="bg-grid-overlay" />
      <div className="bg-noise" />

      {/* Top Progress & Custom Cursor */}
      <ScrollProgress />
      <CustomCursor />
      <SideIndex />

      {/* Loader Component */}
      <Loader onComplete={() => setLoadingFinished(true)} />

      {/* Global Navigation Header */}
      <Navbar onOpenCmdPalette={() => setCmdPaletteOpen(true)} />

      {/* Main Content Area */}
      <main id="main-content" style={{ opacity: loadingFinished ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onOpenCaseStudy={(proj) => setSelectedProject(proj)} />
        <JourneySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlay Containers */}
      <CommandPalette isOpen={cmdPaletteOpen} onClose={() => setCmdPaletteOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ToastProvider>
        <MainAppContent />
      </ToastProvider>
    </LanguageProvider>
  );
};
