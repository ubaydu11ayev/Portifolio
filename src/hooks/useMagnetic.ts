import { useState, useRef, useCallback } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useMagnetic(maxPull = 12) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const elementRef = useRef<HTMLButtonElement | HTMLAnchorElement | HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (reducedMotion || !elementRef.current) return;
    const { left, top, width, height } = elementRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const pullX = (e.clientX - centerX) * 0.3;
    const pullY = (e.clientY - centerY) * 0.3;

    // Clamp pull to maxPull
    const clampedX = Math.max(-maxPull, Math.min(maxPull, pullX));
    const clampedY = Math.max(-maxPull, Math.min(maxPull, pullY));

    setPosition({ x: clampedX, y: clampedY });
  }, [maxPull, reducedMotion]);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return {
    elementRef,
    position,
    handleMouseMove,
    handleMouseLeave
  };
}
