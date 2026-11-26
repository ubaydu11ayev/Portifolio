import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
  cursorLabel?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  maxTilt = 8,
  style,
  className = '',
  cursorLabel,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Spotlight percentage
    const spotX = (mouseX / width) * 100;
    const spotY = (mouseY / height) * 100;
    setSpotlight({ x: spotX, y: spotY, opacity: 1 });

    if (prefersReducedMotion) return;

    // Tilt calculation
    const rotX = ((mouseY - height / 2) / (height / 2)) * -maxTilt;
    const rotY = ((mouseX - width / 2) / (width / 2)) * maxTilt;

    setTilt({ rotateX: rotX, rotateY: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className={className}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        perspective: 1000,
        transformStyle: 'preserve-3d',
        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: tilt.rotateX === 0 ? 'transform 0.5s var(--ease-smooth)' : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      {...props}
    >
      {/* Gold Radial Spotlight Follower */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2,
          background: `radial-gradient(400px circle at ${spotlight.x}% ${spotlight.y}%, var(--gold-glow-strong), transparent 80%)`,
          opacity: spotlight.opacity,
          transition: 'opacity 0.3s ease',
        }}
      />
      {children}
    </div>
  );
};
