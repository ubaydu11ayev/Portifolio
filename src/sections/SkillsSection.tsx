import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { skillsData } from '../data/skills';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { Code2, Palette, FileCode, Atom, ShieldCheck, Sparkles, Zap, GitBranch } from 'lucide-react';
import { useAudio } from '../hooks/useAudio';

export const SkillsSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { playTick } = useAudio();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 size={24} color="var(--gold)" />;
      case 'Palette': return <Palette size={24} color="var(--gold)" />;
      case 'FileCode': return <FileCode size={24} color="var(--gold)" />;
      case 'Atom': return <Atom size={24} color="var(--gold)" />;
      case 'ShieldCheck': return <ShieldCheck size={24} color="var(--gold)" />;
      case 'Sparkles': return <Sparkles size={24} color="var(--gold)" />;
      case 'Zap': return <Zap size={24} color="var(--gold)" />;
      default: return <GitBranch size={24} color="var(--gold)" />;
    }
  };

  return (
    <section id="skills" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.skills.index}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {skillsData.map((skill, idx) => (
            <Reveal key={skill.id} delay={idx * 0.08}>
              <TiltCard
                tabIndex={0}
                cursorLabel={`${skill.percentage}%`}
                onFocus={() => playTick(800)}
                style={{
                  padding: '1.75rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--neo-shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}
                  >
                    <div>{getIcon(skill.iconName)}</div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'var(--gold)',
                      }}
                    >
                      {skill.percentage}%
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--text)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {skill.name}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.5,
                      marginBottom: '1.25rem',
                    }}
                  >
                    {lang === 'uz' ? skill.descriptionUz : skill.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div>
                  <div
                    style={{
                      width: '100%',
                      height: '4px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--surface-3)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${skill.percentage}%`,
                        height: '100%',
                        backgroundColor: 'var(--gold)',
                        boxShadow: '0 0 10px var(--gold)',
                        transition: 'width 1s var(--ease-smooth)',
                      }}
                    />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
