import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../hooks/useAudio';
import { useToast } from '../context/ToastContext';

export const AudioToggle: React.FC = () => {
  const { soundEnabled, toggleSound, playTick } = useAudio();
  const { addToast } = useToast();

  const handleClick = () => {
    toggleSound();
    if (!soundEnabled) {
      playTick(1200);
      addToast('Audio Feedback Enabled 🔊', 'gold');
    } else {
      addToast('Audio Muted 🔇', 'info');
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={`Turn audio ${soundEnabled ? 'off' : 'on'}`}
      data-cursor="AUDIO"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--surface-2)',
        color: soundEnabled ? 'var(--gold)' : 'var(--text-dim)',
        transition: 'all 0.3s ease',
      }}
    >
      {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
};
