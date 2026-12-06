import React from 'react';
import { cn } from '@lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'flex h-12 w-full rounded-lg border border-neutral-200 bg-white/60 px-4 py-2 text-sm text-neutral-800 shadow-sm outline-none transition-all placeholder:text-neutral-400',
          'focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex w-full rounded-lg border border-neutral-200 bg-white/60 px-4 py-2 text-sm text-neutral-800 shadow-sm outline-none transition-all placeholder:text-neutral-400',
          'focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = ({ className, ...props }) => (
  <label className={cn('mb-1.5 block text-sm font-medium text-neutral-700', className)} {...props} />
);

export default Input;
