import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  indexLabel: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  indexLabel,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <div
      style={{
        marginBottom: '2.25rem',
        textAlign: align,
      }}
    >
      <Reveal delay={0.05}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            letterSpacing: '3px',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ width: '18px', height: '1px', backgroundColor: 'var(--gold)' }} />
          <span>{indexLabel}</span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            color: 'var(--text)',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.15}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              color: 'var(--text-muted)',
              marginTop: '0.75rem',
              maxWidth: align === 'center' ? '600px' : '650px',
              margin: align === 'center' ? '0.75rem auto 0' : '0.75rem 0 0',
            }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}

      <div
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'var(--border)',
          marginTop: '1.75rem',
        }}
      />
    </div>
  );
};
