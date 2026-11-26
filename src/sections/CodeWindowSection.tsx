import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useAudio } from '../hooks/useAudio';
import { Check, Copy, Code2 } from 'lucide-react';
import { siteConfig } from '../data/site';

export const CodeWindowSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { addToast } = useToast();
  const { playTick } = useAudio();
  const [copied, setCopied] = useState(false);

  const rawCode = `/**
 * Developer Entity Definition
 * Obsidian & Gold Architecture
 */
export const developer: DeveloperProfile = {
  name: "${siteConfig.name}",
  role: "${siteConfig.role}",
  location: "${siteConfig.location}",
  status: "${lang === 'uz' ? 'Loyihalar uchun ochiqman' : 'Available for high-impact projects'}",
  skills: {
    core: ["HTML5", "CSS3", "JavaScript ES6+", "React 18", "TypeScript"],
    ai: ["OpenAI API", "Claude API", "Prompt Engineering", "Vector DB"],
    styling: ["Vanilla CSS Tokens", "Framer Motion", "Lenis Scroll"],
  },
  mindset: "${lang === 'uz' ? 'Kodni, ijodkorlikni va AI texnologiyalarini birlashtirib raqamli tajribalar yarataman.' : 'Crafting digital experiences with code, creativity and AI.'}",
  metrics: {
    lighthouseScore: 99,
    fpsTarget: 60,
    cleanArchitecture: true,
  }
};`;

  const lines = rawCode.split('\n');

  const copyCode = () => {
    playTick(1200);
    navigator.clipboard.writeText(rawCode);
    setCopied(true);
    addToast(t.codeWindow.copied, 'gold');
    setTimeout(() => setCopied(false), 2500);
  };

  // Custom tokenization rendering for syntax highlighting
  const renderHighlightedLine = (line: string) => {
    if (line.trim().startsWith('/*') || line.trim().startsWith('*')) {
      return <span style={{ color: 'var(--text-dim)', fontStyle: 'italic' }}>{line}</span>;
    }

    const parts = line.split(/(".*?"|[\w:]+|[{}[\],;])/g);

    return parts.map((part, i) => {
      if (!part) return null;
      if (part.startsWith('"') && part.endsWith('"')) {
        return <span key={i} style={{ color: 'var(--gold-soft)' }}>{part}</span>;
      }
      if (['export', 'const', 'true', 'false'].includes(part)) {
        return <span key={i} style={{ color: 'var(--gold)', fontWeight: 600 }}>{part}</span>;
      }
      if (['DeveloperProfile', 'developer'].includes(part)) {
        return <span key={i} style={{ color: '#F5F5F4' }}>{part}</span>;
      }
      if (/^\d+$/.test(part)) {
        return <span key={i} style={{ color: '#38BDF8' }}>{part}</span>;
      }
      return <span key={i} style={{ color: 'var(--text-muted)' }}>{part}</span>;
    });
  };

  return (
    <section id="code-window" style={{ padding: '4rem 0' }}>
      <div className="container">
        <SectionHeading
          indexLabel={t.codeWindow.index}
          title={t.codeWindow.title}
          subtitle={t.codeWindow.subtitle}
        />

        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--surface)',
            boxShadow: 'var(--neo-shadow)',
            overflow: 'hidden',
          }}
        >
          {/* Tabs Bar */}
          <div
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--surface-2)',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--gold)',
                }}
              >
                <Code2 size={13} color="var(--gold)" />
                <span>developer.ts</span>
              </div>
            </div>

            <button
              onClick={copyCode}
              data-cursor="COPY"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface-3)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: copied ? '#10B981' : 'var(--gold)',
                cursor: 'pointer',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? t.codeWindow.copied : t.codeWindow.copyBtn}</span>
            </button>
          </div>

          {/* Code Window Body with Line Numbers */}
          <div
            style={{
              padding: '1.5rem',
              overflowX: 'auto',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              lineHeight: 1.6,
              backgroundColor: '#050505',
            }}
          >
            {lines.map((line, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1.5rem' }}>
                <span
                  style={{
                    width: '28px',
                    textAlign: 'right',
                    color: 'var(--text-dim)',
                    userSelect: 'none',
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ whiteSpace: 'pre' }}>{renderHighlightedLine(line)}</span>
              </div>
            ))}
          </div>

          {/* Status Bar */}
          <div
            style={{
              padding: '8px 16px',
              backgroundColor: 'var(--surface-2)',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--text-dim)',
            }}
          >
            <div>TypeScript JSX | UTF-8 | LN 20, COL 1</div>
            <div style={{ color: 'var(--gold)' }}>{t.codeWindow.noErrors}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
