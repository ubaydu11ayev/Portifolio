import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useAudio } from '../hooks/useAudio';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { playTick } = useAudio();

  const handleClick = () => {
    playTick(900);
    toggleTheme();
  };

  return (
    <button
      onClick={handleClick}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      data-cursor="THEME"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--surface-2)',
        color: 'var(--gold)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={() => playTick(1000)}
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};
