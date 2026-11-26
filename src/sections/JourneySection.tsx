import React, { useEffect, useRef, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { journeyData } from '../data/journey';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { BookOpen, Cpu, BrainCircuit, Sparkles, Rocket, CheckCircle2 } from 'lucide-react';

export const JourneySection: React.FC = () => {
  const { t, lang } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalHeight = rect.height;
      const currentPos = windowHeight / 2 - rect.top;

      const percent = Math.min(100, Math.max(0, (currentPos / totalHeight) * 100));
      setLineHeight(percent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getJourneyIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={20} color="var(--gold)" />;
      case 'Cpu': return <Cpu size={20} color="var(--gold)" />;
      case 'BrainCircuit': return <BrainCircuit size={20} color="var(--gold)" />;
      case 'Sparkles': return <Sparkles size={20} color="var(--gold)" />;
      default: return <Rocket size={20} color="var(--gold)" />;
    }
  };

  return (
    <section id="journey" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.journey.index}
          title={t.journey.title}
          subtitle={t.journey.subtitle}
        />

        <div
          ref={timelineRef}
          style={{
            position: 'relative',
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '2rem 0',
          }}
        >
          {/* Background Central Hairline Line */}
          <div
            className="timeline-center-line"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '2px',
              backgroundColor: 'var(--border)',
            }}
          />

          {/* Animated Gold Line Drawing */}
          <div
            className="timeline-gold-line"
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '2px',
              height: `${lineHeight}%`,
              backgroundColor: 'var(--gold)',
              boxShadow: '0 0 10px var(--gold)',
              transition: 'height 0.1s linear',
            }}
          />

          {/* Timeline Nodes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
            {journeyData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const stageLabel = lang === 'uz' ? item.stageUz : item.stage;
              const titleText = lang === 'uz' ? item.titleUz : item.title;
              const descText = lang === 'uz' ? item.descriptionUz : item.description;
              const highlightsList = lang === 'uz' ? item.highlightsUz : item.highlights;

              return (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    alignItems: 'center',
                    gap: '1.5rem',
                  }}
                >
                  {/* Left / Right Card placement */}
                  <div
                    style={{
                      gridColumn: 'span 12',
                    }}
                    className={`timeline-col ${isEven ? 'timeline-left' : 'timeline-right'}`}
                  >
                    <Reveal delay={idx * 0.1} direction={isEven ? 'left' : 'right'}>
                      <TiltCard
                        cursorLabel={stageLabel}
                        style={{
                          padding: '2rem',
                          borderRadius: 'var(--radius-lg)',
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--border)',
                          boxShadow: 'var(--neo-shadow)',
                          transition: 'box-shadow 0.3s ease, transform 0.3s ease',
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
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {getJourneyIcon(item.iconName)}
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.8rem',
                                color: 'var(--gold)',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                              }}
                            >
                              {stageLabel}
                            </span>
                          </div>

                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.85rem',
                              color: 'var(--text-dim)',
                              backgroundColor: 'var(--surface-2)',
                              padding: '2px 10px',
                              borderRadius: 'var(--radius-full)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {item.year === 'Present' && lang === 'uz' ? 'Hozir' : item.year}
                          </span>
                        </div>

                        <h3
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.35rem',
                            fontWeight: 700,
                            color: 'var(--text)',
                            marginBottom: '0.75rem',
                          }}
                        >
                          {titleText}
                        </h3>

                        <p
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.9rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.6,
                            marginBottom: '1.25rem',
                          }}
                        >
                          {descText}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {highlightsList.map((h, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              <CheckCircle2 size={13} color="var(--gold)" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </TiltCard>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .timeline-col.timeline-left { grid-column: 1 / span 6 !important; text-align: right; }
          .timeline-col.timeline-right { grid-column: 7 / span 6 !important; }
        }
      `}</style>
    </section>
  );
};
