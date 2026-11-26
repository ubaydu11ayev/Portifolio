import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight - windowHeight;
      if (fullHeight > 0) {
        const scrolled = (window.scrollY / fullHeight) * 100;
        setScrollPercent(Math.min(100, Math.max(0, scrolled)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="scroll-progress-bar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '2px',
        backgroundColor: 'transparent',
        zIndex: 1100,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${scrollPercent}%`,
          height: '100%',
          backgroundColor: 'var(--gold)',
          boxShadow: '0 0 8px var(--gold)',
          transition: 'width 0.1s linear',
        }}
      />
    </div>
  );
};
