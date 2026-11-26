import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Terminal as TerminalIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MagneticButton } from '../components/MagneticButton';
import { useAudio } from '../hooks/useAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const { playTick } = useAudio();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Background Canvas Particles (max 50)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    const count = 45;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let isVisible = true;
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = `rgba(201, 162, 75, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    playTick(900);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 'var(--header-height)',
        paddingBottom: '4rem',
        overflow: 'hidden',
      }}
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          {/* Main Hero Text (Cols 1-8) */}
          <div style={{ gridColumn: 'span 12' }} className="hero-text-col">
            {/* Availability Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--surface-2)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--neo-shadow-inset)',
                marginBottom: '1.5rem',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 10px #10B981',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '1px',
                }}
              >
                {t.hero.statusPill}
              </span>
            </motion.div>

            {/* Hero Name — two lines: first + last */}
            <h1
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-1px',
                color: 'var(--text)',
                marginBottom: '1.25rem',
              }}
            >
              <div style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    display: 'block',
                    letterSpacing: '-0.5px',
                  }}
                >
                  NODIRJON
                </motion.div>
              </div>
              <div style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    display: 'block',
                    color: 'var(--gold)',
                    letterSpacing: '-0.5px',
                  }}
                >
                  UBAYDULLAYEV
                </motion.div>
              </div>
            </h1>

            {/* Role & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.85rem, 1.5vw, 1.15rem)',
                  color: 'var(--gold)',
                  marginBottom: '0.75rem',
                  letterSpacing: '1px',
                }}
              >
                {t.hero.tagline}
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)',
                  color: 'var(--text-muted)',
                  maxWidth: '500px',
                  marginBottom: '2rem',
                  lineHeight: 1.6,
                }}
              >
                {t.hero.subtext}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                data-cursor="WORK"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 32px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--gold)',
                  color: '#050505',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  boxShadow: 'var(--shadow-gold)',
                }}
              >
                <span>{t.hero.btnWork}</span>
                <ArrowDownRight size={16} />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('contact')}
                data-cursor="TALK"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 32px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface-2)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '1px',
                }}
              >
                <span>{t.hero.btnTalk}</span>
                <Sparkles size={16} color="var(--gold)" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Profile Card / Portrait Photo (Cols 9-12) */}
          <div style={{ gridColumn: 'span 12' }} className="hero-avatar-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '340px',
                margin: '0 auto',
                aspectRatio: '1/1',
                borderRadius: 'var(--radius-lg)',
                padding: '4px',
                background: 'var(--surface)',
                boxShadow: 'var(--neo-shadow-gold)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 'calc(var(--radius-lg) - 4px)',
                  backgroundColor: 'var(--surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              >
                {!imgFailed ? (
                  <img
                    src="/profile.jpg"
                    alt="Nodirjon Ubaydullayev Profile"
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                      filter: 'contrast(1.05) brightness(0.95)',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '7rem',
                      fontWeight: 700,
                      color: 'var(--gold)',
                      textShadow: '0 0 40px var(--gold-glow)',
                      userSelect: 'none',
                    }}
                  >
                    N
                  </span>
                )}

                {/* Badge Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--gold)',
                    backgroundColor: 'rgba(5, 5, 5, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-hover)',
                    zIndex: 2,
                  }}
                >
                  <TerminalIcon size={13} color="var(--gold)" />
                  <span>NODIRJON UBAYDULLAYEV</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          style={{
            position: 'absolute',
            bottom: '-2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
          }}
          onClick={() => scrollToSection('about')}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '2px',
              color: 'var(--text-dim)',
            }}
          >
            {t.hero.scrollHint}
          </span>
          <div
            style={{
              width: '1px',
              height: '30px',
              backgroundColor: 'var(--gold)',
              animation: 'pulseGoldGlow 2s infinite',
            }}
          />
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-text-col { grid-column: span 7 !important; }
          .hero-avatar-col { grid-column: span 5 !important; }
        }
      `}</style>
    </section>
  );
};
