import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING UBAYDULLAYEV...');
  const [isDone, setIsDone] = useState(false);
  const hasFinishedRef = useRef(false);

  const handleFinish = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;

    setIsDone(true);
    setTimeout(() => {
      onComplete();
    }, 650); // Curtain split animation duration
  }, [onComplete]);

  useEffect(() => {
    // 3-second smooth loading animation (100 ticks @ 30ms = 3000ms total)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatusText('WELCOME, DEVELOPER.');
          setTimeout(handleFinish, 300);
          return 100;
        }

        const next = prev + 1;

        if (next >= 25 && next < 55) {
          setStatusText('LOADING SKILLS & PROJECTS...');
        } else if (next >= 55 && next < 85) {
          setStatusText('INITIALIZING AI ENGINE...');
        } else if (next >= 85 && next < 100) {
          setStatusText('SYSTEM READY ✓');
        }

        return Math.min(next, 100);
      });
    }, 30);

    const handleSkip = () => {
      clearInterval(interval);
      setProgress(100);
      setStatusText('WELCOME, DEVELOPER.');
      handleFinish();
    };

    window.addEventListener('keydown', handleSkip);
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [handleFinish]);

  // Generate ASCII progress bar blocks
  const totalBlocks = 20;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);
  const asciiBar = '█'.repeat(filledBlocks) + '░'.repeat(totalBlocks - filledBlocks);

  return (
    <AnimatePresence>
      {!isDone && (
        <div
          onClick={handleFinish}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#050505',
            color: '#F5F5F4',
            cursor: 'pointer',
            overflow: 'hidden',
            userSelect: 'none',
          }}
        >
          {/* Top Curtain Split Panel */}
          <motion.div
            initial={{ translateY: '0%' }}
            exit={{ translateY: '-100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: '#050505',
              borderBottom: '1px solid rgba(201, 162, 75, 0.3)',
            }}
          />

          {/* Bottom Curtain Split Panel */}
          <motion.div
            initial={{ translateY: '0%' }}
            exit={{ translateY: '100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              backgroundColor: '#050505',
              borderTop: '1px solid rgba(201, 162, 75, 0.3)',
            }}
          />

          {/* Center Loader Content Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            style={{
              zIndex: 10001,
              textAlign: 'center',
              padding: '2.5rem',
              maxWidth: '520px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Title */}
            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                letterSpacing: '4px',
                color: 'var(--gold)',
                marginBottom: '1rem',
                textShadow: '0 0 30px var(--gold-glow)',
                lineHeight: 1,
              }}
            >
              UBAYDULLAYEV
            </h1>

            {/* Status text */}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                marginBottom: '1.5rem',
                letterSpacing: '2px',
                minHeight: '24px',
              }}
            >
              {statusText}
            </div>

            {/* ASCII Progress Bar Box */}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1rem',
                color: 'var(--gold)',
                letterSpacing: '3px',
                marginBottom: '1.25rem',
                backgroundColor: 'rgba(201, 162, 75, 0.06)',
                padding: '10px 20px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(201, 162, 75, 0.2)',
                boxShadow: '0 0 20px rgba(201, 162, 75, 0.1)',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <span>[{asciiBar}]</span>
              <span style={{ fontWeight: 700, minWidth: '45px', textAlign: 'right' }}>{progress}%</span>
            </div>

            {/* Skip hint */}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-dim)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              Click anywhere or press any key to skip
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
