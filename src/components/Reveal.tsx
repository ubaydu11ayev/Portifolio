import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  width?: 'fit-content' | '100%';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  width = '100%',
}) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className} style={{ width }}>{children}</div>;
  }

  const offset = 24;
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: offset, x: 0 };
      case 'down': return { y: -offset, x: 0 };
      case 'left': return { x: offset, y: 0 };
      case 'right': return { x: -offset, y: 0 };
    }
  };

  const initial = { opacity: 0, filter: 'blur(6px)', ...getInitialPosition() };
  const animate = isInView
    ? { opacity: 1, filter: 'blur(0px)', x: 0, y: 0 }
    : initial;

  return (
    <div ref={ref} className={className} style={{ width, overflow: 'hidden' }}>
      <motion.div
        initial={initial}
        animate={animate}
        transition={{
          duration: 0.65,
          delay: delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
