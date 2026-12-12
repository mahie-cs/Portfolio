import type { Transition, Variants } from 'framer-motion';

/** One easing curve + duration set so motion feels consistent everywhere. */
export const ease = [0.2, 0.9, 0.2, 1] as const;

export const spring: Transition = { type: 'spring', stiffness: 260, damping: 28 };
export const popSpring: Transition = { type: 'spring', stiffness: 420, damping: 18, mass: 0.7 };

let navigatedAt = 0;
/** Called when a page transition starts, so new content can wait for the reveal. */
export const markNavigation = () => {
  navigatedAt = performance.now();
};
/**
 * Extra delay (seconds) for content that appears just after a page change,
 * so it animates in while the new page is opening rather than before it.
 */
export const entranceDelay = () =>
  typeof performance !== 'undefined' && performance.now() - navigatedAt < 1500 ? 0.35 : 0;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, rotate: 0.6 },
  show: () => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: 'spring', stiffness: 220, damping: 22, delay: entranceDelay() },
  }),
};

export const stagger = (delay = 0.07): Variants => ({
  hidden: {},
  show: () => ({ transition: { staggerChildren: delay, delayChildren: entranceDelay() } }),
});
