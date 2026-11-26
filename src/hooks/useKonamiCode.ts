import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight', 
  'b', 'a'
];

export const useKonamiCode = (onSuccess: () => void) => {
  const indexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expectedKey = KONAMI_SEQUENCE[indexRef.current].length === 1 
        ? KONAMI_SEQUENCE[indexRef.current].toLowerCase() 
        : KONAMI_SEQUENCE[indexRef.current];

      if (key === expectedKey) {
        indexRef.current += 1;
        if (indexRef.current === KONAMI_SEQUENCE.length) {
          // Trigger Gold Particle Burst
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#C9A24B', '#E3C77A', '#FFFFFF', '#8F7230'],
          });
          onSuccess();
          indexRef.current = 0;
        }
      } else {
        indexRef.current = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSuccess]);
};
