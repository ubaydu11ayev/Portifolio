import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { Project, projectsData } from '../data/projects';
import { useAudio } from '../hooks/useAudio';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (proj: Project) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const { playTick } = useAudio();
  const { t, lang } = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);

  // Deep Link URL Hash Sync & Scroll Lock
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      window.history.replaceState(null, '', `#${project.slug}`);
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  // Keyboard accessibility: ESC to close, Left/Right for prev/next
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        navigateNextPrev(-1);
      } else if (e.key === 'ArrowRight') {
        navigateNextPrev(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project]);

  if (!project) return null;

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const navigateNextPrev = (direction: number) => {
    playTick(900);
    const nextIdx = (currentIndex + direction + projectsData.length) % projectsData.length;
    onSelectProject(projectsData[nextIdx]);
  };

  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  const currentProblem = lang === 'uz' ? project.problemUz : project.problem;
  const currentIdea = lang === 'uz' ? project.ideaUz : project.idea;
  const currentSolution = lang === 'uz' ? project.solutionUz : project.solution;
  const currentChallenges = lang === 'uz' ? project.challengesUz : project.challenges;
  const currentShortDesc = lang === 'uz' ? project.shortDescriptionUz : project.shortDescription;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        ref={modalRef}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1100,
          backgroundColor: 'rgba(5, 5, 5, 0.88)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          overflowY: 'auto',
          padding: '2rem 1rem',
        }}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '100%',
            maxWidth: '850px',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-card)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: 'auto',
            marginBottom: 'auto',
          }}
        >
          {/* Header Banner */}
          <div
            style={{
              padding: '2.5rem 2.5rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              position: 'relative',
              background: 'linear-gradient(to bottom, var(--surface-2), var(--surface))',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '2px',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                  border: '1px solid var(--gold)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                {project.category} {t.projects.caseStudy}
              </span>

              <button
                onClick={() => {
                  playTick(600);
                  onClose();
                }}
                aria-label="Close modal"
                data-cursor="CLOSE"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface-3)',
                  color: 'var(--text)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <h1
              id="modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '0.75rem',
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h1>

            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: 'var(--text-muted)' }}>
              {currentShortDesc}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="DEMO"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--gold)',
                  color: '#050505',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <ExternalLink size={16} /> {t.projects.viewLive}
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface-2)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <GithubIcon size={16} /> {t.projects.viewGithub}
              </a>
            </div>
          </div>

          {/* Body Content */}
          <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Agency Metrics grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface-2)',
                border: '1px solid var(--border)',
              }}
            >
              {project.metrics.map((m, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '2.2rem',
                      color: 'var(--gold)',
                      lineHeight: 1,
                      marginBottom: '4px',
                    }}
                  >
                    {m.value}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {lang === 'uz' ? m.labelUz : m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem & Idea */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                  {t.projects.problemTitle}
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{currentProblem}</p>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                  {t.projects.ideaTitle}
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{currentIdea}</p>
              </div>
            </div>

            {/* Solution */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                {t.projects.solutionTitle}
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{currentSolution}</p>
            </div>

            {/* Key Engineering Challenges */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '0.75rem' }}>
                {t.projects.challengesTitle}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {currentChallenges.map((c, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--text-muted)' }}>
                    <CheckCircle2 size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: '4px' }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Chips */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '0.75rem' }}>
                {t.projects.techTitle}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--surface-3)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Footer (Prev / Next Case Study) */}
          <div
            style={{
              padding: '1.5rem 2.5rem',
              borderTop: '1px solid var(--border)',
              backgroundColor: 'var(--surface-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <button
              onClick={() => navigateNextPrev(-1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              <ArrowLeft size={16} color="var(--gold)" />
              <span>{t.projects.prev}: {prevProject.title}</span>
            </button>

            <button
              onClick={() => navigateNextPrev(1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>{t.projects.next}: {nextProject.title}</span>
              <ArrowRight size={16} color="var(--gold)" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
