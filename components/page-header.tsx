'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { entranceDelay, popSpring } from '@/lib/motion';
import { FloatingShapes } from '@/components/motion/floating-shapes';

/** Top of every inner page: animated title plus floating shapes in the page's colours. */
export function PageHeader({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn('relative', className)} {...props}>
      <FloatingShapes variant="page" />
      <div className="relative z-10 flex flex-col items-start gap-4">{children}</div>
    </section>
  );
}

export function PageHeaderHeading({ className, children, ...props }: HTMLMotionProps<'h1'>) {
  return (
    <motion.h1
      className={cn(
        'inline-block border-[3px] border-foreground bg-card px-5 py-2 text-4xl leading-[0.95] text-foreground shadow-hard sm:text-5xl md:text-7xl',
        className
      )}
      // The box wipes open from the left, then settles with a small tilt.
      initial={{ clipPath: 'inset(-24px 100% -24px -24px)', rotate: -4, y: 12 }}
      animate={{ clipPath: 'inset(-24px -24px -24px -24px)', rotate: -1, y: 0 }}
      transition={{ ...popSpring, clipPath: { duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }, delay: entranceDelay() }}
      {...props}
    >
      {children}
    </motion.h1>
  );
}

export function PageHeaderDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('max-w-2xl border-l-8 border-accent pl-4 text-base font-medium leading-relaxed sm:text-lg', className)} {...props} />;
}

export function PageActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-wrap items-center gap-4 pt-2', className)} {...props} />;
}
