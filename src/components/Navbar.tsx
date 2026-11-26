import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Command, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ThemeToggle } from './ThemeToggle';
import { AudioToggle } from './AudioToggle';
import { LanguageToggle } from './LanguageToggle';
import { siteConfig } from '../data/site';
import { useAudio } from '../hooks/useAudio';

interface NavbarProps {
  onOpenCmdPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', labelKey: 'home' },
  { id: 'about', labelKey: 'about' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'journey', labelKey: 'journey' },
  { id: 'contact', labelKey: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCmdPalette }) => {
  const { t } = useLanguage();
  const { playTick } = useAudio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Intersection tracking
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    playTick(800);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className="navbar-wrapper"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          backgroundColor: isScrolled ? 'var(--bg)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled ? '1px solid var(--border)' : '1px solid transparent',
          boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.3), 0 1px 0 rgba(255,255,255,0.03)' : 'none',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            data-cursor="HOME"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: 'var(--gold)',
                letterSpacing: '2px',
              }}
            >
              UBAYDULLAYEV
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav
            aria-label="Main Navigation"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '1.25rem',
            }}
            className="desktop-nav"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const label = t.nav[item.labelKey as keyof typeof t.nav];
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  data-cursor={label}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '1px',
                    color: isActive ? 'var(--gold)' : 'var(--text-muted)',
                    position: 'relative',
                    padding: '6px 4px',
                    transition: 'color 0.25s ease',
                  }}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        backgroundColor: 'var(--gold)',
                        borderRadius: '2px',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Controls (Theme, Sound, Lang, Cmd+K, CV, Hamburger) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <LanguageToggle />
            <ThemeToggle />
            <AudioToggle />

            {/* Cmd+K trigger button */}
            <button
              onClick={onOpenCmdPalette}
              aria-label="Open Command Palette"
              title="Command Palette (Ctrl+K / Cmd+K)"
              data-cursor="CMD+K"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-2)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <Command size={14} color="var(--gold)" />
              <span className="cmd-hint" style={{ display: 'none' }}>⌘K</span>
            </button>

            {/* Resume / CV Download */}
            <a
              href={siteConfig.cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download CV PDF"
              title="Download Resume"
              data-cursor="CV"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--gold)',
                backgroundColor: 'var(--gold-glow)',
                color: 'var(--gold)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                textDecoration: 'none',
              }}
              className="cv-btn-desktop"
            >
              <Download size={13} />
              <span>CV</span>
            </a>

            {/* Hamburger Button for Mobile */}
            <button
              onClick={() => {
                playTick(900);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="mobile-hamburger"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-2)',
                color: 'var(--gold)',
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              backgroundColor: 'var(--bg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '2rem',
              overflowY: 'auto',
            }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'center' }}>
              {NAV_ITEMS.map((item, idx) => {
                const label = t.nav[item.labelKey as keyof typeof t.nav];
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => scrollToSection(item.id)}
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '2rem',
                      color: isActive ? 'var(--gold)' : 'var(--text)',
                      textAlign: 'center',
                    }}
                  >
                    {label}
                  </motion.button>
                );
              })}
            </nav>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <a
                href={siteConfig.cvUrl}
                download
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 24px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--gold)',
                  color: '#050505',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                <Download size={16} /> Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .cmd-hint { display: inline !important; }
          .cv-btn-desktop { display: inline-flex !important; }
          .mobile-hamburger { display: none !important; }
        }
      `}</style>
    </>
  );
};
