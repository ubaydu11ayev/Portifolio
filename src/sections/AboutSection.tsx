import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { Code2, Palette, Sparkles, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const traits = [
    {
      key: 'dev',
      icon: <Code2 size={24} color="var(--gold)" />,
      data: t.about.traits.dev,
    },
    {
      key: 'creative',
      icon: <Palette size={24} color="var(--gold)" />,
      data: t.about.traits.creative,
    },
    {
      key: 'ai',
      icon: <Sparkles size={24} color="var(--gold)" />,
      data: t.about.traits.ai,
    },
    {
      key: 'solver',
      icon: <Zap size={24} color="var(--gold)" />,
      data: t.about.traits.solver,
    },
  ];

  return (
    <section id="about" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.about.index}
          title={t.about.title}
          subtitle={t.about.statement}
        />

        {/* Bio Paragraph */}
        <Reveal delay={0.2}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
              color: 'var(--text)',
              maxWidth: '800px',
              lineHeight: 1.7,
              marginBottom: '2.25rem',
            }}
          >
            {t.about.bio}
          </p>
        </Reveal>

        {/* 4 Trait Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {traits.map((trait, idx) => (
            <Reveal key={trait.key} delay={0.2 + idx * 0.1}>
              <TiltCard
                cursorLabel={trait.data.title.toUpperCase()}
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  height: '100%',
                  transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <div style={{ marginBottom: '1.25rem' }}>{trait.icon}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {trait.data.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {trait.data.desc}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
