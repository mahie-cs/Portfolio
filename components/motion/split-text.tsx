'use client';

import { motion } from 'framer-motion';
import { ease, entranceDelay, popSpring } from '@/lib/motion';

/**
 * Reveals text as it appears. `by="char"` pops each letter in with a little
 * spring and lets letters bounce when hovered (great for big headlines).
 */
export function SplitText({
  text,
  className,
  delay = 0,
  by = 'word',
}: {
  text: string;
  className?: string;
  delay?: number;
  by?: 'word' | 'char';
}) {
  const start = delay + entranceDelay();

  if (by === 'char') {
    return (
      <span className={className} aria-label={text}>
        {Array.from(text).map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block cursor-default whitespace-pre"
            initial={{ opacity: 0, y: '0.7em', rotate: 14, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{ ...popSpring, delay: start + i * 0.04 }}
            whileHover={{ y: '-0.08em', rotate: i % 2 ? 4 : -4, transition: { type: 'spring', stiffness: 500, damping: 12 } }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease, delay: start + i * 0.06 }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
