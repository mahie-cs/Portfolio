'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { entranceDelay, popSpring } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Kind = 'circle' | 'burst' | 'plus' | 'triangle' | 'squiggle';
type Shape = { kind: Kind; color: string; size: number; at: string; depth: number; spin?: boolean };

const burst = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 ? 30 : 48;
  const a = (i / 24) * Math.PI * 2;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

const stroke = { stroke: 'var(--foreground)', strokeWidth: 5, strokeLinejoin: 'round' as const };

function Svg({ kind, color }: { kind: Kind; color: string }) {
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible" aria-hidden>
      {kind === 'circle' && <circle cx="50" cy="50" r="44" fill={color} {...stroke} />}
      {kind === 'burst' && <polygon points={burst} fill={color} {...stroke} />}
      {kind === 'plus' && <path d="M38 6h24v32h32v24H62v32H38V62H6V38h32z" fill={color} {...stroke} />}
      {kind === 'triangle' && <polygon points="50,8 94,88 6,88" fill={color} {...stroke} />}
      {kind === 'squiggle' && (
        <path d="M6 50 Q22 10 38 50 T70 50 T94 50" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
      )}
    </svg>
  );
}

function FloatingShape({
  shape,
  index,
  mx,
  my,
}: {
  shape: Shape;
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const { scrollY } = useScroll();
  const px = useTransform(mx, [-1, 1], [-shape.depth * 34, shape.depth * 34]);
  const py = useTransform(my, [-1, 1], [-shape.depth * 34, shape.depth * 34]);
  const sy = useTransform(scrollY, [0, 900], [0, -shape.depth * 140]);
  const y = useTransform([py, sy], ([a, b]: number[]) => (a ?? 0) + (b ?? 0));

  return (
    <motion.div className={cn('absolute', shape.at)} style={{ x: px, y, width: shape.size, height: shape.size }}>
      <div className="size-full max-sm:scale-[0.6]">
      <motion.div
        className="size-full"
        initial={{ scale: 0, rotate: -120 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...popSpring, delay: entranceDelay() + 0.3 + index * 0.1 }}
      >
        <motion.div
          className="size-full"
          animate={shape.spin ? { rotate: 360 } : { y: [0, -14, 0], rotate: [0, index % 2 ? 10 : -10, 0] }}
          transition={
            shape.spin
              ? { duration: 24, repeat: Infinity, ease: 'linear' }
              : { duration: 4.5 + index * 0.7, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <Svg kind={shape.kind} color={shape.color} />
        </motion.div>
      </motion.div>
      </div>
    </motion.div>
  );
}

const SETS: Record<'hero' | 'page', Shape[]> = {
  hero: [
    { kind: 'burst', color: 'var(--secondary)', size: 150, at: 'right-[3%] top-[1%] sm:right-[6%] sm:top-[6%]', depth: 1, spin: true },
    { kind: 'circle', color: 'var(--lilac)', size: 84, at: 'right-[4%] top-[34%] md:right-[30%] md:top-[46%]', depth: 0.6 },
    { kind: 'plus', color: 'var(--orange)', size: 72, at: 'hidden sm:block sm:right-[10%] sm:top-[54%]', depth: 0.9 },
    { kind: 'triangle', color: 'var(--blue)', size: 68, at: 'right-[30%] top-[39%] sm:right-[3%] sm:top-[30%] hidden min-[420px]:block', depth: 0.5 },
    { kind: 'squiggle', color: 'var(--accent)', size: 110, at: 'right-[22%] top-[14%] hidden lg:block', depth: 0.7 },
  ],
  page: [
    { kind: 'burst', color: 'var(--secondary)', size: 84, at: 'right-[4%] top-0', depth: 0.8, spin: true },
    { kind: 'circle', color: 'var(--accent)', size: 46, at: 'hidden sm:block sm:right-[20%] sm:top-[55%]', depth: 0.5 },
    { kind: 'plus', color: 'var(--blue)', size: 44, at: 'hidden sm:block sm:right-[2%] sm:top-[62%]', depth: 0.9 },
  ],
};

/**
 * Decorative shapes that float, spin and drift with the cursor and the scroll.
 * Colours come from the current page's palette, so every page looks different.
 */
export function FloatingShapes({ variant = 'page', className }: { variant?: 'hero' | 'page'; className?: string }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / innerWidth) * 2 - 1);
      rawY.set((e.clientY / innerHeight) * 2 - 1);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => removeEventListener('pointermove', onMove);
  }, [rawX, rawY]);

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 z-0', className)}>
      {SETS[variant].map((s, i) => (
        <FloatingShape key={i} shape={s} index={i} mx={mx} my={my} />
      ))}
    </div>
  );
}
