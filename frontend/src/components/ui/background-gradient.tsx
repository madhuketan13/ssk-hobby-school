import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@lib/utils';

/**
 * Aceternity-style card with an animated glowing gradient border on hover.
 */
export const BackgroundGradient: React.FC<{
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}> = ({ children, className, containerClassName }) => {
  return (
    <div className={cn('relative rounded-2xl p-[1.5px] group', containerClassName)}>
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-60 group-hover:opacity-100 blur-sm transition duration-500"
        style={{
          backgroundImage:
            'linear-gradient(140deg, #800020, #D4AF37, #b13655, #F4D03F, #800020)',
          backgroundSize: '300% 300%',
        }}
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <div className={cn('relative rounded-2xl bg-white', className)}>{children}</div>
    </div>
  );
};

export default BackgroundGradient;
