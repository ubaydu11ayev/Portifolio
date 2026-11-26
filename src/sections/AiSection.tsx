import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { Bot, Sparkles, Terminal as TerminalIcon, Globe, Video, Workflow } from 'lucide-react';

export const AiSection: React.FC = () => {
  const { t, lang } = useLanguage();

  const getAiIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Bot size={24} color="var(--gold)" />;
      case 1: return <Sparkles size={24} color="var(--gold)" />;
      case 2: return <TerminalIcon size={24} color="var(--gold)" />;
      case 3: return <Globe size={24} color="var(--gold)" />;
      case 4: return <Video size={24} color="var(--gold)" />;
      default: return <Workflow size={24} color="var(--gold)" />;
    }
  };

  return (
    <section id="ai" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.aiSection.index}
          title={t.aiSection.title}
          subtitle={t.aiSection.subtitle}
        />

        {/* Orbiting Visual (CODE x AI x CREATIVITY) */}
        <Reveal delay={0.1}>
          <div
            style={{
              width: '100%',
              maxWidth: '500px',
              margin: '0 auto 4rem',
              aspectRatio: '1/1',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Outer Orbiting Ring 1 */}
            <div
              className="animate-spin-conic"
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '50%',
                border: '1px stroke rgba(201, 162, 75, 0.25)',
                boxShadow: '0 0 40px rgba(201, 162, 75, 0.08)',
              }}
            />

            {/* Orbiting Ring 2 */}
            <div
              style={{
                position: 'absolute',
                inset: '15%',
                borderRadius: '50%',
                border: '1px dashed var(--gold)',
                opacity: 0.4,
                animation: 'spinConic 24s linear infinite reverse',
              }}
            />

            {/* Glowing Core */}
            <div
              className="animate-pulse-glow"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                backgroundColor: 'var(--gold-glow)',
                border: '1px solid var(--gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-gold)',
                zIndex: 2,
              }}
            >
              <Sparkles size={36} color="var(--gold)" />
            </div>

            {/* 3 Orbit Nodes */}
            <div
              style={{
                position: 'absolute',
                top: '10%',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--gold)',
                backgroundColor: 'var(--surface-2)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)',
              }}
            >
              {lang === 'uz' ? 'KOD' : 'CODE'}
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '15%',
                left: '10%',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--gold)',
                backgroundColor: 'var(--surface-2)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)',
              }}
            >
              AI
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '15%',
                right: '10%',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--gold)',
                backgroundColor: 'var(--surface-2)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)',
              }}
            >
              {lang === 'uz' ? 'IJODKORLIK' : 'CREATIVITY'}
            </div>
          </div>
        </Reveal>

        {/* 6 Capabilities Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {t.aiSection.capabilities.map((cap, idx) => (
            <Reveal key={idx} delay={0.1 + idx * 0.08}>
              <TiltCard
                cursorLabel="AI"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-card)',
                  height: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  {getAiIcon(idx)}
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--gold)',
                      border: '1px solid var(--border)',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--surface-2)',
                    }}
                  >
                    {cap.badge}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.5rem',
                    color: 'var(--text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {cap.title}
                </h3>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--gold-soft)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {cap.subtitle}
                </div>

                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {cap.desc}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
