import React from 'react';
import { cn } from '@lib/utils';

/**
 * Aceternity-style button: rotating conic gradient revealed on hover along the border.
 */
export const HoverBorderGradient: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    containerClassName?: string;
    as?: 'button';
  }
> = ({ children, containerClassName, className, ...props }) => {
  return (
    <button
      className={cn(
        'relative inline-flex overflow-hidden rounded-xl p-[1.5px] group',
        containerClassName
      )}
      {...props}
    >
      <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#800020_0%,#D4AF37_50%,#800020_100%)] opacity-0 group-hover:opacity-100 transition-opacity" />
      <span
        className={cn(
          'relative inline-flex h-full w-full items-center justify-center gap-2 rounded-[10px] bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-brand-800',
          className
        )}
      >
        {children}
      </span>
    </button>
  );
};

export default HoverBorderGradient;
