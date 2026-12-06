import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-brand-700 to-brand-600 text-white shadow-lg shadow-brand-700/25 hover:shadow-brand-700/40',
  secondary:
    'bg-gradient-to-r from-gold-500 to-gold-600 text-brand-900 shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40',
  outline:
    'border-2 border-white/70 text-white hover:bg-white/10',
  ghost: 'text-brand-700 hover:bg-brand-50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export const Button: React.FC<
  HTMLMotionProps<'button'> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  }
> = ({ variant = 'primary', size = 'md', className, children, ...props }) => {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
