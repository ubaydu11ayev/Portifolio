import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useGithubStats } from '../hooks/useGithubStats';
import { useLanguage } from '../context/LanguageContext';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { GitBranch, Star, Users, Flame } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { siteConfig } from '../data/site';
import { MagneticButton } from '../components/MagneticButton';

export const GithubSection: React.FC = () => {
  const { t } = useLanguage();
  const stats = useGithubStats();

  // Generate 52 weeks x 7 days heat map matrix
  const weeks = 40;
  const generateHeatmapGrid = () => {
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const rand = Math.random();
        let level = 0;
        if (rand > 0.85) level = 4;
        else if (rand > 0.65) level = 3;
        else if (rand > 0.45) level = 2;
        else if (rand > 0.25) level = 1;
        col.push(level);
      }
      grid.push(col);
    }
    return grid;
  };

  const heatmapGrid = generateHeatmapGrid();
  const getLevelColor = (lvl: number) => {
    switch (lvl) {
      case 4: return 'var(--gold)';
      case 3: return 'var(--gold-soft)';
      case 2: return 'var(--gold-deep)';
      case 1: return 'rgba(201, 162, 75, 0.25)';
      default: return 'var(--surface-3)';
    }
  };

  return (
    <section id="github" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.github.index}
          title={t.github.title}
          subtitle={t.github.subtitle}
        />

        {/* 4 Stat Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          <Reveal delay={0.05}>
            <TiltCard
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                textAlign: 'center',
              }}
            >
              <GitBranch size={22} color="var(--gold)" style={{ marginBottom: '8px' }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--text)' }}>
                {stats.publicRepos}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t.github.repos}
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1}>
            <TiltCard
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                textAlign: 'center',
              }}
            >
              <Flame size={22} color="var(--gold)" style={{ marginBottom: '8px' }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--text)' }}>
                {stats.yearlyCommits}+
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t.github.contributions}
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.15}>
            <TiltCard
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                textAlign: 'center',
              }}
            >
              <Users size={22} color="var(--gold)" style={{ marginBottom: '8px' }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--text)' }}>
                {stats.followers}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t.github.followers}
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.2}>
            <TiltCard
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
                textAlign: 'center',
              }}
            >
              <Star size={22} color="var(--gold)" style={{ marginBottom: '8px' }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--text)' }}>
                {stats.starsCount}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t.github.stars}
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Heatmap & Top Languages */}
        <Reveal delay={0.25}>
          <div
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-card)',
              marginBottom: '2.5rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--gold)', letterSpacing: '2px' }}>
                {t.github.heatmapTitle}
              </h3>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                {stats.isFallback ? t.github.decorativeTag : t.github.liveTag}
              </span>
            </div>

            {/* Generated Heatmap Grid */}
            <div style={{ overflowX: 'auto', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '3px', minWidth: '600px' }}>
                {heatmapGrid.map((col, wIdx) => (
                  <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {col.map((level, dIdx) => (
                      <div
                        key={dIdx}
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '2px',
                          backgroundColor: getLevelColor(level),
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Languages Stacked Bar */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                {t.github.languages}
              </div>
              <div
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--surface-3)',
                  overflow: 'hidden',
                  display: 'flex',
                }}
              >
                {stats.topLanguages.map((lang, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: `${lang.percentage}%`,
                      height: '100%',
                      backgroundColor: lang.color,
                    }}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '10px', flexWrap: 'wrap' }}>
                {stats.topLanguages.map((lang, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: lang.color }} />
                    <span>{lang.name} ({lang.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* View GitHub Button */}
        <div style={{ textAlign: 'center' }}>
          <MagneticButton
            onClick={() => window.open(siteConfig.github.url, '_blank')}
            data-cursor="GITHUB"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 32px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--surface-2)',
              border: '1px solid var(--gold)',
              color: 'var(--gold)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
          >
            <GithubIcon size={18} />
            <span>{t.github.btnView}</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
