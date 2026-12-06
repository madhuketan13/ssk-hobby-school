import React from 'react';
import { cn } from '@lib/utils';

/**
 * Decorative dotted/grid background with radial fade mask, used behind hero sections.
 */
export const GridBackground: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn(
        'absolute inset-0 bg-grid-white bg-[size:44px_44px]',
        '[mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]',
        className
      )}
    />
  );
};

export default GridBackground;
