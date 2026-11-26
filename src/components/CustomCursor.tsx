import React, { useEffect, useState, useRef } from 'react';
import { useMousePosition } from '../hooks/useMousePosition';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const { x, y, isTouch } = useMousePosition();
  const prefersReducedMotion = useReducedMotion();
  
  const [cursorText, setCursorText] = useState<string>('');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const ringRef = useRef<HTMLDivElement | null>(null);

  // Lerp position for smooth ring trailing
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return;

    let animId: number;
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, x, 0.18);
      ringPos.current.y = lerp(ringPos.current.y, y, 0.18);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${isHovered ? 'scale(1.8)' : 'scale(1)'}`;
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [x, y, isHovered, isTouch, prefersReducedMotion]);

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return;

    document.body.classList.add('custom-cursor-active');

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('a, button, [role="button"], input, textarea, [data-cursor]');
      if (interactive) {
        setIsHovered(true);
        const label = interactive.getAttribute('data-cursor');
        setCursorText(label || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isTouch, prefersReducedMotion]);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <div id="custom-cursor" style={{ pointerEvents: 'none', position: 'fixed', inset: 0, zIndex: 9999 }}>
      {/* Tiny 6px White Dot */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: 'var(--text)',
          borderRadius: '50%',
          transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`,
          pointerEvents: 'none',
          zIndex: 10000,
          transition: 'width 0.2s, height 0.2s, background-color 0.2s',
          opacity: x < 0 ? 0 : 1,
        }}
      />

      {/* 32px Gold Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          border: '1px solid var(--gold)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isHovered ? 'var(--gold-glow)' : 'transparent',
          backdropFilter: isHovered ? 'blur(2px)' : 'none',
          opacity: x < 0 ? 0 : 1,
          transition: 'background-color 0.2s, border-color 0.2s',
        }}
      >
        {cursorText && (
          <span
            style={{
              fontSize: '8px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: 'var(--gold)',
              letterSpacing: '1px',
            }}
          >
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
};
