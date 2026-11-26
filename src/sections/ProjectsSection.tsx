import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { Project, projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { ExternalLink, BookOpen } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { useAudio } from '../hooks/useAudio';

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenCaseStudy }) => {
  const { t, lang } = useLanguage();
  const { playTick } = useAudio();
  const [filter, setFilter] = useState<'All' | 'AI' | 'Web' | 'Platform'>('All');

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  // Render SVG generated abstract mockup UI composition
  const renderSvgMockup = (slug: string) => {
    switch (slug) {
      case 'ai-study-hub':
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#242426" />
            <rect x="20" y="20" width="120" height="200" rx="8" fill="#2c2c2e" stroke="rgba(201,162,75,0.3)" />
            <rect x="160" y="20" width="220" height="140" rx="8" fill="#2c2c2e" stroke="rgba(255,255,255,0.08)" />
            <circle cx="270" cy="90" r="35" fill="none" stroke="#C9A24B" strokeWidth="3" />
            <line x1="270" y1="55" x2="270" y2="125" stroke="#C9A24B" strokeWidth="2" />
            <rect x="160" y="175" width="220" height="45" rx="8" fill="#343436" />
            <line x1="35" y1="40" x2="115" y2="40" stroke="#C9A24B" strokeWidth="3" />
            <line x1="35" y1="65" x2="100" y2="65" stroke="#606060" strokeWidth="2" />
            <line x1="35" y1="85" x2="110" y2="85" stroke="#606060" strokeWidth="2" />
          </svg>
        );
      case 'gaming-platform':
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#050505" />
            <polygon points="200,30 360,210 40,210" fill="none" stroke="#C9A24B" strokeWidth="2" />
            <circle cx="200" cy="130" r="40" fill="none" stroke="#E3C77A" strokeWidth="4" />
            <path d="M 120 180 Q 200 120 280 180" fill="none" stroke="#8F7230" strokeWidth="3" />
          </svg>
        );
      case 'developer-dashboard':
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#0A0A0A" />
            <rect x="20" y="20" width="170" height="90" rx="8" fill="#111111" stroke="#C9A24B" strokeWidth="1" />
            <rect x="210" y="20" width="170" height="90" rx="8" fill="#111111" stroke="rgba(255,255,255,0.08)" />
            <rect x="20" y="125" width="360" height="95" rx="8" fill="#111111" stroke="rgba(255,255,255,0.08)" />
            <polyline points="40,80 70,50 100,70 130,35 160,65" fill="none" stroke="#C9A24B" strokeWidth="3" />
          </svg>
        );
      case 'ecommerce-website':
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#050505" />
            <circle cx="200" cy="120" r="65" fill="none" stroke="#C9A24B" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="160" y="80" width="80" height="80" rx="12" fill="#111111" stroke="#E3C77A" strokeWidth="2" />
          </svg>
        );
      case 'ai-tools-platform':
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#0A0A0A" />
            <circle cx="100" cy="120" r="30" fill="#111111" stroke="#C9A24B" strokeWidth="2" />
            <circle cx="200" cy="60" r="30" fill="#111111" stroke="#C9A24B" strokeWidth="2" />
            <circle cx="200" cy="180" r="30" fill="#111111" stroke="#C9A24B" strokeWidth="2" />
            <circle cx="300" cy="120" r="30" fill="#111111" stroke="#C9A24B" strokeWidth="2" />
            <line x1="130" y1="120" x2="170" y2="75" stroke="#8F7230" strokeWidth="2" />
            <line x1="130" y1="120" x2="170" y2="165" stroke="#8F7230" strokeWidth="2" />
            <line x1="230" y1="75" x2="270" y2="120" stroke="#8F7230" strokeWidth="2" />
            <line x1="230" y1="165" x2="270" y2="120" stroke="#8F7230" strokeWidth="2" />
          </svg>
        );
      default: // obsidian portfolio
        return (
          <svg viewBox="0 0 400 240" width="100%" height="100%">
            <rect width="400" height="240" fill="#242426" />
            <text x="200" y="135" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="38" fill="#C9A24B" textAnchor="middle" letterSpacing="4">
              UBAYDULLAYEV
            </text>
            <rect x="40" y="40" width="320" height="160" fill="none" stroke="rgba(201,162,75,0.4)" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <section id="projects" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.projects.index}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '2rem',
            flexWrap: 'wrap',
          }}
        >
          {(['All', 'AI', 'Web', 'Platform'] as const).map((cat) => {
            const isSelected = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  playTick(900);
                  setFilter(cat);
                }}
                data-cursor="FILTER"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  padding: '8px 20px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: isSelected ? 'var(--gold)' : 'var(--surface-2)',
                  color: isSelected ? '#050505' : 'var(--text-muted)',
                  border: isSelected ? '1px solid var(--gold)' : '1px solid var(--border)',
                  fontWeight: isSelected ? 600 : 400,
                  boxShadow: isSelected ? 'var(--neo-shadow-gold)' : 'var(--neo-shadow-inset)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
              >
                {cat === 'All' ? t.projects.filters.all : cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TiltCard
                  cursorLabel="VIEW"
                  onClick={() => {
                    playTick(1000);
                    onOpenCaseStudy(project);
                  }}
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--neo-shadow)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                  }}
                >
                  {/* Generated SVG Preview */}
                  <div
                    style={{
                      width: '100%',
                      height: '220px',
                      backgroundColor: 'var(--surface-2)',
                      position: 'relative',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {renderSvgMockup(project.slug)}
                    <span
                      style={{
                        position: 'absolute',
                        top: '14px',
                        right: '14px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--gold)',
                        border: '1px solid var(--gold)',
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(5,5,5,0.7)',
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.4rem',
                          fontWeight: 700,
                          color: 'var(--text)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.9rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.5,
                          marginBottom: '1.25rem',
                        }}
                      >
                        {lang === 'uz' ? project.shortDescriptionUz : project.shortDescription}
                      </p>
                    </div>

                    <div>
                      {/* Tech stack chips */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.5rem' }}>
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              padding: '2px 8px',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: 'var(--surface-3)',
                              color: 'var(--text-dim)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Card Action Row */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderTop: '1px solid var(--border)',
                          paddingTop: '1rem',
                        }}
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            playTick(1000);
                            onOpenCaseStudy(project);
                          }}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.8rem',
                            color: 'var(--gold)',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <BookOpen size={14} />
                          <span>{t.projects.openModal}</span>
                        </button>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="GitHub Repository"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <GithubIcon size={16} />
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="Live Demo"
                            style={{ color: 'var(--gold)' }}
                          >
                            <ExternalLink size={16} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
