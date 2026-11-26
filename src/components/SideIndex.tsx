import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'about', label: '01 / ABOUT' },
  { id: 'skills', label: '02 / SKILLS' },
  { id: 'projects', label: '03 / PROJECTS' },
  { id: 'journey', label: '04 / JOURNEY' },
  { id: 'contact', label: '05 / CONTACT' },
];

export const SideIndex: React.FC = () => {
  const [currentLabel, setCurrentLabel] = useState('01 / ABOUT');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 300;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setCurrentLabel(SECTIONS[i].label);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="side-index"
      style={{
        position: 'fixed',
        right: '2rem',
        bottom: '2.5rem',
        zIndex: 900,
        pointerEvents: 'none',
        display: 'none',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          letterSpacing: '2px',
          color: 'var(--gold)',
          backgroundColor: 'var(--surface-2)',
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {currentLabel}
      </div>

      <style>{`
        @media (min-width: 1200px) {
          .side-index { display: block !important; }
        }
      `}</style>
    </div>
  );
};
