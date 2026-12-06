import React, { useRef, useState } from 'react';
import { cn } from '@lib/utils';

/**
 * Aceternity-style "Card Spotlight": tracks the mouse and reveals a soft radial glow.
 */
export const CardSpotlight: React.FC<{
  children: React.ReactNode;
  className?: string;
  color?: string;
}> = ({ children, className, color = '212, 175, 55' }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md transition-shadow duration-300 hover:shadow-2xl',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(${color}, 0.15), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
};

export default CardSpotlight;
