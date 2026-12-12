'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { popSpring } from '@/lib/motion';

/**
 * A boxed card with a hard offset shadow. On hover it lifts off the page with
 * a spring, and it squishes when pressed.
 * (Name kept so existing imports keep working.)
 */
export function SpotlightCard({ className, children, ...props }: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={cn('group relative border-[3px] border-foreground bg-card shadow-hard', className)}
      whileHover={{ x: -4, y: -4, rotate: -0.4, boxShadow: '10px 10px 0 0 var(--shadow-color)' }}
      whileTap={{ x: 3, y: 3, scale: 0.99, boxShadow: '0 0 0 0 var(--shadow-color)' }}
      transition={popSpring}
      {...props}
    >
      {children}
    </motion.div>
  );
}
