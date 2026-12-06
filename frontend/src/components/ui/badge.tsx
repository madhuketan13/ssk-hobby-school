import React from 'react';
import { cn } from '@lib/utils';

export const Badge: React.FC<{
  children: React.ReactNode;
  className?: string;
  variant?: 'brand' | 'gold' | 'outline';
}> = ({ children, className, variant = 'brand' }) => {
  const variants = {
    brand: 'bg-brand-700/10 text-brand-700 border border-brand-700/20',
    gold: 'bg-gold-500/15 text-gold-600 border border-gold-500/30',
    outline: 'border border-white/40 text-white',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
