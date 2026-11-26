import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAudio } from '../hooks/useAudio';
import { useToast } from '../context/ToastContext';

export const LanguageToggle: React.FC = () => {
  const { lang, toggleLang } = useLanguage();
  const { playTick } = useAudio();
  const { addToast } = useToast();

  const handleClick = () => {
    playTick(1100);
    toggleLang();
    addToast(lang === 'en' ? "Til O'zbekchaga o'zgartirildi 🇺🇿" : "Language switched to English 🇬🇧", 'gold');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Toggle language"
      data-cursor="LANG"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 12px',
        borderRadius: 'var(--radius-full)',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--surface-2)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        fontWeight: 600,
        color: 'var(--gold)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
      }}
    >
      {lang.toUpperCase()}
    </button>
  );
};
