import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock } from 'lucide-react';
import { siteConfig } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { useAudio } from '../hooks/useAudio';

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const { playTick } = useAudio();
  const [tashkentTime, setTashkentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Tashkent',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setTashkentTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    playTick(1100);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--surface)',
        padding: '2.5rem 0 2rem',
        marginTop: '3.5rem',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid var(--border)',
          }}
        >
          {/* Brand & Tagline */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.6rem',
                fontWeight: 800,
                color: 'var(--gold)',
                letterSpacing: '1px',
                marginBottom: '0.25rem',
              }}
            >
              UBAYDULLAYEV
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {siteConfig.tagline}
            </p>
          </div>

          {/* Live Tashkent Clock */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--gold)',
              backgroundColor: 'var(--surface-2)',
              padding: '8px 16px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border)',
            }}
          >
            <Clock size={14} color="var(--gold)" />
            <span>TASHKENT {tashkentTime || '10:30:00'} (UTC+5)</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="TOP"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface-2)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            <span>{lang === 'uz' ? 'TEPAGE QAYTISH' : 'BACK TO TOP'}</span>
            <ArrowUp size={14} color="var(--gold)" />
          </button>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '2rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-dim)',
          }}
        >
          <div>
            {lang === 'uz'
              ? `© ${currentYear} Ubaydullayev. Barcha huquqlar himoyalangan.`
              : `© ${currentYear} Ubaydullayev. All rights reserved.`}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span>{t.contact.designedBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
